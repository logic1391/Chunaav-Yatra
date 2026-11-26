import React, { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  FlaskConical,
  LayoutDashboard,
  Map as MapIcon,
  MessageSquare,
  Route as RouteIcon,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { initials, useApp } from '../lib/store';

export const GlassPanel = ({
  children,
  className,
  variant = 'default',
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'heavy' }) => (
  <div
    className={cn(variant === 'default' ? 'glass-panel' : 'glass-panel-heavy', 'rounded-lg overflow-hidden', className)}
    {...props}
  >
    {children}
  </div>
);

export const SampleBadge = ({ label = 'Sample data', className }: { label?: string; className?: string }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100/80 text-amber-800 text-[11px] font-bold uppercase tracking-wider border border-amber-200',
      className,
    )}
    title="Illustrative data, not official election information"
  >
    <FlaskConical className="w-3 h-3" />
    {label}
  </span>
);

export const Avatar = ({ size = 40, className }: { size?: number; className?: string }) => {
  const { state } = useApp();
  const { avatar, name } = state.profile;
  return (
    <div
      className={cn(
        'rounded-full border border-white/60 overflow-hidden shadow-sm bg-gradient-to-br from-primary to-tertiary text-white font-bold flex items-center justify-center shrink-0',
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {avatar ? <img src={avatar} alt="Profile" className="w-full h-full object-cover" /> : initials(name)}
    </div>
  );
};

const TABS = [
  { name: 'Home', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Roadmap', icon: RouteIcon, path: '/roadmap' },
  { name: 'Guide', icon: Sparkles, path: '/guide' },
  { name: 'Map', icon: MapIcon, path: '/map' },
  { name: 'Manifestos', icon: BookOpen, path: '/manifestos' },
];

export const Navbar = ({ title = 'चुनाव Yatra', right }: { title?: string; right?: React.ReactNode }) => (
  <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-[25px] border-b border-white/40 shadow-sm h-16 flex items-center justify-between px-4 sm:px-8">
    <Link to="/dashboard" className="flex items-center gap-3">
      <Shield className="w-6 h-6 text-pink-500" />
      <span className="text-xl font-bold text-slate-900 tracking-tight">{title}</span>
    </Link>
    <nav className="hidden md:flex items-center gap-1" aria-label="Main">
      {TABS.map((t) => (
        <NavLink
          key={t.path}
          to={t.path}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-colors',
              isActive ? 'bg-pink-100/70 text-pink-700' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60',
            )
          }
        >
          <t.icon className="w-4 h-4" />
          {t.name}
        </NavLink>
      ))}
    </nav>
    <div className="flex items-center gap-3">
      {right}
      <Link to="/profile" aria-label="Profile">
        <Avatar />
      </Link>
    </div>
  </header>
);


export const BottomNav = () => (
  <nav aria-label="Main" className="md:hidden fixed bottom-0 w-full z-50 rounded-t-[32px] bg-white/80 backdrop-blur-[25px] border-t border-white/40 h-20 flex justify-around items-center px-2 sm:px-6 pb-2">
    {TABS.map((t) => (
      <NavLink
        key={t.path}
        to={t.path}
        className={({ isActive }) =>
          cn(
            'flex flex-col items-center justify-center rounded-full px-3 py-1 transition-all',
            isActive ? 'bg-pink-100/60 text-pink-600' : 'text-slate-500 hover:text-slate-800',
          )
        }
      >
        <t.icon className="w-6 h-6" />
        <span className="text-[11px] sm:text-[12px] font-medium">{t.name}</span>
      </NavLink>
    ))}
  </nav>
);

/** Standard page chrome: top bar, bottom tabs and assistant shortcut. */
export const AppShell = ({
  children,
  className,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
}) => (
  <div className="flex flex-col min-h-screen">
    <Navbar title={title} />
    <main className={cn('flex-grow pt-24 pb-32 md:pb-16 px-4 sm:px-6 max-w-6xl mx-auto w-full', className)}>{children}</main>
    <BottomNav />
    <Link
      to="/assistant"
      aria-label="Open चुनाव Assistant"
      className="fixed bottom-24 md:bottom-8 right-6 z-40 w-14 h-14 bg-gradient-to-br from-primary to-tertiary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
    >
      <MessageSquare className="w-6 h-6" />
    </Link>
  </div>
);

export const Modal = ({
  open,
  onClose,
  title,
  children,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  wide?: boolean;
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className={cn('glass-panel-heavy rounded-lg shadow-2xl w-full max-h-[85vh] overflow-y-auto', wide ? 'max-w-4xl' : 'max-w-lg')}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/60 sticky top-0 bg-white/90 backdrop-blur">
              <h2 className="text-lg font-bold text-slate-900">{title}</h2>
              <button onClick={onClose} aria-label="Close" className="p-2 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Toggle = ({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={cn(
      'w-12 h-6 rounded-full relative flex items-center px-1 transition-colors shrink-0',
      checked ? 'bg-pink-500' : 'bg-slate-300',
    )}
  >
    <span className={cn('w-4 h-4 bg-white rounded-full shadow-sm transition-all', checked ? 'ml-auto' : 'ml-0')} />
  </button>
);

export const PrivacyNotice = () => (
  <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
    <p>
      चुनाव Yatra is an informational demo app. It is <strong>not</strong> affiliated with the Election Commission of
      India and cannot register you to vote.
    </p>
    <p>
      Your profile, checklist and settings are stored only in this browser (localStorage). Nothing is sent to a server,
      except questions you type into the चुनाव Assistant, which are sent to Google&apos;s Gemini API when an API key is
      configured.
    </p>
    <p>Location is used only on the Map screen, in your browser, to sort nearby stations. It is never stored.</p>
    <p>Signing out from the Profile screen erases all locally stored data.</p>
  </div>
);

export const inputClass =
  'glass-input w-full px-4 py-3 rounded-lg text-on-surface focus:ring-2 focus:ring-primary/30 outline-none bg-white/50';
