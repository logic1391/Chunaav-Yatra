import React, { useEffect, useMemo, useState } from 'react';
import { Accessibility, BadgeCheck, Clock, ExternalLink, LocateFixed, MapPin, Navigation, Search } from 'lucide-react';
import { AppShell, GlassPanel, SampleBadge } from '../components/ui';
import { useApp } from '../lib/store';
import { useNow } from '../lib/time';
import { cn } from '../lib/utils';
import { DEFAULT_CENTER, OFFICIAL_LINKS, SAMPLE_STATIONS } from '../data/sample';

type Center = { lat: number; lng: number; label: string; fromDevice: boolean };

function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Simulated queue: deterministic per 10-minute window, busier mid-morning and evening. */
function simulatedWait(base: number, now: Date, seed: number) {
  const h = now.getHours();
  const peak = h >= 9 && h <= 11 ? 1.5 : h >= 16 && h <= 18 ? 1.3 : h < 7 || h >= 18 ? 0 : 1;
  const slot = Math.floor(now.getTime() / 600_000);
  const jitter = ((slot * 9301 + seed * 49297) % 233280) / 233280; // 0..1
  return Math.round(base * peak * (0.7 + jitter * 0.6));
}

export const MapView = () => {
  const { state, update, toggleChecklist } = useApp();
  const now = useNow(60_000);
  const [center, setCenter] = useState<Center>({ ...DEFAULT_CENTER, fromDevice: false });
  const [geoMsg, setGeoMsg] = useState('');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(state.selectedStation ?? SAMPLE_STATIONS[0].id);

  const locate = () => {
    if (!('geolocation' in navigator)) {
      setGeoMsg('Location is not available in this browser. Showing the default area.');
      return;
    }
    setGeoMsg('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCenter({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'Your location', fromDevice: true });
        setGeoMsg('');
      },
      () => setGeoMsg('Location permission denied or unavailable. Showing the default area.'),
      { enableHighAccuracy: false, timeout: 10_000 },
    );
  };

  useEffect(locate, []);

  const stations = useMemo(
    () =>
      SAMPLE_STATIONS.map((s, i) => {
        const pos = { lat: center.lat + s.dLat, lng: center.lng + s.dLng };
        const wait = simulatedWait(s.baseWait, now, i + 1);
        const pollsOpen = now.getHours() >= 7 && now.getHours() < 18;
        return { ...s, ...pos, km: distanceKm(center, pos), wait, pollsOpen };
      })
        .filter((s) => (s.name + ' ' + s.address).toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => a.km - b.km),
    [center, now, query],
  );

  const selected = stations.find((s) => s.id === selectedId) ?? stations[0];
  const nearestId = stations[0]?.id;
  const isMine = selected && state.selectedStation === selected.id;

  const bbox = useMemo(() => {
    const pad = 0.025;
    return [center.lng - pad, center.lat - pad, center.lng + pad, center.lat + pad].map((n) => n.toFixed(5)).join(',');
  }, [center]);
  const mapSrc = selected
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${selected.lat.toFixed(5)},${selected.lng.toFixed(5)}`
    : `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`;
  const directions =
    selected &&
    `https://www.google.com/maps/dir/?api=1&origin=${center.lat},${center.lng}&destination=${selected.lat},${selected.lng}&travelmode=walking`;

  const chooseMine = () => {
    if (!selected) return;
    update((s) => ({ ...s, selectedStation: selected.id }));
    toggleChecklist('booth', true);
  };

  return (
    <AppShell>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <h1 className="text-32 font-bold text-slate-900">Polling Stations</h1>
            <SampleBadge label="Demo stations & simulated wait times" />
          </div>
          <p className="text-slate-600 text-sm max-w-2xl">
            Stations below are placed near {center.fromDevice ? 'your current location' : center.label} for demonstration.
            Find your real, assigned polling station on{' '}
            <a href={OFFICIAL_LINKS.electoralSearch} target="_blank" rel="noreferrer" className="text-primary font-semibold underline">
              electoralsearch.eci.gov.in
            </a>
            .
          </p>
        </div>
        <button onClick={locate} className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold hover:bg-white/80">
          <LocateFixed className="w-4 h-4" /> Use my location
        </button>
      </header>
      {geoMsg && <p className="mb-4 text-sm text-slate-600" role="status">{geoMsg}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <GlassPanel className="lg:col-span-3 h-[45vh] lg:h-[560px] relative">
          {/* Shown underneath the map while it loads, or if the tile service is unreachable. */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-slate-600">
            <MapPin className="w-8 h-8 text-primary animate-pulse" />
            <p className="font-semibold">Loading map…</p>
            <p className="text-sm">
              Map not showing?{' '}
              <a
                className="text-primary font-semibold underline"
                target="_blank"
                rel="noreferrer"
                href={`https://www.openstreetmap.org/?mlat=${selected?.lat ?? center.lat}&mlon=${selected?.lng ?? center.lng}#map=15/${selected?.lat ?? center.lat}/${selected?.lng ?? center.lng}`}
              >
                Open it on OpenStreetMap
              </a>
            </p>
          </div>
          <iframe
            title="Map of polling stations"
            src={mapSrc}
            className="absolute inset-0 w-full h-full border-0 bg-transparent"
            loading="lazy"
          />
        </GlassPanel>

        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="glass-input flex items-center px-4 py-3 rounded-lg bg-white/50">
            <Search className="text-slate-400 mr-3 w-5 h-5" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent outline-none w-full placeholder:text-slate-500"
              placeholder="Search stations…"
              aria-label="Search stations"
            />
          </div>

          <ul className="space-y-3">
            {stations.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => setSelectedId(s.id)}
                  className={cn(
                    'w-full text-left glass-panel rounded-lg p-4 flex items-start gap-3 transition-all',
                    selected?.id === s.id ? 'ring-2 ring-primary/50 bg-white/90' : 'hover:bg-white/80',
                  )}
                >
                  <MapPin className={cn('w-5 h-5 mt-0.5 shrink-0', selected?.id === s.id ? 'text-primary' : 'text-slate-400')} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 truncate">{s.name}</p>
                    <p className="text-xs text-slate-500">{s.address}</p>
                    <div className="mt-1 flex flex-wrap gap-2 text-[11px] font-bold uppercase">
                      {s.id === nearestId && <span className="px-2 py-0.5 rounded-full bg-primary text-white">Nearest</span>}
                      {state.selectedStation === s.id && <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">My booth</span>}
                    </div>
                  </div>
                  <span className="text-xs font-bold text-secondary whitespace-nowrap">{s.km.toFixed(1)} km</span>
                </button>
              </li>
            ))}
            {stations.length === 0 && <li className="text-sm text-slate-500">No stations match “{query}”.</li>}
          </ul>

          {selected && (
            <GlassPanel className="p-6 shadow-xl">
              <h2 className="text-24 font-bold text-on-surface mb-1">{selected.name}</h2>
              <p className="text-sm text-slate-500 mb-4">{selected.address}</p>
              <div className="grid grid-cols-3 gap-2 p-3 bg-white/40 rounded-lg border border-white/30 mb-4 text-center">
                <div>
                  <Clock className="mx-auto text-tertiary w-5 h-5" />
                  <p className="text-[11px] font-bold text-tertiary uppercase mt-1">Wait (sim.)</p>
                  <p className="font-bold">{selected.pollsOpen ? `~${selected.wait} min` : '—'}</p>
                </div>
                <div>
                  <BadgeCheck className="mx-auto text-secondary w-5 h-5" />
                  <p className="text-[11px] font-bold text-secondary uppercase mt-1">Status</p>
                  <p className="font-bold">{selected.pollsOpen ? 'Open 7–6' : 'Closed'}</p>
                </div>
                <div>
                  <Accessibility className="mx-auto text-primary w-5 h-5" />
                  <p className="text-[11px] font-bold text-primary uppercase mt-1">Ramp</p>
                  <p className="font-bold">{selected.accessible ? 'Yes' : 'No'}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={directions}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 bg-gradient-to-r from-primary to-tertiary text-white rounded-full font-semibold shadow-lg hover:opacity-90 flex items-center justify-center gap-2"
                >
                  <Navigation className="w-4 h-4" /> Get Directions <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  onClick={chooseMine}
                  disabled={isMine}
                  className="flex-1 py-3 rounded-full border border-primary/40 text-primary font-semibold hover:bg-primary-container/30 disabled:opacity-60"
                >
                  {isMine ? 'Saved as my booth' : 'Set as my booth'}
                </button>
              </div>
            </GlassPanel>
          )}
        </div>
      </div>
    </AppShell>
  );
};
