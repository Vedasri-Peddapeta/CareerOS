import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Info,
  MessageSquareText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { computeInternshipMatch } from '../lib/careerEngine';
import { ApplicationStatus, InternshipListing } from '../types/career';

const STATUS_OPTIONS: Array<{ value: ApplicationStatus; label: string }> = [
  { value: 'saved', label: 'Saved' },
  { value: 'preparing', label: 'Preparing' },
  { value: 'applied', label: 'Applied (Self-Tracked)' },
  { value: 'interviewing', label: 'Interviewing' },
  { value: 'offer', label: 'Offer' },
  { value: 'archived', label: 'Archived' },
];

export const InternshipsPage: React.FC = () => {
  const { state, updateInternshipApplication, addSkill } = useCareer();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [prepJob, setPrepJob] = useState<InternshipListing | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const matchedJobs = useMemo(() => {
    return state.internships
      .filter((job) => {
        const matchSearch =
          !search.trim() ||
          job.roleTitle.toLowerCase().includes(search.toLowerCase()) ||
          job.company.toLowerCase().includes(search.toLowerCase()) ||
          job.requiredSkills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
        const matchStatus =
          statusFilter === 'all' || job.applicationStatus === statusFilter;
        return matchSearch && matchStatus;
      })
      .map((job) => ({ job, match: computeInternshipMatch(job, state) }))
      .sort((a, b) => b.match.score - a.match.score);
  }, [state, search, statusFilter]);

  const counts = useMemo(() => {
    return {
      preparing: state.internships.filter((j) => j.applicationStatus === 'preparing').length,
      applied: state.internships.filter((j) => j.applicationStatus === 'applied').length,
      interviewing: state.internships.filter((j) => j.applicationStatus === 'interviewing').length,
    };
  }, [state.internships]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              Internships & Jobs
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Skill-matched roles, application tracker, and interview prep — CareerOS never submits applications without you.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          <Info className="h-4 w-4 shrink-0" />
          <span>Demonstration listings • Track your own real applications here too.</span>
        </div>
      </div>

      {/* Tracker Summary Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card-surface p-4">
          <p className="text-xs font-medium text-[#64748B]">Preparing</p>
          <p className="mt-1 text-2xl font-extrabold text-[#6657D9]">{counts.preparing}</p>
        </div>
        <div className="card-surface p-4">
          <p className="text-xs font-medium text-[#64748B]">Applied (Tracked)</p>
          <p className="mt-1 text-2xl font-extrabold text-[#172033]">{counts.applied}</p>
        </div>
        <div className="card-surface p-4">
          <p className="text-xs font-medium text-[#64748B]">Interviewing</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-600">{counts.interviewing}</p>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="card-surface p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search role, company, or required skill..."
            className="input-field pl-10 py-2 text-xs"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | ApplicationStatus)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#172033]"
        >
          <option value="all">All Tracker Statuses</option>
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Listings */}
      <div className="space-y-4">
        {matchedJobs.map(({ job, match }) => (
          <div key={job.id} className="card-surface p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge-lavender">{job.listingType}</span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    {match.score}% Skill Match
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
                    Sample Listing
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-[#172033]">{job.roleTitle}</h2>
                <p className="text-xs font-medium text-[#64748B]">
                  {job.company} • {job.location} • {job.stipendOrComp}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={job.applicationStatus}
                  onChange={(e) =>
                    updateInternshipApplication(job.id, e.target.value as ApplicationStatus)
                  }
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#172033]"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    setPrepJob(job);
                    setNoteDraft(job.notes || '');
                  }}
                  className="btn-primary px-3 py-2 text-xs"
                >
                  <MessageSquareText className="h-3.5 w-3.5" />
                  Interview Prep & Notes
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#64748B]">{job.description}</p>

            <div className="mt-3 rounded-xl bg-[#F8FAFC] p-3 text-xs text-[#172033]">
              <span className="font-semibold text-[#6657D9]">Match Explanation: </span>
              {match.explanation}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {job.requiredSkills.map((sk) => {
                  const matched = match.matchedSkills.includes(sk);
                  return (
                    <span
                      key={sk}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium ${
                        matched
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {matched && <CheckCircle2 className="h-3 w-3" />}
                      {sk}
                    </span>
                  );
                })}
              </div>

              {match.missingSkills.length > 0 && (
                <button
                  type="button"
                  onClick={() => addSkill(match.missingSkills[0], 'in_progress', 'Job Gap')}
                  className="text-xs font-semibold text-[#6657D9] hover:underline"
                >
                  + Track missing skill ({match.missingSkills[0]})
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Interview Prep & Resume Tailoring Modal */}
      {prepJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="badge-lavender">Interview Prep & Tailoring</span>
                <h2 className="mt-1.5 text-lg font-extrabold text-[#172033]">
                  {prepJob.roleTitle} — {prepJob.company}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPrepJob(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Likely Interview Questions
              </h3>
              {prepJob.interviewQuestions.map((q, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-xs text-[#172033]"
                >
                  <span className="font-bold text-[#6657D9]">Q{idx + 1}. </span>
                  {q}
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-[#8B7CF6]/30 bg-[#F5F3FF]/70 p-3.5 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#6657D9]">
                <Sparkles className="h-4 w-4" />
                Resume Tailoring Tip
              </div>
              <p className="mt-1 text-[#172033]">
                Highlight your experience with{' '}
                <strong>{prepJob.requiredSkills.slice(0, 3).join(', ')}</strong> in your top two
                project bullets and include quantified outcomes from your completed CareerOS work.
              </p>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#172033]">
                Application Notes & Prep Checklist
              </label>
              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Track recruiter outreach, resume tweaks, or follow-up dates..."
                className="input-field text-xs"
              />
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPrepJob(null)}
                className="btn-secondary text-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  updateInternshipApplication(prepJob.id, prepJob.applicationStatus, noteDraft);
                  setPrepJob(null);
                }}
                className="btn-primary text-xs"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
