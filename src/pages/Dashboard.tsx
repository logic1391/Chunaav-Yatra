import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Calendar,
  CheckCircle,
  Circle,
  Fingerprint,
  IdCard,
  ListChecks,
  Map as MapIcon,
  MapPin,
  Search,
  Verified,
} from 'lucide-react';
import { AppShell, Avatar, GlassPanel, Modal, SampleBadge } from '../components/ui';
import { useApp, type RegistrationStatus } from '../lib/store';
import { formatDay, parseDay, useCountdown } from '../lib/time';
import { cn } from '../lib/utils';
import { OFFICIAL_LINKS, SAMPLE_STATIONS } from '../data/sample';

export const CHECKLIST = [
  { id: 'registered', title: 'Register as a voter', desc: 'Apply with Form 6, or confirm you are already enrolled.', icon: Fingerprint, link: '/guide' },
  { id: 'roll', title: 'Find your name in the roll', desc: 'Search the electoral roll and note your part number.', icon: Search, href: OFFICIAL_LINKS.electoralSearch },
  { id: 'booth', title: 'Find your polling booth', desc: 'Pick your station on the map and plan your route.', icon: MapIcon, link: '/map' },
  { id: 'manifestos', title: 'Compare manifestos', desc: 'Read and compare party positions by topic.', icon: BookOpen, link: '/manifestos' },
  { id: 'id', title: 'Keep your ID ready', desc: 'EPIC card or another approved photo ID.', icon: IdCard, link: '/profile' },
] as const;

const STATUS_LABEL: Record<RegistrationStatus, { title: string; chip: string; tone: string }> = {
  registered: { title: 'Voter Status: Registered', chip: 'Enrolled', tone: 'bg-emerald-100/70 text-emerald-700' },
  applied: { title: 'Voter Status: Application submitted', chip: 'Pending', tone: 'bg-blue-100/70 text-blue-700' },
  'not-registered': { title: 'Voter Status: Not registered', chip: 'Action needed', tone: 'bg-amber-100/70 text-amber-800' },
  unknown: { title: 'Voter Status: Not set', chip: 'Not set', tone: 'bg-slate-100/80 text-slate-700' },
};

export const DashboardView = () => {
  const { state, toggleChecklist } = useApp();
  const { profile, checklist } = state;
  const [showId, setShowId] = useState(false);
  const cd = useCountdown(profile.electionDate);
  const done = CHECKLIST.filter((c) => checklist[c.id]).length;
  const status = STATUS_LABEL[profile.registration];
  const station = SAMPLE_STATIONS.find((s) => s.id === state.selectedStation);
  const firstName = profile.name.split(' ')[0] || 'Voter';

  return (
    <AppShell>
      <header className="mb-8">
        <h1 className="text-32 sm:text-48 font-bold text-slate-900 mb-2">Welcome, {firstName}</h1>
        <p className="text-18 text-slate-600">Your democratic participation dashboard is ready.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassPanel className="md:col-span-2 p-6 sm:p-8 flex flex-col justify-between min-h-[260px]">
          <div>
            <div className="flex justify-between items-start mb-6">
              <span className={cn('px-3 py-1 rounded-full text-12 font-bold uppercase tracking-wider', status.tone)}>
                {status.chip}
              </span>
              <Verified className="text-pink-400 w-6 h-6" />
            </div>
            <h2 className="text-24 sm:text-32 font-bold text-slate-900 mb-1">{status.title}</h2>
            <p className="text-on-surface-variant opacity-70">
              {profile.constituency ? `Constituency: ${profile.constituency} • ` : ''}
              Polling day: {formatDay(parseDay(profile.electionDate))}
            </p>
          </div>
          {(profile.registration === 'unknown' || profile.registration === 'not-registered') && (
            <p className="mt-4 text-slate-700">
              {profile.registration === 'unknown' ? 'Tell us whether you are enrolled so we can tailor your checklist. ' : 'You can apply online with Form 6. '}
              <Link to="/guide" className="font-semibold text-tertiary underline">
                Open the registration guide
              </Link>
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => setShowId(true)}
              className="bg-gradient-to-r from-primary to-tertiary text-white px-6 py-3 rounded-full text-12 font-bold uppercase tracking-wider hover:opacity-90"
            >
              View Voter Card
            </button>
            <Link
              to="/profile"
              className="glass-panel px-6 py-3 rounded-full text-12 font-bold uppercase tracking-wider text-slate-700 hover:bg-white/60"
            >
              Update Details
            </Link>
          </div>
        </GlassPanel>

        <div className="flex flex-col gap-6">
          <GlassPanel className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100/60 flex items-center justify-center text-blue-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-12 font-bold text-slate-500 uppercase tracking-wider">Next Election</p>
                <p className="text-24 font-bold text-slate-900" aria-live="polite">
                  {cd.past ? 'Polling day reached' : `${cd.days} ${cd.days === 1 ? 'Day' : 'Days'}`}
                </p>
              </div>
            </div>
            {!cd.past && (
              <p className="mt-3 text-sm text-slate-500 tabular-nums">
                {cd.hours}h {cd.minutes}m {cd.seconds}s until polls open
              </p>
            )}
            {profile.electionDate && (
              <Link to="/profile" className="mt-2 inline-block text-xs text-primary font-semibold">
                Change polling date
              </Link>
            )}
          </GlassPanel>
          <GlassPanel className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-100/60 flex items-center justify-center text-purple-600">
              <ListChecks className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-12 font-bold text-slate-500 uppercase tracking-wider">Checklist</p>
              <p className="text-24 font-bold text-slate-900">
                {done} / {CHECKLIST.length} done
              </p>
              <div className="mt-2 h-2 rounded-full bg-white/60 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 to-primary transition-all"
                  style={{ width: `${(done / CHECKLIST.length) * 100}%` }}
                />
              </div>
            </div>
          </GlassPanel>
        </div>

        <section className="md:col-span-3 mt-4">
          <div className="flex items-center gap-3 mb-6">
            <BadgeCheck className="text-slate-600 w-6 h-6" />
            <h3 className="text-24 font-bold text-slate-900">Action Checklist</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHECKLIST.map((item) => {
              const checked = !!checklist[item.id];
              const body = (
                <>
                  <div className="flex justify-between items-start mb-3">
                    <item.icon className={cn('w-8 h-8', checked ? 'text-emerald-500' : 'text-pink-400')} />
                    <ArrowRight className="text-slate-300 group-hover:text-pink-400 transition-colors w-5 h-5" />
                  </div>
                  <h4 className={cn('text-18 font-bold text-slate-900 mb-1', checked && 'line-through opacity-60')}>
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </>
              );
              return (
                <GlassPanel key={item.id} className="p-5 h-full flex gap-3 hover:bg-white/90 transition-all">
                  <button
                    onClick={() => toggleChecklist(item.id)}
                    aria-label={`Mark "${item.title}" as ${checked ? 'not done' : 'done'}`}
                    aria-pressed={checked}
                    className="mt-1 shrink-0"
                  >
                    {checked ? (
                      <CheckCircle className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-300 hover:text-slate-500" />
                    )}
                  </button>
                  {'href' in item ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="group flex-1">
                      {body}
                    </a>
                  ) : (
                    <Link to={item.link} className="group flex-1">
                      {body}
                    </Link>
                  )}
                </GlassPanel>
              );
            })}
          </div>
        </section>

        <GlassPanel className="md:col-span-3 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6 bg-gradient-to-r from-white/80 to-white/40">
          <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 shrink-0">
            <MapPin className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-24 font-bold text-slate-900">Your polling station</h3>
              {station && <SampleBadge />}
            </div>
            {station ? (
              <p className="text-slate-700">
                <strong className="font-semibold text-slate-900">{station.name}</strong>, {station.address}. Directions are
                ready in the Map tab.
              </p>
            ) : (
              <p className="text-slate-700">Not chosen yet. Open the map to pick your station and get directions.</p>
            )}
          </div>
          <Link
            to="/map"
            className="bg-gradient-to-r from-primary to-tertiary text-white px-6 py-3 rounded-full text-12 font-bold uppercase tracking-wider text-center"
          >
            Open Map
          </Link>
        </GlassPanel>
      </div>

      <Modal open={showId} onClose={() => setShowId(false)} title="Voter card summary">
        <div className="rounded-lg p-6 bg-gradient-to-br from-primary-container to-secondary-container shadow-inner">
          <div className="flex items-center gap-4 mb-4">
            <Avatar size={64} />
            <div>
              <p className="text-xl font-bold text-slate-900">{profile.name || 'Name not set'}</p>
              <p className="text-sm text-slate-600">{profile.constituency || 'Constituency not set'}</p>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <dt className="text-slate-500">EPIC no.</dt>
            <dd className="font-mono font-semibold">{profile.epic || '—'}</dd>
            <dt className="text-slate-500">Date of birth</dt>
            <dd className="font-semibold">{profile.dob ? formatDay(parseDay(profile.dob)) : '—'}</dd>
            <dt className="text-slate-500">Status</dt>
            <dd className="font-semibold">{status.chip}</dd>
          </dl>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          This is a summary of details you entered in the app. It is <strong>not</strong> an official voter ID and cannot
          be used at the polling booth. Download your official e-EPIC from{' '}
          <a href={OFFICIAL_LINKS.voterPortal} target="_blank" rel="noreferrer" className="underline">
            voters.eci.gov.in
          </a>
          .
        </p>
      </Modal>
    </AppShell>
  );
};
