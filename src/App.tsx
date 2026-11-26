/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AppProvider, useApp } from './lib/store';
import { AssistantProvider } from './lib/assistant';
import { LoginView, VerificationView } from './pages/Onboarding';
import { DashboardView } from './pages/Dashboard';
import { AssistantView, VoiceAssistantView } from './pages/Assistant';
import { GuideView } from './pages/Guide';
import { MapView } from './pages/Map';
import { ProfileView } from './pages/Profile';
import { RoadmapView } from './pages/Roadmap';
import { ManifestosView } from './pages/Manifestos';

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    className="w-full"
  >
    {children}
  </motion.div>
);

/** Requires sign-in, then the age check, before showing the app screens. */
const Guard = ({ children, needAge = true }: { children: React.ReactNode; needAge?: boolean }) => {
  const { state } = useApp();
  if (!state.signedIn) return <Navigate to="/" replace />;
  if (needAge && !state.ageVerified) return <Navigate to="/verification" replace />;
  return <PageTransition>{children}</PageTransition>;
};

const Landing = () => {
  const { state } = useApp();
  if (state.signedIn) return <Navigate to={state.ageVerified ? '/dashboard' : '/verification'} replace />;
  return (
    <PageTransition>
      <LoginView />
    </PageTransition>
  );
};

const TITLES: Record<string, string> = {
  '/': 'Sign in',
  '/verification': 'Age check',
  '/dashboard': 'Dashboard',
  '/assistant': 'Assistant',
  '/voice': 'Voice assistant',
  '/guide': 'Registration guide',
  '/map': 'Polling stations',
  '/profile': 'Profile',
  '/roadmap': 'Election roadmap',
  '/manifestos': 'Manifesto explorer',
};

const AnimatedRoutes = () => {
  const location = useLocation();
  useEffect(() => {
    const t = TITLES[location.pathname];
    document.title = t ? `${t} · चुनाव Yatra` : 'चुनाव Yatra';
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/verification" element={<Guard needAge={false}><VerificationView /></Guard>} />
        <Route path="/dashboard" element={<Guard><DashboardView /></Guard>} />
        <Route path="/assistant" element={<Guard><AssistantView /></Guard>} />
        <Route path="/voice" element={<Guard><VoiceAssistantView /></Guard>} />
        <Route path="/guide" element={<Guard><GuideView /></Guard>} />
        <Route path="/map" element={<Guard><MapView /></Guard>} />
        <Route path="/profile" element={<Guard><ProfileView /></Guard>} />
        <Route path="/roadmap" element={<Guard><RoadmapView /></Guard>} />
        <Route path="/manifestos" element={<Guard><ManifestosView /></Guard>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AssistantProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <AnimatedRoutes />
          </BrowserRouter>
        </MotionConfig>
      </AssistantProvider>
    </AppProvider>
  );
}
