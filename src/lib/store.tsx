import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { defaultElectionDate } from '../data/sample';

/**
 * Local, on-device app state. There is no backend: everything here is kept in
 * the browser's localStorage so it survives reloads but never leaves the device.
 */

export type RegistrationStatus = 'unknown' | 'not-registered' | 'applied' | 'registered';

export interface HistoryEntry {
  id: string;
  election: string;
  date: string;
}

export interface Profile {
  name: string;
  email: string;
  phone: string;
  constituency: string;
  epic: string; // EPIC / voter ID number as entered by the user
  dob: string;
  avatar: string; // data URL
  electionDate: string; // yyyy-mm-dd
  registration: RegistrationStatus;
}

export interface AppState {
  signedIn: boolean;
  ageVerified: boolean;
  profile: Profile;
  checklist: Record<string, boolean>;
  notifications: Record<string, boolean>;
  history: HistoryEntry[];
  selectedStation: string | null;
}

const STORAGE_KEY = 'chunaav-yatra:v1';

const initialState = (): AppState => ({
  signedIn: false,
  ageVerified: false,
  profile: {
    name: '',
    email: '',
    phone: '',
    constituency: '',
    epic: '',
    dob: '',
    avatar: '',
    electionDate: defaultElectionDate(),
    registration: 'unknown',
  },
  checklist: {},
  notifications: { alerts: true, townhalls: true, policy: false },
  history: [],
  selectedStation: null,
});

function load(): AppState {
  const base = initialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile ?? {}) },
      notifications: { ...base.notifications, ...(parsed.notifications ?? {}) },
    };
  } catch {
    return base;
  }
}

interface Ctx {
  state: AppState;
  update: (fn: (s: AppState) => AppState) => void;
  updateProfile: (p: Partial<Profile>) => void;
  toggleChecklist: (id: string, value?: boolean) => void;
  signOut: () => void;
}

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or unavailable (private mode); state still works in memory.
    }
  }, [state]);

  const update = useCallback((fn: (s: AppState) => AppState) => setState(fn), []);
  const updateProfile = useCallback(
    (p: Partial<Profile>) => setState((s) => ({ ...s, profile: { ...s.profile, ...p } })),
    [],
  );
  const toggleChecklist = useCallback(
    (id: string, value?: boolean) =>
      setState((s) => ({ ...s, checklist: { ...s.checklist, [id]: value ?? !s.checklist[id] } })),
    [],
  );
  const signOut = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setState(initialState());
  }, []);

  return (
    <AppContext.Provider value={{ state, update, updateProfile, toggleChecklist, signOut }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function ageFrom(dob: string, at = new Date()): number | null {
  if (!dob) return null;
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  let age = at.getFullYear() - d.getFullYear();
  const m = at.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && at.getDate() < d.getDate())) age--;
  return age;
}

export function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join('') || 'V'
  );
}
