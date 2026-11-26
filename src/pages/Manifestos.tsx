import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle, Columns3, Search, X } from 'lucide-react';
import { AppShell, GlassPanel, Modal, SampleBadge } from '../components/ui';
import { useApp } from '../lib/store';
import { cn } from '../lib/utils';
import { PARTIES, TOPICS, type Party, type Topic } from '../data/sample';

const MAX_COMPARE = 3;

export const ManifestosView = () => {
  const { toggleChecklist } = useApp();
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<Topic | null>(null);
  const [compare, setCompare] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const [reading, setReading] = useState<Party | null>(null);

  useEffect(() => {
    if (showCompare || reading) toggleChecklist('manifestos', true);
  }, [showCompare, reading, toggleChecklist]);

  const parties = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PARTIES;
    return PARTIES.filter((p) =>
      [p.name, p.tag, p.summary, ...p.promises, ...Object.values(p.positions)].join(' ').toLowerCase().includes(q),
    );
  }, [query]);

  const toggleCompare = (id: string) =>
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= MAX_COMPARE ? c : [...c, id]));

  const compared = PARTIES.filter((p) => compare.includes(p.id));

  return (
    <AppShell className="max-w-7xl">
      <section className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <h1 className="text-32 sm:text-48 font-bold text-on-surface">The Manifesto Explorer</h1>
          <SampleBadge label="Fictional parties" />
        </div>
        <p className="text-18 text-on-surface-variant max-w-3xl">
          Compare visions side by side. The parties and promises here are <strong>fictional examples</strong> that show
          how the explorer works; they do not represent any real party.
        </p>

        <div className="mt-6 glass-input flex items-center px-4 py-3 rounded-lg bg-white/50 max-w-2xl focus-within:ring-2 ring-pink-300">
          <Search className="text-slate-400 mr-3 w-5 h-5" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent outline-none w-full placeholder:text-slate-500"
            placeholder="Search parties or policies…"
            aria-label="Search parties or policies"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear search">
              <X className="w-4 h-4 text-slate-400" />
            </button>
          )}
        </div>

        <div className="mt-4 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto sm:flex-wrap pb-1 [scrollbar-width:none]" role="group" aria-label="Filter by topic">
          <span className="shrink-0 text-12 font-bold uppercase tracking-widest text-slate-600 self-center mr-1">Topic</span>
          {[null, ...TOPICS].map((t) => (
            <button
              key={t ?? 'all'}
              onClick={() => setTopic(t)}
              aria-pressed={topic === t}
              className={cn(
                'shrink-0 px-3 py-2 rounded-full text-12 font-bold uppercase tracking-wider transition-all',
                topic === t ? 'bg-primary text-white shadow' : 'glass-chip text-slate-700 hover:bg-white/60',
              )}
            >
              {t ?? 'All'}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {parties.map((party) => {
          const selected = compare.includes(party.id);
          return (
            <GlassPanel key={party.id} className={cn("p-6 sm:p-8 flex flex-col relative transition-shadow", selected && "ring-2 ring-tertiary/50 shadow-lg")}>
              <div className="flex justify-between items-start mb-4 gap-2">
                <div>
                  <span className={cn('inline-flex items-center gap-1.5 text-12 font-bold px-3 py-1 rounded-full uppercase', party.tagColor)}>
                    <span aria-hidden className={cn('w-2 h-2 rounded-full', party.accent)} />
                    {party.tag}
                  </span>
                  <h3 className="text-24 sm:text-32 font-bold mt-3">{party.name}</h3>
                </div>
                <label className="flex items-center gap-2 text-12 font-bold uppercase text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selected}
                    disabled={!selected && compare.length >= MAX_COMPARE}
                    onChange={() => toggleCompare(party.id)}
                    className="w-4 h-4 accent-pink-500"
                  />
                  Compare
                </label>
              </div>
              <p className="text-slate-600 mb-4">{party.summary}</p>
              <div className="space-y-5 flex-grow">
                {topic ? (
                  <div>
                    <h4 className="text-12 font-bold text-on-surface-variant mb-2 uppercase">{topic}</h4>
                    <p className="text-16">{party.positions[topic]}</p>
                  </div>
                ) : (
                  <div>
                    <h4 className="text-12 font-bold text-on-surface-variant mb-2 uppercase">Key promises</h4>
                    <ul className="space-y-2">
                      {party.promises.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-16">
                          <CheckCircle className="text-emerald-500 w-4 h-4 mt-1 shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <button
                onClick={() => setReading(party)}
                className={cn(
                  'mt-6 w-full py-3 bg-gradient-to-r text-white text-12 font-bold rounded-lg shadow-lg hover:opacity-90 uppercase tracking-widest',
                  party.btnColor,
                )}
              >
                Read full manifesto
              </button>
            </GlassPanel>
          );
        })}
        {parties.length === 0 && <p className="text-slate-600">No parties match “{query}”.</p>}
      </div>

      {compare.length > 0 && (
        <div className="fixed bottom-[10.5rem] left-4 right-4 z-40 sm:bottom-24 md:bottom-8 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[min(36rem,calc(100%-12rem))]">
          <GlassPanel variant="heavy" className="px-4 py-3 rounded-full shadow-2xl flex items-center gap-3">
            <Columns3 className="w-5 h-5 text-primary shrink-0" />
            <span className="text-sm font-semibold flex-1 min-w-0 truncate" aria-live="polite">
              <span className="sm:hidden">{compare.length} selected</span>
              <span className="hidden sm:inline">{compared.map((p) => p.name).join(' vs ')}</span>
              {compare.length < 2 && <span className="text-slate-600 font-normal"> · pick one more</span>}
            </span>
            <button onClick={() => setCompare([])} className="px-2 py-2 text-xs text-slate-600 font-semibold">
              Clear
            </button>
            <button
              onClick={() => setShowCompare(true)}
              disabled={compare.length < 2}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-primary to-tertiary text-white text-sm font-bold disabled:opacity-50"
            >
              Compare now
            </button>
          </GlassPanel>
        </div>
      )}

      <Modal open={showCompare} onClose={() => setShowCompare(false)} title="Side-by-side comparison" wide>
        {/* Phones: one block per topic, parties stacked */}
        <div className="sm:hidden space-y-5">
          {(topic ? [topic] : TOPICS).map((t) => (
            <section key={t}>
              <h3 className="text-12 font-bold uppercase tracking-wider text-slate-600 mb-2">{t}</h3>
              <ul className="space-y-2">
                {compared.map((p) => (
                  <li key={p.id} className="p-3 rounded-lg bg-white/70 border border-slate-200/70">
                    <p className="flex items-center gap-2 font-semibold text-slate-900">
                      <span aria-hidden className={cn('w-2 h-2 rounded-full', p.accent)} />
                      {p.name}
                    </p>
                    <p className="text-sm text-slate-700 mt-1">{p.positions[t]}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm border-separate border-spacing-0">
            <thead>
              <tr>
                <th className="text-left p-3 text-slate-500 uppercase text-12 w-32">Topic</th>
                {compared.map((p) => (
                  <th key={p.id} className="text-left p-3">
                    <span className="text-18 font-bold">{p.name}</span>
                    <span className={cn('ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase', p.tagColor)}>{p.tag}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(topic ? [topic] : TOPICS).map((t) => (
                <tr key={t} className="align-top">
                  <th className="text-left p-3 border-t border-slate-200 font-semibold text-slate-700">{t}</th>
                  {compared.map((p) => (
                    <td key={p.id} className="p-3 border-t border-slate-200 text-slate-700">
                      {p.positions[t]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate-500">Fictional sample content for demonstration only.</p>
      </Modal>

      <Modal open={!!reading} onClose={() => setReading(null)} title={reading ? `${reading.name} — manifesto` : ''}>
        {reading && (
          <div className="space-y-5">
            <SampleBadge label="Fictional party" />
            <p className="text-slate-700">{reading.summary}</p>
            <div>
              <h4 className="text-12 font-bold text-slate-500 uppercase mb-2">Key promises</h4>
              <ul className="list-disc pl-5 space-y-1">
                {reading.promises.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            {TOPICS.map((t) => (
              <div key={t}>
                <h4 className="text-12 font-bold text-slate-500 uppercase mb-1">{t}</h4>
                <p className="text-slate-800">{reading.positions[t]}</p>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </AppShell>
  );
};
