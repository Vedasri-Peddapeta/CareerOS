import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Dna,
  Layers,
  Lock,
  Mail,
  Sparkles,
  User,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { DEMO_PERSONAS } from '../data/demoStudent';
import { isSupabaseConfigured } from '../lib/supabase';

export const WelcomeAuthPage: React.FC = () => {
  const { enterDemoMode, startOnboardingFlow, signInWithEmail, signUpWithEmail, signInWithGoogle, authLoading } =
    useCareer();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    if (mode === 'signup') {
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      const res = await signUpWithEmail(email.trim(), password, fullName.trim());
      if (res.error) setError(res.error);
    } else {
      const res = await signInWithEmail(email.trim(), password);
      if (res.error) setError(res.error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6657D9] to-[#8B7CF6] text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-[#172033]">
                CareerOS
              </span>
              <p className="text-xs text-[#64748B]">From Career Confusion to Career Clarity</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => enterDemoMode('ananya')}
              className="btn-secondary text-xs sm:text-sm"
            >
              Instant Demo Mode
            </button>
            <button
              type="button"
              onClick={() => startOnboardingFlow()}
              className="btn-primary text-xs sm:text-sm"
            >
              Start Onboarding
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Main Split Layout */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Hero */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8B7CF6]/30 bg-[#F3F1FD] px-3.5 py-1 text-xs font-semibold text-[#6657D9]">
              <Sparkles className="h-3.5 w-3.5" />
              From Class 10 Stream Selection to College Internships & First Job
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#172033] sm:text-5xl sm:leading-[1.12]">
              One connected ecosystem for your{' '}
              <span className="bg-gradient-to-r from-[#6657D9] to-[#8B7CF6] bg-clip-text text-transparent">
                entire career journey.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#64748B]">
              Stop juggling disconnected job boards, generic roadmaps, and static resume templates.
              CareerOS connects your academic background, skill gaps, projects, opportunities, and
              AI Career Agent into one living system.
            </p>

            {/* Primary Demo CTA */}
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => enterDemoMode('ananya')}
                  className="btn-primary px-6 py-3 text-sm"
                >
                  Explore Live Demo Workspace
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => startOnboardingFlow()}
                  className="btn-secondary px-6 py-3 text-sm"
                >
                  Build My Career DNA
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-[#64748B]">Jump to student journey:</span>
                {DEMO_PERSONAS.map((persona) => (
                  <button
                    key={persona.id}
                    type="button"
                    onClick={() => enterDemoMode(persona.id)}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#172033] hover:border-[#6657D9] hover:text-[#6657D9]"
                  >
                    {persona.stageTag}: {persona.label.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* 3 Feature Highlights */}
            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              <div className="card-surface p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F1FD] text-[#6657D9]">
                  <Dna className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#172033]">Explainable Career DNA</h3>
                <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                  Transparent 0–100 readiness score across skills, learning, projects, and identity.
                </p>
              </div>

              <div className="card-surface p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#172033]">8 Connected Modules</h3>
                <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                  Finish a course or project and watch your roadmap, gap radar, and resume update.
                </p>
              </div>

              <div className="card-surface p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#172033]">Discipline-Inclusive</h3>
                <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                  Adapts to Commerce, Humanities, Science, Management, and Engineering goals.
                </p>
              </div>
            </div>
          </div>

          {/* Right Auth Card */}
          <div className="lg:col-span-5">
            <div className="card-surface p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#172033]">
                    {mode === 'login' ? 'Sign in to CareerOS' : 'Create Student Account'}
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {isSupabaseConfigured
                      ? 'Supabase Auth connected'
                      : 'Local Demo Adapter active (no API keys needed)'}
                  </p>
                </div>
                <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError(null);
                    }}
                    className={`rounded-lg px-3 py-1 transition-all ${
                      mode === 'login' ? 'bg-white text-[#172033] shadow-sm' : 'text-[#64748B]'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup');
                      setError(null);
                    }}
                    className={`rounded-lg px-3 py-1 transition-all ${
                      mode === 'signup' ? 'bg-white text-[#172033] shadow-sm' : 'text-[#64748B]'
                    }`}
                  >
                    Sign up
                  </button>
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#172033]">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Aarav Nair"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#172033]">
                    College / Personal Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#172033]">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="btn-primary w-full py-2.5"
                >
                  {mode === 'login' ? 'Sign In' : 'Create Account & Start Onboarding'}
                </button>
              </form>

              <div className="my-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-[11px] font-medium text-[#64748B]">OR</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                type="button"
                onClick={signInWithGoogle}
                disabled={authLoading}
                className="btn-secondary w-full py-2.5 text-xs"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
                Continue with Google
              </button>

              <p className="mt-4 text-center text-[11px] text-[#64748B]">
                Judges & reviewers: click{' '}
                <button
                  type="button"
                  onClick={() => enterDemoMode('ananya')}
                  className="font-semibold text-[#6657D9] hover:underline"
                >
                  Instant Demo Mode
                </button>{' '}
                to explore pre-populated student data immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
