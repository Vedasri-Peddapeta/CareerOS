import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Bot,
  Briefcase,
  Compass,
  FolderGit2,
  Home,
  LayoutList,
  LogOut,
  Menu,
  Sparkles,
  Trophy,
  UserCheck,
  UserCog,
  X,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { DEMO_PERSONAS } from '../data/demoStudent';
import { FloatingAgentDrawer } from './FloatingAgentDrawer';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/discover', label: 'Discover', icon: Compass },
  { to: '/roadmap', label: 'My Roadmap', icon: LayoutList },
  { to: '/learn', label: 'Learn & Upskill', icon: BookOpen },
  { to: '/projects', label: 'Build & Showcase', icon: FolderGit2 },
  { to: '/opportunities', label: 'Opportunities', icon: Trophy },
  { to: '/jobs', label: 'Internships & Jobs', icon: Briefcase },
  { to: '/identity', label: 'Professional Identity', icon: UserCheck },
  { to: '/agent', label: 'AI Career Agent', icon: Bot },
  { to: '/profile', label: 'Profile & Settings', icon: UserCog },
];

const MOBILE_BOTTOM_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/discover', label: 'Discover', icon: Compass },
  { to: '/roadmap', label: 'Roadmap', icon: LayoutList },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/agent', label: 'Agent', icon: Bot },
];

export const Layout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { state, careerDNA, toastMessage, clearToast, signOut, switchDemoPersona } = useCareer();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033] overflow-x-hidden">
      {/* Desktop Persistent Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200/80 bg-white lg:flex">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6657D9] to-[#8B7CF6] text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-extrabold tracking-tight text-[#172033]">
              CareerOS
            </span>
            <p className="text-[11px] font-medium text-[#64748B]">
              Confusion to Clarity
            </p>
          </div>
        </div>

        <div className="px-4 pt-3">
          <div className="rounded-xl border border-[#8B7CF6]/25 bg-gradient-to-r from-[#F3F1FD] to-[#EEF4FF] p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#172033]">Career DNA</span>
              <span className="font-bold text-[#6657D9]">{careerDNA.overallScore}/100</span>
            </div>
            <p className="mt-1 truncate text-[11px] text-[#64748B]">
              Goal: {state.careerGoal.title}
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <span
                className={`inline-block h-2 w-2 rounded-full ${
                  state.mode === 'demo' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
              />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                {state.mode === 'demo' ? 'Demo Mode Active' : 'Supabase Connected'}
              </span>
            </div>
            {state.mode === 'demo' && (
              <div className="mt-2.5 border-t border-[#8B7CF6]/20 pt-2">
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                  Switch Demo Journey
                </label>
                <select
                  value={state.activeDemoPersonaId || 'ananya'}
                  onChange={(e) => switchDemoPersona(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-[#172033]"
                >
                  {DEMO_PERSONAS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label} ({p.stageTag})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#F3F1FD] text-[#6657D9] font-semibold shadow-sm'
                      : 'text-[#64748B] hover:bg-slate-50 hover:text-[#172033]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-3">
          <div className="flex items-center justify-between gap-2 rounded-xl px-2 py-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#172033]">
                {state.profile.fullName}
              </p>
              <p className="truncate text-[11px] text-[#64748B]">
                {state.profile.academicStream} • {state.profile.currentYear}
              </p>
            </div>
            <button
              type="button"
              onClick={signOut}
              title="Sign out"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#6657D9] to-[#8B7CF6] text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <span className="text-sm font-extrabold text-[#172033]">CareerOS</span>
            <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
              {state.mode === 'demo' ? 'Demo' : 'Live'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          className="rounded-xl border border-slate-200 p-2 text-[#172033] hover:bg-slate-50"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/35"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
              <span className="text-base font-extrabold text-[#172033]">CareerOS Menu</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-3">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'bg-[#F3F1FD] text-[#6657D9] font-semibold'
                          : 'text-[#64748B] hover:bg-slate-50 hover:text-[#172033]'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
            <div className="border-t border-slate-100 p-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  signOut();
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="lg:pl-64 pb-24 lg:pb-10">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 px-2 py-1.5 backdrop-blur lg:hidden">
        {MOBILE_BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.to);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] font-medium ${
                active ? 'text-[#6657D9]' : 'text-[#64748B]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Floating AI Career Agent Shortcut */}
      {location.pathname !== '/agent' && <FloatingAgentDrawer />}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 lg:bottom-6">
          <div className="flex items-center gap-3 rounded-2xl border border-[#8B7CF6]/30 bg-[#172033] px-4 py-2.5 text-xs font-medium text-white shadow-xl">
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={clearToast}
              className="text-slate-300 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
