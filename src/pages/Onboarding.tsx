import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, CheckCircle, Landmark, Lock, Mail, Shield, User } from 'lucide-react';
import { GlassPanel, Modal, PrivacyNotice, inputClass } from '../components/ui';
import { ageFrom, useApp } from '../lib/store';
import { OFFICIAL_LINKS } from '../data/sample';

export const LoginView = () => {
  const { state, update, updateProfile } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState(state.profile.name);
  const [email, setEmail] = useState(state.profile.email);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState<null | 'privacy' | 'forgot'>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid email address.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setError('');
    updateProfile({ name: name.trim(), email: email.trim() });
    update((s) => ({ ...s, signedIn: true }));
    navigate(state.ageVerified ? '/dashboard' : '/verification');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 py-12">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-[480px]">
        <div className="flex flex-col items-center mb-10 space-y-4">
          <div className="glass-panel w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <div className="text-center">
            <h1 className="text-32 font-bold text-on-surface tracking-tight">चुनाव Yatra</h1>
            <p className="text-on-surface-variant mt-1 opacity-70">Democratic journey, redefined.</p>
          </div>
        </div>

        <GlassPanel className="p-6 sm:p-container shadow-xl">
          <form className="space-y-5" onSubmit={submit} noValidate>
            <Field label="Your name" icon={User}>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
                className={inputClass + ' pl-12'}
              />
            </Field>
            <Field label="Email address" icon={Mail}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                className={inputClass + ' pl-12'}
              />
            </Field>
            <Field
              label="Password"
              icon={Lock}
              extra={
                <button type="button" onClick={() => setInfo('forgot')} className="text-12 font-medium text-primary">
                  Forgot password?
                </button>
              }
            >
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className={inputClass + ' pl-12'}
              />
            </Field>

            {error && (
              <p role="alert" className="flex items-center gap-2 text-sm text-error">
                <AlertCircle className="w-4 h-4" /> {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 px-6 mt-2 rounded-full bg-gradient-to-r from-tertiary to-primary text-white font-semibold shadow-lg hover:shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-on-surface-variant border-t border-white/30 pt-6">
            Demo sign-in: your details stay on this device. No account is created on a server.
          </p>
        </GlassPanel>

        <div className="mt-8 text-center">
          <button onClick={() => setInfo('privacy')} className="text-sm text-on-surface-variant hover:text-primary">
            Privacy &amp; Terms
          </button>
        </div>
      </motion.div>

      <Modal open={info === 'privacy'} onClose={() => setInfo(null)} title="Privacy & Terms">
        <PrivacyNotice />
      </Modal>
      <Modal open={info === 'forgot'} onClose={() => setInfo(null)} title="Forgot password">
        <p className="text-sm text-slate-700">
          This demo has no server accounts, so there is no password to recover. Enter any password of 6+ characters to
          continue; your data is stored only in this browser.
        </p>
      </Modal>
    </div>
  );
};

const Field = ({
  label,
  icon: Icon,
  extra,
  children,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  extra?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <label className="block space-y-2">
    <span className="flex justify-between items-center px-1">
      <span className="text-12 font-bold text-on-surface-variant uppercase tracking-wider">{label}</span>
      {extra}
    </span>
    <span className="relative block">
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 pointer-events-none z-10" />
      {children}
    </span>
  </label>
);

export const VerificationView = () => {
  const { state, update, updateProfile } = useApp();
  const navigate = useNavigate();
  const [dob, setDob] = useState(state.profile.dob);
  const [result, setResult] = useState<null | 'under17' | 'seventeen'>(null);
  const [privacy, setPrivacy] = useState(false);

  const age = ageFrom(dob);
  const today = new Date().toISOString().slice(0, 10);

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (age === null) return;
    updateProfile({ dob });
    if (age >= 18) {
      update((s) => ({ ...s, ageVerified: true }));
      navigate('/dashboard');
    } else {
      setResult(age === 17 ? 'seventeen' : 'under17');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 py-12">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-xl">
        <GlassPanel className="p-8 sm:p-12 text-center shadow-xl">
          <div className="mb-8 flex justify-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg">
              <Landmark className="text-white w-8 h-8" />
            </div>
          </div>
          <h1 className="text-32 sm:text-48 font-bold text-on-surface tracking-tight">Age check</h1>
          <p className="text-18 text-on-surface-variant mt-3 mb-8">
            You must be 18 or older to vote in India. Enter your date of birth to continue.
          </p>

          {result ? (
            <div className="space-y-6 text-left">
              <div className="p-5 rounded-lg bg-amber-50/80 border border-amber-200 text-amber-900">
                {result === 'seventeen' ? (
                  <p>
                    You are 17. You can&apos;t vote yet, but 17-year-olds can <strong>apply in advance</strong> with Form 6
                    so they are enrolled once they turn 18. See{' '}
                    <a className="underline font-semibold" href={OFFICIAL_LINKS.voterPortal} target="_blank" rel="noreferrer">
                      voters.eci.gov.in
                    </a>
                    .
                  </p>
                ) : (
                  <p>
                    You&apos;re not old enough to vote yet (age {age}). You can still explore how elections work. Come back
                    when you turn 17 to apply in advance.
                  </p>
                )}
              </div>
              <button
                onClick={() => setResult(null)}
                className="glass-panel w-full rounded-lg p-4 font-semibold hover:bg-white/60"
              >
                Change date of birth
              </button>
            </div>
          ) : (
            <form onSubmit={verify} className="space-y-6">
              <label className="block text-left space-y-2">
                <span className="text-12 font-bold text-on-surface-variant uppercase tracking-wider ml-1">Date of birth</span>
                <input
                  type="date"
                  required
                  max={today}
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className={inputClass}
                />
              </label>
              <button
                type="submit"
                disabled={age === null}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg p-5 text-white transition-all hover:scale-[1.01] active:scale-95 shadow-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:scale-100"
              >
                <CheckCircle className="w-6 h-6" />
                <span className="text-18 font-bold">Verify age{age !== null ? ` (${age})` : ''}</span>
              </button>
            </form>
          )}

          <p className="mt-10 text-12 font-bold text-outline uppercase tracking-widest opacity-70">
            Self-declared check only. Official verification happens when you enrol with the ECI.
          </p>
        </GlassPanel>
        <div className="mt-8 text-center">
          <button onClick={() => setPrivacy(true)} className="text-sm text-on-surface-variant hover:text-primary">
            Privacy Policy &amp; Terms of Service
          </button>
        </div>
      </motion.div>
      <Modal open={privacy} onClose={() => setPrivacy(false)} title="Privacy & Terms">
        <PrivacyNotice />
      </Modal>
    </div>
  );
};
