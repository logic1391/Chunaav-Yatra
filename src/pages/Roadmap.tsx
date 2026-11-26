import React from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Calendar, CheckCircle, Fingerprint, Megaphone, Scale, Trophy, Users } from 'lucide-react';
import { AppShell, GlassPanel, SampleBadge } from '../components/ui';
import { useApp } from '../lib/store';
import { addDays, formatDay, parseDay } from '../lib/time';
import { cn } from '../lib/utils';
import { MILESTONES } from '../data/sample';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  register: Fingerprint,
  verify: CheckCircle,
  schedule: Megaphone,
  campaign: Users,
  poll: Scale,
  count: Trophy,
};

const DAY = 86_400_000;

export const RoadmapView = () => {
  const { state } = useApp();
  const pollDay = parseDay(state.profile.electionDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const items = MILESTONES.map((m) => {
    const start = addDays(pollDay, m.startOffset);
    const end = addDays(pollDay, m.endOffset);
    const done = today > end;
    const active = today >= start && today <= end;
    const span = Math.max(1, (end.getTime() - start.getTime()) / DAY + 1);
    const elapsed = (today.getTime() - start.getTime()) / DAY + 1;
    const progress = active ? Math.min(100, Math.round((elapsed / span) * 100)) : done ? 100 : 0;
    const daysLeft = Math.round((end.getTime() - today.getTime()) / DAY);
    const startsIn = Math.round((start.getTime() - today.getTime()) / DAY);
    const date =
      m.startOffset === m.endOffset ? formatDay(start) : `${formatDay(start, { day: 'numeric', month: 'short' })} – ${formatDay(end)}`;
    return { ...m, start, end, done, active, progress, daysLeft, startsIn, date };
  });

  return (
    <AppShell className="max-w-4xl">
      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h1 className="text-32 sm:text-48 font-bold text-on-surface">Election Roadmap</h1>
          <SampleBadge label="Sample schedule" />
        </div>
        <p className="text-18 text-secondary opacity-90">
          Key milestones leading up to polling day on <strong>{formatDay(pollDay)}</strong>. The phases are standard; the
          dates are estimated from your polling date.{' '}
          <Link to="/profile" className="text-primary font-semibold underline">
            Set your polling date
          </Link>{' '}
          from the official ECI schedule for accurate timing.
        </p>
      </header>

      <div className="relative">
      <div aria-hidden className="absolute left-6 sm:left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/40 via-secondary/40 to-surface-container-highest/40 z-0" />
      <ol className="relative space-y-6">
        {items.map((item) => {
          const Icon = ICONS[item.id] ?? Calendar;
          return (
            <li
              key={item.id}
              className={cn(
                'relative z-10 flex items-start gap-4 sm:gap-8 transition-all',
                !item.active && !item.done && 'opacity-70 hover:opacity-100',
              )}
            >
              <div
                className={cn(
                  'mt-1 w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center rounded-full glass-panel shadow-sm shrink-0',
                  item.done
                    ? 'bg-primary-container/80 text-primary'
                    : item.active
                      ? 'border-pink-300 bg-white/90 text-pink-600 shadow-[0_0_20px_rgba(186,154,255,0.3)]'
                      : 'text-slate-400',
                )}
              >
                <Icon className={cn('w-6 h-6 sm:w-8 sm:h-8', item.active && 'animate-pulse')} />
              </div>
              <GlassPanel className={cn('p-5 sm:p-8 flex-1', item.active && 'border-pink-200 shadow-lg')}>
                <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                  <span
                    className={cn(
                      'text-12 font-bold px-3 py-1 rounded-full uppercase',
                      item.done ? 'bg-primary/10 text-primary' : item.active ? 'bg-pink-100 text-pink-600' : 'bg-slate-100 text-slate-500',
                    )}
                  >
                    {item.stage}
                  </span>
                  <span className="text-slate-500 text-sm font-medium">{item.date}</span>
                </div>
                <h3 className="text-24 font-bold mb-2">{item.title}</h3>
                <p className="text-16 text-slate-600 mb-3">{item.desc}</p>

                {item.done && (
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <BadgeCheck className="w-5 h-5" />
                    <span>Phase over</span>
                  </div>
                )}
                {item.active && (
                  <>
                    <div className="w-full bg-surface-container-low h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-pink-400 to-primary h-full" style={{ width: `${item.progress}%` }} />
                    </div>
                    <p className="text-sm mt-2 text-pink-600 font-medium">
                      In progress • {item.daysLeft <= 0 ? 'ends today' : `${item.daysLeft} day${item.daysLeft === 1 ? '' : 's'} left`}
                    </p>
                  </>
                )}
                {!item.active && !item.done && (
                  <p className="text-sm text-slate-500">
                    Starts in {item.startsIn} day{item.startsIn === 1 ? '' : 's'}
                  </p>
                )}
              </GlassPanel>
            </li>
          );
        })}
      </ol>
      </div>
    </AppShell>
  );
};
