import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle, Download, Edit2, LogOut, Plus, Shield, Trash2, Verified } from 'lucide-react';
import { AppShell, Avatar, GlassPanel, Modal, PrivacyNotice, Toggle, inputClass } from '../components/ui';
import { ageFrom, useApp, type Profile, type RegistrationStatus } from '../lib/store';
import { formatDay, parseDay } from '../lib/time';
import { CHECKLIST } from './Dashboard';

const REG_LABEL: Record<RegistrationStatus, string> = {
  registered: 'Registered',
  applied: 'Application submitted',
  'not-registered': 'Not registered',
  unknown: 'Not set',
};

const NOTIFS = [
  { id: 'alerts', title: 'Election alerts', desc: 'Reminders as polling day approaches' },
  { id: 'townhalls', title: 'Local townhalls', desc: 'Community meeting invitations' },
  { id: 'policy', title: 'Policy updates', desc: 'New manifesto content' },
];

export const ProfileView = () => {
  const { state, update, updateProfile, signOut } = useApp();
  const { profile } = state;
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Profile>(profile);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [newEntry, setNewEntry] = useState({ election: '', date: '' });
  const [notice, setNotice] = useState('');
  const [privacy, setPrivacy] = useState(false);

  const openEdit = () => {
    setDraft(profile);
    setEditing(true);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ ...draft, epic: draft.epic.trim().toUpperCase() });
    setEditing(false);
  };

  const onAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_000_000) {
      setNotice('Please choose an image under 1 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => updateProfile({ avatar: String(reader.result) });
    reader.readAsDataURL(file);
  };

  const setNotif = async (id: string, value: boolean) => {
    update((s) => ({ ...s, notifications: { ...s.notifications, [id]: value } }));
    if (value && 'Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        /* ignore */
      }
    }
  };

  const downloadSummary = () => {
    const lines = [
      'चुनाव Yatra — Voter readiness summary',
      'NOT AN OFFICIAL DOCUMENT. Generated from details entered in the app.',
      '',
      `Name: ${profile.name || '-'}`,
      `Email: ${profile.email || '-'}`,
      `Date of birth: ${profile.dob || '-'}`,
      `Constituency: ${profile.constituency || '-'}`,
      `EPIC no.: ${profile.epic || '-'}`,
      `Registration status: ${REG_LABEL[profile.registration]}`,
      `Polling date (user set): ${profile.electionDate}`,
      '',
      'Checklist:',
      ...CHECKLIST.map((c) => `  [${state.checklist[c.id] ? 'x' : ' '}] ${c.title}`),
      '',
      `Generated: ${new Date().toLocaleString('en-IN')}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chunaav-yatra-summary.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const addHistory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.election.trim() || !newEntry.date) return;
    update((s) => ({
      ...s,
      history: [{ id: `h${Date.now()}`, election: newEntry.election.trim(), date: newEntry.date }, ...s.history].sort((a, b) =>
        b.date.localeCompare(a.date),
      ),
    }));
    setNewEntry({ election: '', date: '' });
  };

  const removeHistory = (id: string) => update((s) => ({ ...s, history: s.history.filter((h) => h.id !== id) }));

  const history = showAllHistory ? state.history : state.history.slice(0, 3);
  const age = ageFrom(profile.dob);

  return (
    <AppShell>
      <GlassPanel className="p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <Avatar size={128} className="border-4 border-white shadow-xl" />
          <button
            onClick={() => fileRef.current?.click()}
            aria-label="Change photo"
            className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg border border-white/40"
          >
            <Edit2 className="w-5 h-5 text-primary" />
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onAvatar} />
        </div>
        <div className="text-center md:text-left flex-grow">
          <h2 className="text-32 font-bold text-on-surface mb-1">{profile.name || 'Your name'}</h2>
          <p className="text-18 text-slate-500 mb-4">
            {[profile.constituency, age !== null ? `Age ${age}` : null].filter(Boolean).join(' • ') || 'Add your details'}
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            {state.ageVerified && (
              <span className="flex items-center gap-2 px-4 py-1.5 bg-pink-100/60 rounded-full border border-pink-200/50 text-12 font-bold text-pink-600 uppercase">
                <Verified className="w-4 h-4" /> Age checked
              </span>
            )}
            <span className="flex items-center gap-2 px-4 py-1.5 bg-tertiary-container/40 rounded-full border border-tertiary-container/60 text-12 font-bold text-tertiary uppercase">
              {REG_LABEL[profile.registration]}
            </span>
          </div>
          {notice && <p className="mt-3 text-sm text-error">{notice}</p>}
        </div>
        <button onClick={openEdit} className="bg-gradient-to-r from-tertiary to-secondary text-white px-6 py-3 rounded-lg font-semibold shadow-lg">
          Edit Profile
        </button>
      </GlassPanel>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <GlassPanel className="md:col-span-8 p-6 sm:p-8">
          <h3 className="text-24 font-bold mb-6">Personal Info</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              ['Full name', profile.name],
              ['Email address', profile.email],
              ['Phone number', profile.phone],
              ['Constituency', profile.constituency],
              ['EPIC number', profile.epic],
              ['Polling date', formatDay(parseDay(profile.electionDate))],
            ].map(([label, value]) => (
              <div key={label} className="space-y-1">
                <dt className="text-12 font-bold text-slate-500 uppercase tracking-widest">{label}</dt>
                <dd className="text-18 text-on-surface break-words">{value || <span className="text-slate-400">Not set</span>}</dd>
              </div>
            ))}
          </dl>
        </GlassPanel>

        <GlassPanel className="md:col-span-4 p-6 sm:p-8 flex flex-col items-center text-center">
          <h3 className="text-24 font-bold mb-6 w-full text-left">Registration</h3>
          <div className="flex-grow flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-pink-100 flex items-center justify-center mb-4">
              <Shield className="text-pink-500 w-10 h-10" />
            </div>
            <p className="text-24 font-bold text-pink-600 mb-2">{REG_LABEL[profile.registration]}</p>
            <p className="text-slate-500 px-4 text-sm">Self-reported status. Confirm on the official electoral roll.</p>
          </div>
          <button
            onClick={downloadSummary}
            className="mt-6 w-full py-3 rounded-lg border border-pink-200 text-pink-600 font-semibold hover:bg-pink-50 flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> Download summary
          </button>
        </GlassPanel>

        <GlassPanel className="md:col-span-6 p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-24 font-bold">Voting History</h3>
            {state.history.length > 3 && (
              <button onClick={() => setShowAllHistory((v) => !v)} className="text-primary font-semibold text-sm">
                {showAllHistory ? 'Show less' : 'View all'}
              </button>
            )}
          </div>
          <form onSubmit={addHistory} className="flex flex-col sm:flex-row gap-2 mb-4">
            <input
              className={inputClass + ' py-2'}
              placeholder="Election (e.g. Assembly election)"
              value={newEntry.election}
              onChange={(e) => setNewEntry((x) => ({ ...x, election: e.target.value }))}
              aria-label="Election name"
            />
            <input
              type="date"
              className={inputClass + ' py-2 sm:w-44'}
              value={newEntry.date}
              max={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setNewEntry((x) => ({ ...x, date: e.target.value }))}
              aria-label="Election date"
            />
            <button type="submit" aria-label="Add entry" className="px-3 py-2 rounded-lg bg-primary text-white flex items-center justify-center">
              <Plus className="w-5 h-5" />
            </button>
          </form>
          <div className="space-y-3">
            {history.length === 0 && <p className="text-sm text-slate-500">No entries yet. Add elections you have voted in.</p>}
            {history.map((h) => (
              <div key={h.id} className="flex items-center justify-between p-4 bg-white/40 rounded-lg border border-white/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/60 flex items-center justify-center text-secondary">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">{h.election}</p>
                    <p className="text-xs text-slate-500">{formatDay(parseDay(h.date))}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-pink-500 w-5 h-5" />
                  <button onClick={() => removeHistory(h.id)} aria-label={`Remove ${h.election}`} className="p-1 text-slate-400 hover:text-error">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="md:col-span-6 p-6 sm:p-8">
          <h3 className="text-24 font-bold mb-6">Notifications</h3>
          <div className="space-y-6">
            {NOTIFS.map((n) => (
              <div key={n.id} className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{n.title}</p>
                  <p className="text-sm text-slate-500">{n.desc}</p>
                </div>
                <Toggle checked={!!state.notifications[n.id]} onChange={(v) => setNotif(n.id, v)} label={n.title} />
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-white/40 flex flex-wrap gap-3 justify-between">
            <button onClick={() => setPrivacy(true)} className="text-sm text-slate-600 hover:text-primary">
              Privacy &amp; data
            </button>
            <button
              onClick={() => {
                signOut();
                navigate('/');
              }}
              className="flex items-center gap-2 text-sm font-semibold text-error"
            >
              <LogOut className="w-4 h-4" /> Sign out &amp; erase local data
            </button>
          </div>
        </GlassPanel>
      </div>

      <Modal open={editing} onClose={() => setEditing(false)} title="Edit profile">
        <form onSubmit={saveEdit} className="space-y-4">
          {(
            [
              ['name', 'Full name', 'text'],
              ['email', 'Email', 'email'],
              ['phone', 'Phone', 'tel'],
              ['constituency', 'Constituency', 'text'],
              ['epic', 'EPIC number', 'text'],
              ['dob', 'Date of birth', 'date'],
              ['electionDate', 'Polling date (from the official ECI schedule)', 'date'],
            ] as [keyof Profile, string, string][]
          ).map(([key, label, type]) => (
            <label key={key} className="block space-y-1">
              <span className="text-12 font-bold text-slate-500 uppercase">{label}</span>
              <input
                type={type}
                className={inputClass}
                value={draft[key] as string}
                required={key === 'name' || key === 'electionDate'}
                onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
              />
            </label>
          ))}
          <label className="block space-y-1">
            <span className="text-12 font-bold text-slate-500 uppercase">Registration status</span>
            <select
              className={inputClass}
              value={draft.registration}
              onChange={(e) => setDraft((d) => ({ ...d, registration: e.target.value as RegistrationStatus }))}
            >
              {Object.entries(REG_LABEL).map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setEditing(false)} className="px-5 py-3 rounded-lg border border-slate-200 font-semibold">
              Cancel
            </button>
            <button type="submit" className="px-5 py-3 rounded-lg bg-gradient-to-r from-tertiary to-primary text-white font-semibold">
              Save
            </button>
          </div>
        </form>
      </Modal>
      <Modal open={privacy} onClose={() => setPrivacy(false)} title="Privacy & data">
        <PrivacyNotice />
      </Modal>
    </AppShell>
  );
};
