import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Circle,
  Copy,
  Loader2,
  Plus,
  Printer,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { generateResumeImprovement } from '../lib/aiService';

export const IdentityPage: React.FC = () => {
  const {
    state,
    updateIdentity,
    addAchievement,
    addExperience,
    toggleLinkedInItem,
  } = useCareer();

  const [headline, setHeadline] = useState(state.identity.headline);
  const [summaryBio, setSummaryBio] = useState(state.identity.summaryBio);
  const [elevatorPitch, setElevatorPitch] = useState(state.identity.elevatorPitch);
  const [aiBusy, setAiBusy] = useState(false);
  const [copiedPitch, setCopiedPitch] = useState(false);

  // Achievement form
  const [achTitle, setAchTitle] = useState('');
  const [achIssuer, setAchIssuer] = useState('');
  const [achDesc, setAchDesc] = useState('');

  // Experience form
  const [expRole, setExpRole] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expDuration, setExpDuration] = useState('');
  const [expBullet, setExpBullet] = useState('');

  const completedProjects = state.projects.filter((p) => p.status === 'completed');

  const handleSaveText = (e: React.FormEvent) => {
    e.preventDefault();
    updateIdentity({ headline, summaryBio, elevatorPitch });
  };

  const handleAiOptimize = async () => {
    setAiBusy(true);
    try {
      const res = await generateResumeImprovement(state);
      setHeadline(res.data.headline);
      setSummaryBio(res.data.summaryBio);
      setElevatorPitch(res.data.elevatorPitch);
      updateIdentity({
        headline: res.data.headline,
        summaryBio: res.data.summaryBio,
        elevatorPitch: res.data.elevatorPitch,
        resumeSuggestions: res.data.resumeSuggestions,
      });
    } finally {
      setAiBusy(false);
    }
  };

  const handleCopyPitch = async () => {
    try {
      await navigator.clipboard.writeText(elevatorPitch);
      setCopiedPitch(true);
      setTimeout(() => setCopiedPitch(false), 2000);
    } catch {
      // Ignore clipboard error in restricted browser contexts
    }
  };

  const handleAddAch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achTitle.trim()) return;
    addAchievement({
      title: achTitle.trim(),
      issuer: achIssuer.trim() || state.profile.college,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      description: achDesc.trim() || 'Recorded milestone in CareerOS.',
    });
    setAchTitle('');
    setAchIssuer('');
    setAchDesc('');
  };

  const handleAddExp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expRole.trim() || !expOrg.trim()) return;
    addExperience({
      role: expRole.trim(),
      organization: expOrg.trim(),
      duration: expDuration.trim() || '2026 – Present',
      bullets: expBullet.trim() ? [expBullet.trim()] : ['Contributed to team deliverables.'],
    });
    setExpRole('');
    setExpOrg('');
    setExpDuration('');
    setExpBullet('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <UserCheck className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              Professional Identity
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Resume builder, LinkedIn optimization, personal introduction generator, and synced project portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAiOptimize}
            disabled={aiBusy}
            className="btn-primary text-xs"
          >
            {aiBusy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            AI Tailor for {state.careerGoal.title}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary text-xs"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Editor Column */}
        <div className="space-y-6 lg:col-span-6">
          <form onSubmit={handleSaveText} className="card-surface p-5 space-y-4">
            <h2 className="text-base font-bold text-[#172033]">Headline, Bio & Elevator Pitch</h2>

            <div>
              <label className="mb-1 block text-xs font-semibold">Professional Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="input-field text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold">Resume Summary Bio</label>
              <textarea
                rows={3}
                value={summaryBio}
                onChange={(e) => setSummaryBio(e.target.value)}
                className="input-field text-xs"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold">Personal Introduction / Elevator Pitch</label>
                <button
                  type="button"
                  onClick={handleCopyPitch}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6657D9] hover:underline"
                >
                  <Copy className="h-3 w-3" />
                  {copiedPitch ? 'Copied!' : 'Copy pitch'}
                </button>
              </div>
              <textarea
                rows={3}
                value={elevatorPitch}
                onChange={(e) => setElevatorPitch(e.target.value)}
                className="input-field text-xs"
              />
            </div>

            <button type="submit" className="btn-primary text-xs">
              Save Professional Identity
            </button>
          </form>

          {/* AI Resume Improvement Suggestions */}
          <div className="card-surface p-5">
            <h2 className="text-sm font-bold text-[#172033]">Resume Improvement Suggestions</h2>
            <ul className="mt-3 space-y-2">
              {state.identity.resumeSuggestions.map((sug, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 rounded-xl bg-[#F8FAFC] p-2.5 text-xs text-[#172033]"
                >
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6657D9]" />
                  <span>{sug}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* LinkedIn Checklist */}
          <div className="card-surface p-5">
            <h2 className="text-sm font-bold text-[#172033]">LinkedIn Profile Checklist</h2>
            <div className="mt-3 space-y-2.5">
              {state.identity.linkedinChecklist.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleLinkedInItem(item.id)}
                  className="flex w-full items-start gap-2.5 rounded-xl border border-slate-200/80 p-3 text-left hover:bg-slate-50"
                >
                  {item.completed ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                  )}
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        item.completed ? 'line-through text-slate-400' : 'text-[#172033]'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">{item.tip}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live Resume Preview + Add Experience/Achievements */}
        <div className="space-y-6 lg:col-span-6">
          {/* Live Resume Preview */}
          <div className="card-surface p-6 bg-white">
            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-xl font-extrabold text-[#172033]">
                {state.profile.fullName}
              </h2>
              <p className="mt-0.5 text-xs font-semibold text-[#6657D9]">{headline}</p>
              <p className="mt-1 text-[11px] text-[#64748B]">
                {state.profile.email} • {state.profile.college}
                {state.profile.githubUsername ? ` • github.com/${state.profile.githubUsername}` : ''}
              </p>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div>
                <h3 className="font-bold uppercase tracking-wider text-[11px] text-[#64748B]">
                  Profile Summary
                </h3>
                <p className="mt-1 leading-relaxed text-[#172033]">{summaryBio}</p>
              </div>

              <div>
                <h3 className="font-bold uppercase tracking-wider text-[11px] text-[#64748B]">
                  Education
                </h3>
                <p className="mt-1 font-semibold text-[#172033]">
                  {state.profile.degree} — {state.profile.branch}
                </p>
                <p className="text-[#64748B]">
                  {state.profile.college} • {state.profile.currentYear} ({state.profile.academicStream})
                </p>
              </div>

              <div>
                <h3 className="font-bold uppercase tracking-wider text-[11px] text-[#64748B]">
                  Skills
                </h3>
                <p className="mt-1 text-[#172033]">
                  {state.skills
                    .filter((s) => s.status === 'known' || s.status === 'completed' || s.status === 'in_progress')
                    .map((s) => s.name)
                    .join(' • ')}
                </p>
              </div>

              <div>
                <h3 className="font-bold uppercase tracking-wider text-[11px] text-[#64748B]">
                  Experience & Campus Leadership
                </h3>
                <div className="mt-1.5 space-y-2.5">
                  {state.identity.experiences.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between font-semibold text-[#172033]">
                        <span>
                          {exp.role} • {exp.organization}
                        </span>
                        <span className="text-[#64748B]">{exp.duration}</span>
                      </div>
                      <ul className="mt-1 list-disc pl-4 space-y-0.5 text-slate-600">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold uppercase tracking-wider text-[11px] text-[#64748B]">
                  Portfolio Projects ({completedProjects.length} completed)
                </h3>
                {completedProjects.length === 0 ? (
                  <p className="mt-1 italic text-[#64748B]">
                    Complete a project in Build & Showcase to automatically feature it here.
                  </p>
                ) : (
                  <div className="mt-1.5 space-y-2">
                    {completedProjects.map((p) => (
                      <div key={p.id}>
                        <p className="font-semibold text-[#172033]">{p.title}</p>
                        <p className="text-slate-600">{p.impactStatement}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-bold uppercase tracking-wider text-[11px] text-[#64748B]">
                  Achievements
                </h3>
                <div className="mt-1.5 space-y-1.5">
                  {state.identity.achievements.map((ach) => (
                    <div key={ach.id} className="flex items-start gap-2">
                      <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6657D9]" />
                      <div>
                        <span className="font-semibold text-[#172033]">{ach.title}</span>{' '}
                        <span className="text-[#64748B]">({ach.issuer}, {ach.date})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Add Experience & Achievement forms */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <form onSubmit={handleAddExp} className="card-surface p-4 space-y-2.5">
              <h3 className="text-xs font-bold text-[#172033]">Add Experience</h3>
              <input
                type="text"
                value={expRole}
                onChange={(e) => setExpRole(e.target.value)}
                placeholder="Role (e.g., Analytics Intern)"
                className="input-field py-1.5 text-xs"
              />
              <input
                type="text"
                value={expOrg}
                onChange={(e) => setExpOrg(e.target.value)}
                placeholder="Organization"
                className="input-field py-1.5 text-xs"
              />
              <input
                type="text"
                value={expDuration}
                onChange={(e) => setExpDuration(e.target.value)}
                placeholder="Duration (e.g., May–Jul 2026)"
                className="input-field py-1.5 text-xs"
              />
              <input
                type="text"
                value={expBullet}
                onChange={(e) => setExpBullet(e.target.value)}
                placeholder="Key quantified impact bullet"
                className="input-field py-1.5 text-xs"
              />
              <button type="submit" className="btn-secondary w-full py-1.5 text-xs">
                <Plus className="h-3.5 w-3.5" />
                Add Experience
              </button>
            </form>

            <form onSubmit={handleAddAch} className="card-surface p-4 space-y-2.5">
              <h3 className="text-xs font-bold text-[#172033]">Add Achievement</h3>
              <input
                type="text"
                value={achTitle}
                onChange={(e) => setAchTitle(e.target.value)}
                placeholder="Achievement title"
                className="input-field py-1.5 text-xs"
              />
              <input
                type="text"
                value={achIssuer}
                onChange={(e) => setAchIssuer(e.target.value)}
                placeholder="Issuer / Event"
                className="input-field py-1.5 text-xs"
              />
              <input
                type="text"
                value={achDesc}
                onChange={(e) => setAchDesc(e.target.value)}
                placeholder="Short impact note"
                className="input-field py-1.5 text-xs"
              />
              <button type="submit" className="btn-secondary w-full py-1.5 text-xs">
                <Plus className="h-3.5 w-3.5" />
                Add Achievement
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
