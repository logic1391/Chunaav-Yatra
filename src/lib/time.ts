import { useEffect, useState } from 'react';

/** Local-midnight Date for a yyyy-mm-dd string. */
export function parseDay(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function formatDay(d: Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return d.toLocaleDateString('en-IN', opts);
}

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}

/** Countdown to 7:00 local time on polling day (polls typically open at 7 AM). */
export function useCountdown(isoDay: string) {
  const now = useNow();
  const target = parseDay(isoDay);
  target.setHours(7, 0, 0, 0);
  const ms = Math.max(0, target.getTime() - now.getTime());
  return {
    past: target.getTime() <= now.getTime(),
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}
