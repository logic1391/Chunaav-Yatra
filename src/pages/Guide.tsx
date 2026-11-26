import React, { useState } from 'react';
import { CheckCircle, Circle, ExternalLink, FileText, Fingerprint, UserCheck, Verified } from 'lucide-react';
import { AppShell, GlassPanel, Modal, inputClass } from '../components/ui';
import { ageFrom, useApp, type RegistrationStatus } from '../lib/store';
import { cn } from '../lib/utils';
import { OFFICIAL_LINKS } from '../data/sample';

const STEPS = [
  {
    step: '1',
    title: 'Check eligibility',
    icon: UserCheck,
    desc: 'Indian citizen, 18+ on the qualifying date, ordinarily resident at your address. 17-year-olds can apply in advance.',
  },
  {
    step: '2',
    title: 'Fill Form 6',
    icon: FileText,
    desc: 'Apply on the Voters’ Service Portal or the Voter Helpline app with a photo, proof of age and proof of address.',
  },
  {
    step: '3',
    title: 'Verification & EPIC',
    icon: Fingerprint,
    desc: 'A Booth Level Officer may verify your details. Track the application with your reference number; your EPIC is issued on approval.',
  },
  {
    step: '4',
    title: 'Confirm in the roll',
    icon: Verified,
    desc: 'Search the electoral roll before polling day to confirm your name, part number and polling station.',
  },
];

const DOCS = [
  { id: 'photo', label: 'Recent passport-size photograph' },
  { id: 'age', label: 'Proof of age (e.g. birth certificate, school certificate, Aadhaar, passport)' },
  { id: 'address', label: 'Proof of address (e.g. utility bill, bank passbook, rent agreement, Aadhaar)' },
  { id: 'mobile', label: 'Mobile number or email for OTP' },
];

export const GuideView = () => {
  const { state, updateProfile, toggleChecklist } = useApp();
  const [open, setOpen] = useState(false);
  const [wizStep, setWizStep] = useState(0);
  const [status, setStatus] = useState<RegistrationStatus>(state.profile.registration);
  const [docs, setDocs] = useState<Record<string, boolean>>({});
  const [constituency, setConstituency] = useState(state.profile.constituency);
  const [epic, setEpic] = useState(state.profile.epic);

  const age = ageFrom(state.profile.dob);

  const start = () => {
    setWizStep(0);
    setOpen(true);
  };

  const finish = () => {
    updateProfile({ registration: status, constituency: constituency.trim(), epic: epic.trim().toUpperCase() });
    toggleChecklist('registered', status === 'registered' || status === 'applied');
    setOpen(false);
  };

  const allDocs = DOCS.every((d) => docs[d.id]);

  return (
    <AppShell className="max-w-2xl">
      <section className="mb-10 text-center">
        <h2 className="text-32 sm:text-48 font-bold text-slate-900 mb-4">Registration Guide</h2>
        <p className="text-18 text-secondary">
          How to enrol as a voter in India. Registration itself happens on the official Election Commission portal; this
          guide helps you prepare and tracks your progress.
        </p>
      </section>

      <ol className="space-y-6">
        {STEPS.map((item) => (
          <li key={item.step}>
            <GlassPanel className="p-6 sm:p-8 flex gap-5 items-start">
              <div className="flex-shrink-0 w-12 h-12 glass-panel flex items-center justify-center text-tertiary rounded-full">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-12 font-bold text-primary bg-primary-container px-2 py-0.5 rounded-full uppercase">
                    Step {item.step}
                  </span>
                  <h3 className="text-24 font-bold text-slate-900">{item.title}</h3>
                </div>
                <p className="text-secondary leading-relaxed">{item.desc}</p>
              </div>
            </GlassPanel>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={start}
          className="bg-gradient-to-r from-tertiary to-secondary text-white px-8 py-4 rounded-full text-18 font-bold shadow-lg hover:scale-105 active:scale-95 transition-transform"
        >
          Start Registration
        </button>
        <a
          href={OFFICIAL_LINKS.voterPortal}
          target="_blank"
          rel="noreferrer"
          className="glass-panel px-8 py-4 rounded-full text-18 font-bold text-slate-800 flex items-center justify-center gap-2 hover:bg-white/80"
        >
          Official portal <ExternalLink className="w-5 h-5" />
        </a>
      </div>
      <p className="mt-6 text-center text-sm text-slate-500">
        Voter helpline: <strong>{OFFICIAL_LINKS.helpline}</strong>
      </p>

      <Modal open={open} onClose={() => setOpen(false)} title={`Registration helper — step ${wizStep + 1} of 3`}>
        {wizStep === 0 && (
          <div className="space-y-4">
            <p className="text-slate-700">Where are you in the process?</p>
            {(
              [
                ['not-registered', 'I have not registered yet'],
                ['applied', 'I have submitted Form 6 and am waiting'],
                ['registered', 'I am already registered (I have an EPIC)'],
              ] as [RegistrationStatus, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                onClick={() => setStatus(value)}
                className={cn(
                  'w-full text-left p-4 rounded-lg border transition-all',
                  status === value ? 'border-primary bg-primary-container/40' : 'border-slate-200 hover:bg-slate-50',
                )}
              >
                {label}
              </button>
            ))}
            {age !== null && age < 18 && (
              <p className="text-sm text-amber-700">Your date of birth shows you are {age}. You can apply in advance at 17.</p>
            )}
          </div>
        )}

        {wizStep === 1 && (
          <div className="space-y-3">
            {status === 'registered' ? (
              <p className="text-slate-700">Great — you only need your EPIC and to confirm your entry in the electoral roll.</p>
            ) : (
              <>
                <p className="text-slate-700">Keep these ready before you open Form 6:</p>
                {DOCS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDocs((x) => ({ ...x, [d.id]: !x[d.id] }))}
                    className="w-full flex items-start gap-3 text-left p-3 rounded-lg hover:bg-slate-50"
                  >
                    {docs[d.id] ? (
                      <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm text-slate-700">{d.label}</span>
                  </button>
                ))}
                <a
                  href={OFFICIAL_LINKS.voterPortal}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    'mt-2 flex items-center justify-center gap-2 w-full py-3 rounded-lg font-semibold',
                    allDocs ? 'bg-gradient-to-r from-tertiary to-primary text-white' : 'bg-slate-100 text-slate-700',
                  )}
                >
                  Open Form 6 on voters.eci.gov.in <ExternalLink className="w-4 h-4" />
                </a>
              </>
            )}
          </div>
        )}

        {wizStep === 2 && (
          <div className="space-y-4">
            <p className="text-slate-700">Save details for your dashboard (optional, stored only on this device):</p>
            <label className="block space-y-1">
              <span className="text-12 font-bold text-slate-500 uppercase">Assembly / Parliamentary constituency</span>
              <input className={inputClass} value={constituency} onChange={(e) => setConstituency(e.target.value)} />
            </label>
            {status === 'registered' && (
              <label className="block space-y-1">
                <span className="text-12 font-bold text-slate-500 uppercase">EPIC number</span>
                <input className={inputClass} value={epic} onChange={(e) => setEpic(e.target.value)} placeholder="ABC1234567" />
              </label>
            )}
          </div>
        )}

        <div className="mt-6 flex justify-between gap-3">
          <button
            onClick={() => (wizStep === 0 ? setOpen(false) : setWizStep(wizStep - 1))}
            className="px-5 py-3 rounded-lg border border-slate-200 font-semibold"
          >
            {wizStep === 0 ? 'Cancel' : 'Back'}
          </button>
          {wizStep < 2 ? (
            <button
              onClick={() => setWizStep(wizStep + 1)}
              disabled={status === 'unknown'}
              className="px-5 py-3 rounded-lg bg-gradient-to-r from-tertiary to-primary text-white font-semibold disabled:opacity-50"
            >
              Next
            </button>
          ) : (
            <button onClick={finish} className="px-5 py-3 rounded-lg bg-gradient-to-r from-tertiary to-primary text-white font-semibold">
              Save
            </button>
          )}
        </div>
      </Modal>
    </AppShell>
  );
};
