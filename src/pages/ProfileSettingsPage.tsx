import React, { useState } from 'react';
import { RefreshCw, Save, ShieldCheck, UserCog } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { isSupabaseConfigured } from '../lib/supabase';
import { AcademicStream, EducationStage, ExperienceLevel } from '../types/career';

const STAGES: EducationStage[] = [
  'Class 10',
  'Class 11-12 (Intermediate)',
  'Undergraduate',
  'Postgraduate',
];

const STREAMS: AcademicStream[] = [
  'Undecided / Exploring',
  'Engineering',
  'Management',
  'Commerce',
  'Arts & Humanities',
  'Science',
  'Interdisciplinary',
];

export const ProfileSettingsPage: React.FC = () => {
  const { state, updateProfile, resetDemoData, startOnboardingFlow, signOut } = useCareer();

  const [fullName, setFullName] = useState(state.profile.fullName);
  const [educationStage, setEducationStage] = useState<EducationStage>(
    state.profile.educationStage || 'Undergraduate'
  );
  const [college, setCollege] = useState(state.profile.college);
  const [degree, setDegree] = useState(state.profile.degree);
  const [academicStream, setAcademicStream] = useState<AcademicStream>(state.profile.academicStream);
  const [branch, setBranch] = useState(state.profile.branch);
  const [currentYear, setCurrentYear] = useState(state.profile.currentYear);
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    state.profile.experienceLevel
  );
  const [weeklyHours, setWeeklyHours] = useState(state.profile.weeklyLearningHours);
  const [interestsText, setInterestsText] = useState(state.profile.interests.join(', '));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim() || state.profile.fullName,
      educationStage,
      college: college.trim(),
      degree: degree.trim(),
      academicStream,
      branch: branch.trim(),
      currentYear,
      experienceLevel,
      weeklyLearningHours: weeklyHours,
      interests: interestsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <UserCog className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              Profile & Settings
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Update your academic profile, weekly study capacity, or re-run onboarding anytime.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => startOnboardingFlow({ fullName, email: state.profile.email })}
            className="btn-secondary text-xs"
          >
            Re-run Onboarding Wizard
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            className="btn-secondary text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset Demo Workspace
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSave} className="card-surface p-6 space-y-4 lg:col-span-8">
          <h2 className="text-base font-bold text-[#172033]">Student Profile</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Education Stage</label>
              <select
                value={educationStage}
                onChange={(e) => setEducationStage(e.target.value as EducationStage)}
                className="input-field"
              >
                {STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">College / University</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Degree</label>
              <input
                type="text"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Academic Stream</label>
              <select
                value={academicStream}
                onChange={(e) => setAcademicStream(e.target.value as AcademicStream)}
                className="input-field"
              >
                {STREAMS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Branch / Specialisation</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Current Year</label>
              <input
                type="text"
                value={currentYear}
                onChange={(e) => setCurrentYear(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Experience Level</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                className="input-field"
              >
                <option value="Beginner">Beginner</option>
                <option value="Exploring">Exploring</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">
                Weekly Learning Hours ({weeklyHours}h/wk)
              </label>
              <input
                type="range"
                min={2}
                max={25}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="mt-2 w-full accent-[#6657D9]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Interests (comma separated)</label>
            <input
              type="text"
              value={interestsText}
              onChange={(e) => setInterestsText(e.target.value)}
              className="input-field"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button type="submit" className="btn-primary text-xs">
              <Save className="h-4 w-4" />
              Save Changes & Refresh Recommendations
            </button>
            <button
              type="button"
              onClick={signOut}
              className="text-xs font-semibold text-rose-600 hover:underline"
            >
              Sign out
            </button>
          </div>
        </form>

        <div className="space-y-4 lg:col-span-4">
          <div className="card-surface p-5 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#6657D9]" />
              <h2 className="text-sm font-bold text-[#172033]">Integration Status</h2>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] p-3 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Persistence Mode</span>
                <span className="font-bold text-[#172033]">
                  {isSupabaseConfigured ? 'Supabase PostgreSQL' : 'Local Demo Storage'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">AI Endpoint</span>
                <span className="font-bold text-[#6657D9]">/api/ai (Serverless)</span>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-[#64748B]">
              API keys (like <code className="text-[#172033]">GEMINI_API_KEY</code> and Supabase
              service-role keys) are never exposed in frontend code. Configure them in server
              environment variables when deploying to Vercel.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
