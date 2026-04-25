/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Mail, 
  Lock, 
  ArrowRight, 
  Verified, 
  Calendar, 
  Users, 
  CheckCircle, 
  Map as MapIcon, 
  BookOpen, 
  LayoutDashboard, 
  Sparkles, 
  User, 
  Search, 
  MessageSquare,
  Fingerprint,
  FileText,
  BadgeCheck,
  MoreVertical,
  Send,
  Paperclip,
  Mic,
  Volume2,
  ChevronRight,
  Info,
  Download,
  Bell,
  Edit2,
  XCircle,
  Landmark,
  Leaf,
  Building2,
  Scale,
  Navigation,
  Clock
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const GlassPanel = ({ children, className, variant = 'default', ...props }: { children: React.ReactNode, className?: string, variant?: 'default' | 'heavy', [key: string]: any }) => (
  <div className={cn(
    variant === 'default' ? "glass-panel" : "glass-panel-heavy",
    "rounded-lg overflow-hidden",
    className
  )} {...props}>
    {children}
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-[25px] border-b border-white/40 shadow-sm h-16 flex items-center justify-between px-8">
    <div className="flex items-center gap-3">
      <Shield className="w-6 h-6 text-pink-500" />
      <span className="text-xl font-bold text-slate-900 tracking-tight">चुनाव Yatra</span>
    </div>
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full border border-white/40 overflow-hidden shadow-sm">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDolB-yGSapmKEmtOv8_Y8rz6tTMKLAeUW7PBe2mpXQFxldMXAuBQCUmw7Suekcws-uEahMpGnlacSjsYOaWD_UIQj8TeYTNLfkyR7e1YCdq7Gzze1dEfkr_LRSezgzIBOI6gOLAx_zsVFAVx6Fxbf2djM2uRS3kdn05RMJEyCX4qYMB-hhMo9yN8AZ7N8S_tOcWi9rLPuFBWxPS5dgyQT_REyMXkp6OAcaZVLS8flxmJMFqtMxK6bJxCyrTZh7hhqab37la_eqM5Q" 
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </nav>
);

const BottomNav = () => {
  const location = useLocation();
  const tabs = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Guide', icon: Sparkles, path: '/guide' },
    { name: 'Map', icon: MapIcon, path: '/map' },
    { name: 'Profile', icon: User, path: '/profile' },
  ];

  return null; // Defined per view based on mockups
};

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="w-full"
  >
    {children}
  </motion.div>
);

// --- Pages ---

const LoginView = () => (
  <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12">
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="w-full max-w-[480px]"
    >
      <div className="flex flex-col items-center mb-12 space-y-4">
        <div className="glass-panel w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg">
          <Shield className="w-10 h-10 text-primary" />
        </div>
        <div className="text-center">
          <h1 className="text-32 font-bold text-on-surface tracking-tight">चुनाव Yatra</h1>
          <p className="text-on-surface-variant mt-1 opacity-70">Democratic journey, redefined.</p>
        </div>
      </div>

      <GlassPanel className="p-container shadow-xl">
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-12 font-bold text-on-surface-variant block ml-1 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
              <input 
                type="email" 
                placeholder="name@civicflow.com" 
                className="glass-input w-full pl-12 pr-4 py-4 rounded-lg text-on-surface focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-12 font-bold text-on-surface-variant uppercase tracking-wider">Password</label>
              <Link to="#" className="text-12 font-medium text-primary">Forgot Password?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="glass-input w-full pl-12 pr-4 py-4 rounded-lg text-on-surface focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center px-1">
            <input type="checkbox" className="w-5 h-5 rounded border-outline-variant text-primary cursor-pointer" id="remember" />
            <label htmlFor="remember" className="ml-3 text-sm text-on-surface-variant cursor-pointer">Keep me signed in</label>
          </div>

          <Link to="/verification">
            <button className="w-full py-4 px-6 mt-6 rounded-full bg-gradient-to-r from-tertiary to-primary text-white font-semibold shadow-lg hover:shadow-xl active:scale-[0.98] transition-all flex items-center justify-center space-x-2">
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </form>

        <div className="mt-10 text-center border-t border-white/20 pt-8">
          <p className="text-sm text-on-surface-variant">
            New to CivicFlow? <Link to="/guide" className="font-semibold text-tertiary ml-1">Create Account</Link>
          </p>
        </div>
      </GlassPanel>

      <div className="mt-12 text-center">
        <p className="text-[10px] text-outline tracking-widest uppercase">Secured by चुनाव Yatra Encryption Protocol</p>
      </div>
    </motion.div>
  </div>
);

const DashboardView = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow pt-24 pb-32 px-6 max-w-6xl mx-auto w-full">
      <header className="mb-8">
        <h1 className="text-48 font-bold text-slate-900 mb-2">Welcome, Voter</h1>
        <p className="text-18 text-slate-600">Your democratic participation dashboard is ready.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassPanel className="md:col-span-2 p-8 flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="flex justify-between items-start mb-6">
              <span className="px-3 py-1 bg-pink-100/50 text-pink-600 rounded-full text-12 font-bold uppercase tracking-wider">Identity Verified</span>
              <Verified className="text-pink-400 w-6 h-6" />
            </div>
            <h2 className="text-32 font-bold text-slate-900 mb-1">Voter Status: Active</h2>
            <p className="text-on-surface-variant opacity-60">Last updated: 2 hours ago • Next Election: Nov 5, 2024</p>
          </div>
          <div className="mt-8 flex gap-3">
            <button className="bg-gradient-to-r from-primary to-tertiary text-white px-6 py-3 rounded-full text-12 font-bold uppercase tracking-wider hover:opacity-90">
              View Digital ID
            </button>
            <button className="glass-panel px-6 py-3 rounded-full text-12 font-bold uppercase tracking-wider text-slate-700 hover:bg-white/40">
              Update Details
            </button>
          </div>
        </GlassPanel>

        <div className="flex flex-col gap-6">
          <GlassPanel className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100/50 flex items-center justify-center text-blue-600">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-12 font-bold text-slate-400 uppercase tracking-wider">Next Election</p>
              <p className="text-24 font-bold text-slate-900">42 Days</p>
            </div>
          </GlassPanel>
          <GlassPanel className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-100/50 flex items-center justify-center text-purple-600">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-12 font-bold text-slate-400 uppercase tracking-wider">Total Voters</p>
              <p className="text-24 font-bold text-slate-900">1.2M</p>
            </div>
          </GlassPanel>
        </div>

        <section className="md:col-span-3 mt-4">
          <div className="flex items-center gap-3 mb-6">
            <BadgeCheck className="text-slate-600 w-6 h-6" />
            <h3 className="text-24 font-bold text-slate-900">Action Checklist</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Registration', desc: 'Your registration is confirmed and verified for the current cycle.', icon: CheckCircle, color: 'text-emerald-500', link: '/guide' },
              { title: 'Find Polling Booth', desc: 'Locate the nearest station and check real-time queue status.', icon: MapIcon, color: 'text-pink-400', link: '/map' },
              { title: 'Manifesto', desc: 'Read and compare policy documents from all active candidates.', icon: BookOpen, color: 'text-blue-400', link: '/manifestos' },
            ].map((item, i) => (
              <Link key={i} to={item.link}>
                <GlassPanel className="p-6 h-full group cursor-pointer hover:bg-white/90 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <item.icon className={cn(item.color, "w-8 h-8")} />
                    <ArrowRight className="text-slate-300 group-hover:text-pink-400 transition-colors w-5 h-5" />
                  </div>
                  <h4 className="text-18 font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </GlassPanel>
              </Link>
            ))}
          </div>
        </section>

        <GlassPanel className="md:col-span-3 h-64 relative">
          <img 
            className="absolute inset-0 w-full h-full object-cover opacity-60" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzFwl5ubQUDiMF5l_4lY1K72Cx4dCEDD44xSsj7cPY-Ck3fNKTc8y2GsMZAlWmbni4gNxxUFyWaRrTszX1bMyzbMnidt1BNOGEDvqHNKk0KJxmeCa-rkIsE-sCOx7w129JPURIK_HiQNvvH_J9zs0ggJAdah-aC2tAtopL3v-77CybylsjAy4hEhSORj08sw-cNVGh-UO7HNhaZl7G_bfv6wDk8Gtu0XV3yujOCAQoEhcJKjjhOQJcSTEWrGPkCbDFM3z6aUXOe1o" 
            alt="Map"
          />
          <div className="relative z-10 p-8 flex flex-col justify-center h-full bg-gradient-to-r from-white/80 to-transparent">
            <p className="text-12 font-bold text-pink-600 uppercase tracking-wider mb-2">Current Location</p>
            <h3 className="text-32 font-bold text-slate-900">District 4, Sector B</h3>
            <p className="text-slate-600 max-w-md">You are assigned to the Central Community Hall polling station. Directions are ready in the Map tab.</p>
          </div>
        </GlassPanel>
      </div>
    </main>

    <nav className="fixed bottom-0 w-full z-50 rounded-t-[32px] bg-white/70 backdrop-blur-[25px] border-t border-white/40 h-20 flex justify-around items-center px-6 pb-2">
      <Link to="/dashboard" className="flex flex-col items-center justify-center bg-pink-100/50 text-pink-600 rounded-full px-4 py-1 transition-all">
        <LayoutDashboard className="w-6 h-6" />
        <span className="text-[12px] font-medium">Dashboard</span>
      </Link>
      <Link to="/guide" className="flex flex-col items-center justify-center text-slate-400">
        <Sparkles className="w-6 h-6" />
        <span className="text-[12px] font-medium">Guide</span>
      </Link>
      <Link to="/map" className="flex flex-col items-center justify-center text-slate-400">
        <MapIcon className="w-6 h-6" />
        <span className="text-[12px] font-medium">Map</span>
      </Link>
      <Link to="/profile" className="flex flex-col items-center justify-center text-slate-400">
        <User className="w-6 h-6" />
        <span className="text-[12px] font-medium">Profile</span>
      </Link>
    </nav>

    <Link to="/assistant" className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-primary to-tertiary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform">
      <MessageSquare className="w-6 h-6" />
    </Link>
  </div>
);

const AssistantView = () => (
  <div className="flex flex-col min-h-screen">
    <header className="fixed top-0 w-full z-50 glass-panel shadow-sm">
      <div className="flex justify-between items-center h-16 px-8">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-pink-500" />
          <span className="text-xl font-bold text-slate-900">चुनाव Yatra Assistant</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-white/40"><Search className="w-5 h-5 text-slate-600" /></button>
          <div className="w-10 h-10 rounded-full border-2 border-white/60 overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd0GmVhQ2_ZXjcMn_G5oHnkNZXrXCW_GKEO3ngAsc7AeUu8ffz_AAezbh3PFDLqNDiRXCiPUCjmaumjEROFwLt4i_EJQVHM3-kYEG37QC_T0iSHHTDwBHCxlSEQlTYFoK3CeomxjBKK0QRK0F6Pmbp6-8SSR8RMRudSHJjkxfns3F0ryzcotlCMXDUdi4EGvUfnc6RME1Ap7JSnWhFeE6Ymztq5-DepsLvpVtXhyVOafUgHrRX_1uLVaYNa0OsxUrZZEv_li81Q7s" alt="User" />
          </div>
        </div>
      </div>
    </header>

    <main className="flex-grow pt-24 pb-32 px-6 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
      <div className="w-full space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-pink-500 shrink-0">
            <Sparkles className="w-6 h-6 fill-current" />
          </div>
          <GlassPanel className="p-8 rounded-tl-none max-w-[85%] shadow-sm">
            <p className="text-18 text-on-surface">Hello! I'm your चुनाव Yatra Assistant. I'm here to help you navigate the voting process smoothly. To get started...</p>
            <p className="text-32 font-bold mt-4 text-slate-900">Are you a first-time voter?</p>
          </GlassPanel>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 mt-8 pl-16">
          <button className="glass-chip flex-1 p-8 rounded-lg flex flex-col items-center gap-4 hover:bg-white/50 group">
            <div className="w-16 h-16 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8" />
            </div>
            <span className="text-24 font-bold text-slate-900">Yes</span>
            <span className="text-12 font-bold text-slate-500 uppercase">I'm new to this</span>
          </button>
          <button className="glass-chip flex-1 p-8 rounded-lg flex flex-col items-center gap-4 hover:bg-white/50 group">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <BadgeCheck className="w-8 h-8" />
            </div>
            <span className="text-24 font-bold text-slate-900">No</span>
            <span className="text-12 font-bold text-slate-500 uppercase">I've voted before</span>
          </button>
        </div>
      </div>

      <GlassPanel className="mt-16 w-full p-8 flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEhOFYexBlz3W34cBkQ8pc45seAukS9y4T8F9ank_AzThYYu4d0h3R_UMvk4iaTYbSDn3UhKAz2_-x62B5EmZEJlgPPdJnjvtxie9BBIe5l5-811SPwnEA4L2OL7eVyHNGj7xlxyjwy4BREq03yTxmSyFzvBYAdMB_mAVRgT0liKRmLKwTMLNWnUAshVJKwXjKOTlXDhmFsfDbdIHviXLmTWwzWLdz2Rqlrp8eJMhBr-3RucmGb3fohWgipC6gqlkbM_zf_Aas1ZI" alt="Booth" className="w-full h-full object-cover" />
        </div>
        <div className="text-center md:text-left">
          <h4 className="text-24 font-bold text-slate-900 mb-1">Your privacy matters</h4>
          <p className="text-on-surface-variant leading-relaxed">This guide is strictly for your personal use. चुनाव Yatra does not store your specific answers or personal identifiers during this session.</p>
        </div>
        <div className="ml-auto flex gap-2">
          <span className="text-12 font-bold bg-secondary/10 text-secondary px-3 py-1 rounded-full uppercase">Encrypted</span>
          <span className="text-12 font-bold bg-secondary/10 text-secondary px-3 py-1 rounded-full uppercase">Private</span>
        </div>
      </GlassPanel>
    </main>

    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-50">
      <GlassPanel className="p-4 rounded-full flex items-center gap-4 shadow-xl">
        <button className="p-2 text-slate-400 hover:text-pink-500"><Paperclip className="w-6 h-6" /></button>
        <div className="flex-grow text-slate-400 px-2">Type a question...</div>
        <button className="bg-gradient-to-r from-tertiary to-primary text-white p-3 rounded-full shadow-lg">
          <Send className="w-6 h-6" />
        </button>
      </GlassPanel>
    </div>
  </div>
);

const GuideView = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow pt-24 pb-32 px-6 max-w-2xl mx-auto w-full">
      <section className="mb-10 text-center">
        <h2 className="text-48 font-bold text-slate-900 mb-4">Registration Guide</h2>
        <p className="text-18 text-secondary">Follow these simple steps to get started with your professional चुनाव Yatra account.</p>
      </section>

      <div className="space-y-8 relative">
        {[
          { step: '1', title: 'Verify Identity', icon: Fingerprint, desc: 'Securely upload your legal documentation to ensure a safe and trusted community experience for all members.' },
          { step: '2', title: 'Fill Form', icon: FileText, desc: 'Tell us more about your background and interests. This helps us customize your dashboard and local impact journey.' },
          { step: '3', title: 'Confirmation', icon: Verified, desc: 'Review your application and submit. Our team will verify your details within 24 hours of submission.' },
        ].map((item, i) => (
          <div key={i} className="relative">
            <GlassPanel className="p-8 flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 glass-panel flex items-center justify-center text-tertiary rounded-full">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-12 font-bold text-primary bg-primary-container px-2 py-0.5 rounded-full uppercase">Step {item.step}</span>
                  <h3 className="text-24 font-bold text-slate-900">{item.title}</h3>
                </div>
                <p className="text-secondary leading-relaxed">{item.desc}</p>
              </div>
            </GlassPanel>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <button className="bg-gradient-to-r from-tertiary to-secondary text-white px-10 py-4 rounded-full text-24 font-bold shadow-lg hover:scale-105 active:scale-95 transition-transform">
          Start Registration
        </button>
      </div>
    </main>

    <nav className="fixed bottom-0 w-full z-50 rounded-t-[32px] bg-white/70 backdrop-blur-[25px] border-t border-white/40 h-20 flex justify-around items-center px-6 pb-2">
      <Link to="/dashboard" className="flex flex-col items-center justify-center text-slate-400">
        <LayoutDashboard className="w-6 h-6" />
        <span className="text-[12px] font-medium">Dashboard</span>
      </Link>
      <Link to="/guide" className="flex flex-col items-center justify-center bg-pink-100/50 text-pink-600 rounded-full px-4 py-1 transition-all">
        <Sparkles className="w-6 h-6 fill-current" />
        <span className="text-[12px] font-medium">Guide</span>
      </Link>
      <Link to="/map" className="flex flex-col items-center justify-center text-slate-400">
        <MapIcon className="w-6 h-6" />
        <span className="text-[12px] font-medium">Map</span>
      </Link>
      <Link to="/profile" className="flex flex-col items-center justify-center text-slate-400">
        <User className="w-6 h-6" />
        <span className="text-[12px] font-medium">Profile</span>
      </Link>
    </nav>
  </div>
);

const MapView = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-pink-50 to-blue-50">
      <img 
        className="absolute inset-0 w-full h-full object-cover opacity-60" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFwClCvDS4dRi5hDQJXojA13sBU9VkQEW2jAhDH4VxtqIELZDQGTnR9C1yK0R6LH0fQ7S7nscqvXByDcLhtumW6L-NRiGD5BQfWWWwrV6PekqWcoZ5GPJV5g0o8i-ZuF_sO6EP-jqeU8SPsjQjy6bCgTY4SuKJKE3Mnuat_VnNaCkAFGYfqPlEf8r_uqPMkF_nl5pJmgaCvAbGQUGmOUgMjUS-UpJLxLUAJjFU558tC8LAVYEzoULgNjZtBq0udICwkLbbImJoOQs" 
        alt="Map"
      />
      
      {/* Markers */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-20"></div>
          <div className="z-10 bg-white p-1 rounded-full shadow-lg">
            <div className="bg-secondary w-8 h-8 rounded-full flex items-center justify-center">
              <User className="text-white w-5 h-5 fill-current" />
            </div>
          </div>
        </div>
        <span className="mt-2 px-3 py-1 glass-panel rounded-full text-[10px] font-bold uppercase tracking-wider text-secondary">You Are Here</span>
      </div>

      <div className="absolute top-[40%] left-[55%] flex flex-col items-center">
        <div className="relative w-14 h-14 flex items-center justify-center">
          <div className="bg-primary w-10 h-10 rounded-full shadow-xl flex items-center justify-center animate-bounce">
            <CheckCircle className="text-white w-6 h-6 fill-current" />
          </div>
        </div>
        <span className="mt-1 px-3 py-1 bg-primary text-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">Nearest Booth</span>
      </div>

      <div className="fixed bottom-28 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-40">
        <GlassPanel className="p-8 shadow-2xl">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-24 font-bold text-on-surface mb-1">Central Library Booth</h2>
              <div className="flex items-center gap-2 text-slate-500">
                <MapIcon className="w-4 h-4" />
                <span className="text-sm">101 Market St, San Francisco</span>
              </div>
            </div>
            <div className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-12 font-bold">
              0.8 MILES
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between p-4 bg-white/30 rounded-lg border border-white/20">
              <div className="flex items-center gap-3">
                <Calendar className="text-tertiary w-6 h-6" />
                <div>
                  <p className="text-12 font-bold text-tertiary uppercase">Wait Time</p>
                  <p className="text-on-surface font-bold">Approx. 12 mins</p>
                </div>
              </div>
              <div className="h-8 w-[1px] bg-white/40"></div>
              <div className="flex items-center gap-3">
                <BadgeCheck className="text-secondary w-6 h-6" />
                <div>
                  <p className="text-12 font-bold text-secondary uppercase">Status</p>
                  <p className="text-on-surface font-bold">Open</p>
                </div>
              </div>
            </div>
            <button className="w-full py-4 bg-gradient-to-r from-primary to-tertiary text-white rounded-full font-semibold shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2">
              <MapIcon className="w-5 h-5" />
              <span>Get Directions</span>
            </button>
          </div>
        </GlassPanel>
      </div>
    </main>

    <nav className="fixed bottom-0 w-full z-50 rounded-t-[32px] bg-white/70 backdrop-blur-[25px] border-t border-white/40 h-20 flex justify-around items-center px-6 pb-2">
      <Link to="/dashboard" className="flex flex-col items-center justify-center text-slate-400">
        <LayoutDashboard className="w-6 h-6" />
        <span className="text-[12px] font-medium">Dashboard</span>
      </Link>
      <Link to="/guide" className="flex flex-col items-center justify-center text-slate-400">
        <Sparkles className="w-6 h-6" />
        <span className="text-[12px] font-medium">Guide</span>
      </Link>
      <Link to="/map" className="flex flex-col items-center justify-center bg-pink-100/50 text-pink-600 rounded-full px-4 py-1 transition-all">
        <MapIcon className="w-6 h-6 fill-current" />
        <span className="text-[12px] font-medium">Map</span>
      </Link>
      <Link to="/profile" className="flex flex-col items-center justify-center text-slate-400">
        <User className="w-6 h-6" />
        <span className="text-[12px] font-medium">Profile</span>
      </Link>
    </nav>
  </div>
);

const ProfileView = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow pt-24 pb-32 px-8 max-w-6xl mx-auto w-full">
      <GlassPanel className="p-8 mb-8 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <div className="h-32 w-32 rounded-full border-4 border-white overflow-hidden shadow-xl">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMRNP1Jz0Wb0D_fkWKBPGtWjnYEIEvTwUEiD1ZFRxB6nUQICzkFckcZR1Xhdf3gNQ7Z3ZcLgpU2hhORVlVBRh3RwwHFx5NMeXXEcZhOwNXCm877dtieXWjTVhJUsogcF-s3KWnZUN3Nk0aOe0efl3gEuiOA9fLOysQgY9WobH3OUREZd06u8PwwWNrfR1b3msg9n-iaf-uNL4BpPaEiobglLWNvE_DiMf4eqk-fdZM0EZIXQXd8tklMvzho4RXMShpvxfIGfolnyI" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg border border-white/40"><Edit2 className="w-5 h-5 text-primary" /></button>
        </div>
        <div className="text-center md:text-left flex-grow">
          <h2 className="text-32 font-bold text-on-surface mb-1">Eleanor Vance</h2>
          <p className="text-18 text-slate-500 mb-4">Member since October 2022 • Brooklyn, NY</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-pink-100/50 rounded-full border border-pink-200/50">
              <Verified className="text-pink-600 w-4 h-4 fill-current" />
              <span className="text-12 font-bold text-pink-600 uppercase">Verified Voter</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-tertiary-container/30 rounded-full border border-tertiary-container/50">
              <Sparkles className="text-tertiary w-4 h-4 fill-current" />
              <span className="text-12 font-bold text-tertiary uppercase">Community Leader</span>
            </div>
          </div>
        </div>
        <button className="bg-gradient-to-r from-tertiary to-secondary text-white px-6 py-3 rounded-lg font-semibold shadow-lg">Edit Profile</button>
      </GlassPanel>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <GlassPanel className="md:col-span-8 p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-24 font-bold">Personal Info</h3>
            <Info className="text-slate-400 w-6 h-6" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { label: 'Full Name', value: 'Eleanor Vance' },
              { label: 'Email Address', value: 'e.vance@designflow.com' },
              { label: 'Phone Number', value: '+1 (555) 012-3456' },
              { label: 'Residential District', value: 'Kings County - District 33' },
            ].map((field, i) => (
              <div key={i} className="space-y-1">
                <label className="text-12 font-bold text-slate-500 uppercase tracking-widest">{field.label}</label>
                <p className="text-18 text-on-surface">{field.value}</p>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="md:col-span-4 p-8 flex flex-col items-center text-center">
          <h3 className="text-24 font-bold mb-6 w-full text-left">Registration</h3>
          <div className="flex-grow flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-pink-100 flex items-center justify-center mb-4">
              <Shield className="text-pink-500 w-10 h-10" />
            </div>
            <p className="text-24 font-bold text-pink-600 mb-2">Verified Active</p>
            <p className="text-slate-500 px-4">Your voter registration is current and confirmed for the 2024 cycle.</p>
          </div>
          <button className="mt-6 w-full py-3 rounded-lg border border-pink-200 text-pink-600 font-semibold hover:bg-pink-50">Download Certificate</button>
        </GlassPanel>

        <GlassPanel className="md:col-span-6 p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-24 font-bold">Voting History</h3>
            <button className="text-primary font-semibold text-sm">View All</button>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/30 rounded-lg border border-white/20">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-secondary">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">2023 General Election</p>
                  <p className="text-xs text-slate-500">November 7, 2023</p>
                </div>
              </div>
              <CheckCircle className="text-pink-500 w-6 h-6 fill-current" />
            </div>
            <div className="flex items-center justify-between p-4 bg-white/30 rounded-lg border border-white/20">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-secondary">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">2022 Midterm Election</p>
                  <p className="text-xs text-slate-500">November 8, 2022</p>
                </div>
              </div>
              <CheckCircle className="text-pink-500 w-6 h-6 fill-current" />
            </div>
          </div>
        </GlassPanel>

        <GlassPanel className="md:col-span-6 p-8">
          <h3 className="text-24 font-bold mb-6">Notifications</h3>
          <div className="space-y-6">
            {[
              { title: 'Election Alerts', desc: 'Critical deadlines and reminders', active: true },
              { title: 'Local Townhalls', desc: 'Community meeting invitations', active: true },
              { title: 'Policy Updates', desc: 'New legislation in your district', active: false },
            ].map((notif, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{notif.title}</p>
                  <p className="text-sm text-slate-500">{notif.desc}</p>
                </div>
                <div className={cn(
                  "w-12 h-6 rounded-full relative flex items-center px-1 transition-colors",
                  notif.active ? "bg-pink-500" : "bg-slate-200"
                )}>
                  <div className={cn("w-4 h-4 bg-white rounded-full shadow-sm transition-all", notif.active ? "ml-auto" : "ml-0")}></div>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </main>

    <nav className="fixed bottom-0 w-full z-50 rounded-t-[32px] bg-white/70 backdrop-blur-[25px] border-t border-white/40 h-20 flex justify-around items-center px-6 pb-2">
      <Link to="/dashboard" className="flex flex-col items-center justify-center text-slate-400">
        <LayoutDashboard className="w-6 h-6" />
        <span className="text-[12px] font-medium">Dashboard</span>
      </Link>
      <Link to="/guide" className="flex flex-col items-center justify-center text-slate-400">
        <Sparkles className="w-6 h-6" />
        <span className="text-[12px] font-medium">Guide</span>
      </Link>
      <Link to="/map" className="flex flex-col items-center justify-center text-slate-400">
        <MapIcon className="w-6 h-6" />
        <span className="text-[12px] font-medium">Map</span>
      </Link>
      <Link to="/profile" className="flex flex-col items-center justify-center bg-pink-100/50 text-pink-600 rounded-full px-4 py-1 transition-all">
        <User className="w-6 h-6 fill-current" />
        <span className="text-[12px] font-medium">Profile</span>
      </Link>
    </nav>
  </div>
);

const RoadmapView = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow pt-24 pb-32 px-6 max-w-4xl mx-auto w-full">
      <header className="mb-12">
        <h1 className="text-48 font-bold text-on-surface mb-2">Election Roadmap</h1>
        <p className="text-18 text-secondary opacity-80">Stay informed about the key milestones for the 2024 चुनाव Yatra Assembly.</p>
      </header>

      <div className="relative space-y-8">
        <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/40 via-secondary/40 to-surface-container-highest/40 z-0"></div>
        
        {[
          { title: 'Voter Registration', stage: 'Registration', date: 'May 12 - June 15', desc: 'Complete your details to be eligible for the upcoming local representative selection.', status: 'Complete', icon: CheckCircle, active: false, done: true },
          { title: 'Identity Verification', stage: 'Verification', date: 'June 16 - July 10', desc: 'Our चुनाव Yatra agents are currently validating registered entries to ensure a fair and transparent process.', progress: 65, status: '65% Progress • Est. completion in 4 days', icon: Fingerprint, active: true, done: false },
          { title: 'Candidate Outreach', stage: 'Campaign', date: 'July 15 - Aug 20', desc: 'Review candidate platforms and attend virtual town halls to understand the proposed civic improvements.', icon: User, active: false, done: false },
          { title: 'चुनाव Yatra Decision Day', stage: 'Voting Day', date: 'Aug 24', desc: 'Digital and physical polling stations will be open for 24 hours. Don\'t forget your digital ID.', icon: Scale, active: false, done: false }
        ].map((item, i) => (
          <div key={i} className={cn("relative z-10 flex items-start gap-8 group transition-all", !item.active && !item.done && "opacity-60 grayscale-[0.5] hover:opacity-100 hover:grayscale-0")}>
            <div className={cn(
              "mt-1 w-16 h-16 flex items-center justify-center rounded-full glass-panel shadow-sm border-white/60",
              item.done ? "bg-primary-container/80 text-primary" : item.active ? "border-pink-300 bg-white/90 text-pink-600 shadow-[0_0_20px_rgba(186,154,255,0.3)]" : "text-slate-400"
            )}>
              <item.icon className={cn("w-8 h-8", item.active && "animate-pulse")} />
            </div>
            <GlassPanel className={cn("p-8 flex-1 transition-all hover:translate-x-2", item.active && "border-pink-200 shadow-lg")}>
              <div className="flex justify-between items-start mb-2">
                <span className={cn("text-12 font-bold px-3 py-1 rounded-full uppercase", item.done ? "bg-primary/10 text-primary" : item.active ? "bg-pink-100 text-pink-600" : "bg-slate-100 text-slate-500")}>
                  {item.stage}
                </span>
                <span className="text-slate-400 text-sm font-medium">{item.date}</span>
              </div>
              <h3 className="text-24 font-bold mb-2">{item.title}</h3>
              <p className="text-16 text-slate-600 mb-4">{item.desc}</p>
              
              {item.done && (
                <div className="flex items-center gap-2 text-primary font-semibold">
                  <BadgeCheck className="w-5 h-5" />
                  <span>Complete</span>
                </div>
              )}
              
              {item.active && (
                <>
                  <div className="w-full bg-surface-container-low h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-pink-400 to-primary h-full w-[65%]"></div>
                  </div>
                  <p className="text-sm mt-2 text-pink-600 font-medium">{item.status}</p>
                </>
              )}
            </GlassPanel>
          </div>
        ))}
      </div>
    </main>

    <nav className="fixed bottom-0 w-full z-50 rounded-t-[32px] bg-white/70 backdrop-blur-[25px] border-t border-white/40 h-20 flex justify-around items-center px-6 pb-2">
      <Link to="/dashboard" className="flex flex-col items-center justify-center text-slate-400">
        <LayoutDashboard className="w-6 h-6" />
        <span className="text-[12px] font-medium">Dashboard</span>
      </Link>
      <Link to="/roadmap" className="flex flex-col items-center justify-center bg-pink-100/50 text-pink-600 rounded-full px-4 py-1 transition-all">
        <Sparkles className="w-6 h-6 fill-current" />
        <span className="text-[12px] font-medium">Guide</span>
      </Link>
      <Link to="/map" className="flex flex-col items-center justify-center text-slate-400">
        <MapIcon className="w-6 h-6" />
        <span className="text-[12px] font-medium">Map</span>
      </Link>
      <Link to="/profile" className="flex flex-col items-center justify-center text-slate-400">
        <User className="w-6 h-6" />
        <span className="text-[12px] font-medium">Profile</span>
      </Link>
    </nav>
  </div>
);

const ManifestosView = () => (
  <div className="flex flex-col min-h-screen">
    <header className="fixed top-0 w-full z-50 border-b border-white/40 bg-white/70 backdrop-blur-[25px] shadow-sm">
      <div className="flex justify-between items-center h-16 px-8 max-w-full">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-pink-500" />
          <span className="text-xl font-bold text-slate-900 tracking-tight">Manifestos</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full border border-white/40 overflow-hidden shadow-sm">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDolB-yGSapmKEmtOv8_Y8rz6tTMKLAeUW7PBe2mpXQFxldMXAuBQCUmw7Suekcws-uEahMpGnlacSjsYOaWD_UIQj8TeYTNLfkyR7e1YCdq7Gzze1dEfkr_LRSezgzIBOI6gOLAx_zsVFAVx6Fxbf2djM2uRS3kdn05RMJEyCX4qYMB-hhMo9yN8AZ7N8S_tOcWi9rLPuFBWxPS5dgyQT_REyMXkp6OAcaZVLS8flxmJMFqtMxK6bJxCyrTZh7hhqab37la_eqM5Q" alt="Profile" />
          </div>
        </div>
      </div>
    </header>

    <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
      <section className="mb-12">
        <h1 className="text-48 font-bold text-on-surface mb-4">The Manifesto Explorer</h1>
        <p className="text-18 text-on-surface-variant max-w-2xl">Dive deep into the promises and focus areas of every political party. Compare visions and make an informed choice for चुनाव Yatra.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <div className="flex-1 min-w-[300px]">
            <div className="glass-input flex items-center px-4 py-3 rounded-lg focus-within:ring-2 ring-pink-300 transition-all">
              <Search className="text-slate-400 mr-3 w-5 h-5" />
              <input className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-slate-400" placeholder="Search parties or policies..." type="text"/>
            </div>
          </div>
          <button className="glass-panel px-6 py-3 rounded-lg text-12 font-bold flex items-center gap-2 hover:bg-white/40 uppercase tracking-widest">
            <MoreVertical className="w-4 h-4 rotate-90" />
            FILTER BY TOPIC
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: 'Forward Green', tag: 'ENVIRONMENTALIST', icon: Leaf, color: 'bg-emerald-400', tagColor: 'text-emerald-600 bg-emerald-100/50', promises: ['100% renewable energy by 2035', 'Universal basic income pilot'], areas: ['CLIMATE ACTION', 'SOCIAL JUSTICE', 'PUBLIC TRANSIT'], btnColor: 'from-emerald-500 to-teal-500' },
          { name: 'Urban Unity', tag: 'CENTRIST', icon: Building2, color: 'bg-blue-400', tagColor: 'text-blue-600 bg-blue-100/50', promises: ['High-speed rail expansion', 'Digital identity integration'], areas: ['INFRASTRUCTURE', 'DIGITAL ECONOMY', 'URBAN PLANNING'], btnColor: 'from-blue-500 to-indigo-500' },
          { name: 'Liberty Core', tag: 'LIBERTARIAN', icon: Landmark, color: 'bg-amber-400', tagColor: 'text-amber-600 bg-amber-100/50', promises: ['15% flat corporate tax rate', 'Deregulation of tech sector'], areas: ['FREE MARKET', 'DATA PRIVACY', 'INNOVATION'], btnColor: 'from-amber-500 to-orange-500' }
        ].map((party, i) => (
          <GlassPanel key={i} className="p-8 flex flex-col relative group hover:scale-[1.02] transition-transform duration-300">
            <div className={cn("absolute top-0 left-0 w-1 h-full", party.color)}></div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className={cn("text-12 font-bold px-3 py-1 rounded-full uppercase", party.tagColor)}>{party.tag}</span>
                <h3 className="text-32 font-bold mt-3">{party.name}</h3>
              </div>
              <div className="w-12 h-12 bg-white/50 rounded-full flex items-center justify-center">
                <party.icon className={cn("w-6 h-6", party.tagColor.split(' ')[0])} />
              </div>
            </div>
            <div className="space-y-6 flex-grow">
              <div>
                <h4 className="text-12 font-bold text-on-surface-variant mb-2 uppercase">KEY PROMISES</h4>
                <ul className="space-y-2">
                  {party.promises.map((p, j) => (
                    <li key={j} className="flex items-start gap-2 text-16">
                      <CheckCircle className="text-emerald-500 w-4 h-4 mt-1 fill-current" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-12 font-bold text-on-surface-variant mb-3 uppercase">FOCUS AREAS</h4>
                <div className="flex flex-wrap gap-2">
                  {party.areas.map((a, j) => (
                    <span key={j} className="px-3 py-1 rounded-full bg-white/40 text-slate-600 text-10 font-bold uppercase tracking-tighter">{a}</span>
                  ))}
                </div>
              </div>
            </div>
            <button className={cn("mt-8 w-full py-4 bg-gradient-to-r text-white text-12 font-bold rounded-lg shadow-lg hover:opacity-90 uppercase tracking-widest transition-opacity", party.btnColor)}>
              READ FULL MANIFESTO
            </button>
          </GlassPanel>
        ))}

        {/* Social Pulse Full Span Card */}
        <GlassPanel className="md:col-span-2 p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
          <div className="absolute top-0 left-0 w-1 h-full bg-pink-400"></div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-12 font-bold text-pink-600 bg-pink-100/50 px-3 py-1 rounded-full uppercase">PROGRESSIVE</span>
                <h3 className="text-32 font-bold mt-3">Social Pulse</h3>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-12 font-bold text-on-surface-variant mb-2 uppercase">KEY PROMISES</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-16"><CheckCircle className="text-pink-500 w-4 h-4 mt-1 fill-current" /> Free universal childcare</li>
                    <li className="flex items-start gap-2 text-16"><CheckCircle className="text-pink-500 w-4 h-4 mt-1 fill-current" /> Mental health funding boost</li>
                  </ul>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-16"><CheckCircle className="text-pink-500 w-4 h-4 mt-1 fill-current" /> Rent control initiatives</li>
                    <li className="flex items-start gap-2 text-16"><CheckCircle className="text-pink-500 w-4 h-4 mt-1 fill-current" /> Minimum wage increase</li>
                  </ul>
                </div>
              </div>
              <div>
                <h4 className="text-12 font-bold text-on-surface-variant mb-3 uppercase">FOCUS AREAS</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/40 text-slate-600 text-10 font-bold uppercase tracking-tighter">HEALTHCARE</span>
                  <span className="px-3 py-1 rounded-full bg-white/40 text-slate-600 text-10 font-bold uppercase tracking-tighter">EDUCATION</span>
                  <span className="px-3 py-1 rounded-full bg-white/40 text-slate-600 text-10 font-bold uppercase tracking-tighter">HOUSING</span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-64 flex flex-col justify-end">
            <div className="mb-6 rounded-lg overflow-hidden border border-white/20 aspect-video md:aspect-square">
              <img alt="Team" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6nvo7VCCMEwu12nigA3qzFXXQwfyw1ztD8rO3y_9Bdx3BXCYxqaM7yzEOk0iqluokTkEDB3hXzk7rxky1qcVvbc0g2HDEz0tHweH-U1SpGjPiYb9uOmONaCdamrVblGYVBXVIr2dRZw4qyXS5QbtQiDXYXI5hnL5mz8BpkALoCk2hGxKznO2fi4ewLKie3hsXEFDXHdnAYHEd37dBty5CuJciwFLNPtGUoE5o9wsVPoBuBbjAdm2NjGqaEdFWEe2v1SRmvCZP-60" />
            </div>
            <button className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-12 font-bold rounded-lg shadow-lg hover:opacity-90 uppercase tracking-widest transition-opacity">
              READ FULL MANIFESTO
            </button>
          </div>
        </GlassPanel>

        <GlassPanel className="p-8 flex flex-col relative group hover:scale-[1.02] transition-transform duration-300">
          <div className="absolute top-0 left-0 w-1 h-full bg-slate-400"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-12 font-bold text-slate-600 bg-slate-100/50 px-3 py-1 rounded-full uppercase">CONSERVATIVE</span>
              <h3 className="text-32 font-bold mt-3">Heritage Guard</h3>
            </div>
            <div className="w-12 h-12 bg-white/50 rounded-full flex items-center justify-center">
              <Scale className="w-6 h-6 text-slate-600" />
            </div>
          </div>
          <div className="space-y-6 flex-grow">
            <div>
              <h4 className="text-12 font-bold text-on-surface-variant mb-2 uppercase">KEY PROMISES</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-16"><CheckCircle className="text-slate-500 w-4 h-4 mt-1 fill-current" /> National identity security</li>
                <li className="flex items-start gap-2 text-16"><CheckCircle className="text-slate-500 w-4 h-4 mt-1 fill-current" /> Preservation of cultural sites</li>
              </ul>
            </div>
            <div>
              <h4 className="text-12 font-bold text-on-surface-variant mb-3 uppercase">FOCUS AREAS</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white/40 text-slate-600 text-10 font-bold uppercase tracking-tighter">TRADITION</span>
                <span className="px-3 py-1 rounded-full bg-white/40 text-slate-600 text-10 font-bold uppercase tracking-tighter">DEFENSE</span>
              </div>
            </div>
          </div>
          <button className="mt-8 w-full py-4 bg-gradient-to-r from-slate-600 to-slate-800 text-white text-12 font-bold rounded-lg shadow-lg hover:opacity-90 uppercase tracking-widest transition-opacity">
            READ FULL MANIFESTO
          </button>
        </GlassPanel>
      </div>
    </main>
  </div>
);

const VerificationView = () => (
  <div className="flex flex-col items-center justify-center min-h-screen px-6">
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full max-w-xl"
    >
      <GlassPanel className="p-12 text-center shadow-xl">
        <div className="mb-10 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg">
            <Landmark className="text-white w-8 h-8" />
          </div>
        </div>
        <div className="space-y-4 mb-12">
          <h1 className="text-48 font-bold text-on-surface tracking-tight">चुनाव Yatra</h1>
          <p className="text-18 text-on-surface-variant max-w-sm mx-auto">Are you 18 years or older?</p>
        </div>
        <div className="flex flex-col gap-6">
          <Link to="/dashboard" className="w-full">
            <button className="w-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg p-6 text-white transition-all hover:scale-[1.02] active:scale-95 shadow-lg flex items-center justify-center gap-3">
              <CheckCircle className="w-6 h-6 fill-current" />
              <span className="text-24 font-bold">Yes</span>
            </button>
          </Link>
          <Link to="/" className="w-full">
            <button className="glass-panel w-full rounded-lg p-6 text-on-surface transition-all hover:bg-white/40 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3">
              <XCircle className="w-6 h-6 text-on-surface-variant" />
              <span className="text-24 font-bold">No</span>
            </button>
          </Link>
        </div>
        <div className="mt-12">
          <p className="text-12 font-bold text-outline uppercase tracking-widest opacity-60">Verification required for civic participation</p>
        </div>
      </GlassPanel>
      <div className="mt-8 text-center">
        <Link to="#" className="text-sm text-on-surface-variant hover:text-primary transition-colors">Privacy Policy & Terms of Service</Link>
      </div>
    </motion.div>
  </div>
);

const VoiceAssistantView = () => (
  <div className="flex flex-col min-h-screen">
    <header className="fixed top-0 w-full z-50 glass-panel shadow-sm">
      <div className="flex justify-between items-center h-16 px-8">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-pink-500" />
          <span className="text-xl font-bold text-slate-900">चुनाव Yatra Assistant</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 rounded-full bg-white/40 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700">OpenAI Powered</span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-white/60 overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd0GmVhQ2_ZXjcMn_G5oHnkNZXrXCW_GKEO3ngAsc7AeUu8ffz_AAezbh3PFDLqNDiRXCiPUCjmaumjEROFwLt4i_EJQVHM3-kYEG37QC_T0iSHHTDwBHCxlSEQlTYFoK3CeomxjBKK0QRK0F6Pmbp6-8SSR8RMRudSHJjkxfns3F0ryzcotlCMXDUdi4EGvUfnc6RME1Ap7JSnWhFeE6Ymztq5-DepsLvpVtXhyVOafUgHrRX_1uLVaYNa0OsxUrZZEv_li81Q7s" alt="User" />
          </div>
        </div>
      </div>
    </header>

    <main className="flex-grow pt-24 pb-48 px-6 flex flex-col items-center justify-center max-w-4xl mx-auto w-full relative">
      <div className="flex flex-col items-center gap-8 mb-12">
        <div className="relative w-[280px] h-[280px] flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-white/30 rounded-full animate-[spin_4s_linear_infinite] scale-150 opacity-20"></div>
          <div className="absolute inset-0 border-2 border-white/30 rounded-full animate-[spin_8s_linear_infinite_reverse] scale-125 opacity-40"></div>
          
          <motion.div 
            animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0.4, 0.8] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-32 h-32 bg-gradient-to-br from-tertiary to-primary rounded-full blur-[10px] shadow-[0_0_60px_rgba(123,65,180,0.4)]"
          />
          <motion.div 
            animate={{ scale: [1, 0.85, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-24 h-24 bg-white/80 rounded-full blur-[2px] z-10"
          />
        </div>

        <div className="text-center">
          <div className="flex items-center gap-2 justify-center mb-4 opacity-60">
            <Volume2 className="w-4 h-4 text-slate-600" />
            <span className="text-12 font-bold tracking-widest uppercase">Listening...</span>
          </div>
          <h1 className="text-32 font-bold text-slate-900 leading-tight">"Are you a first-time voter?"</h1>
          <p className="text-body-md text-slate-500 mt-2">I'm ready when you are.</p>
        </div>
      </div>

      <div className="flex gap-4 w-full justify-center">
        <button className="glass-chip px-8 py-4 rounded-full flex items-center gap-3 hover:bg-white/50 group shadow-sm">
          <Fingerprint className="text-tertiary w-5 h-5" />
          <span className="font-semibold text-slate-900">Yes, first time</span>
        </button>
        <button className="glass-chip px-8 py-4 rounded-full flex items-center gap-3 hover:bg-white/50 group shadow-sm">
          <CheckCircle className="text-primary w-5 h-5" />
          <span className="font-semibold text-slate-900">No, I've voted</span>
        </button>
      </div>

      <div className="mt-12 glass-panel py-3 px-6 rounded-full flex items-center gap-3 opacity-80 border-white/10">
        <Lock className="text-slate-400 w-4 h-4" />
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Private & Secure Session</p>
      </div>
    </main>

    <div className="fixed bottom-0 left-0 w-full p-8 z-50">
      <div className="max-w-md mx-auto flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-4 w-full">
          <button className="w-24 h-24 rounded-full bg-gradient-to-br from-tertiary to-primary text-white flex items-center justify-center shadow-2xl active:scale-95 transition-all hover:scale-105 border-4 border-white/30">
            <Mic className="w-10 h-10" />
          </button>
          <span className="text-12 font-bold text-slate-600 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full uppercase">Tap to Talk</span>
        </div>
      </div>
    </div>
  </div>
);

// --- App Root ---

export default function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<PageTransition><LoginView /></PageTransition>} />
          <Route path="/dashboard" element={<PageTransition><DashboardView /></PageTransition>} />
          <Route path="/assistant" element={<PageTransition><AssistantView /></PageTransition>} />
          <Route path="/voice" element={<PageTransition><VoiceAssistantView /></PageTransition>} />
          <Route path="/guide" element={<PageTransition><GuideView /></PageTransition>} />
          <Route path="/map" element={<PageTransition><MapView /></PageTransition>} />
          <Route path="/profile" element={<PageTransition><ProfileView /></PageTransition>} />
          <Route path="/roadmap" element={<PageTransition><RoadmapView /></PageTransition>} />
          <Route path="/manifestos" element={<PageTransition><ManifestosView /></PageTransition>} />
          <Route path="/verification" element={<PageTransition><VerificationView /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}



