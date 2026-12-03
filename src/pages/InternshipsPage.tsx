import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Info,
  Loader2,
  MessageSquareText,
  Mic,
  MicOff,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { evaluateInterviewAnswer } from '../lib/aiService';
import { computeInternshipMatch } from '../lib/careerEngine';
import { ApplicationStatus, InternshipListing, InterviewEvaluation } from '../types/career';

interface SpeechRecognitionResultItem {
  isFinal?: boolean;
  0: { transcript: string };
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: {
    resultIndex?: number;
    results: ArrayLike<SpeechRecognitionResultItem>;
  }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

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
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);
  const [answerDraft, setAnswerDraft] = useState('');
  const [evalBusy, setEvalBusy] = useState(false);
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [evalIsDemo, setEvalIsDemo] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const baseDraftRef = useRef('');

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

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
                    setSelectedQuestionIdx(0);
                    setAnswerDraft('');
                    setEvaluation(null);
                    setVoiceNote(null);
                  }}
                  className="btn-primary px-3 py-2 text-xs"
                >
                  <MessageSquareText className="h-3.5 w-3.5" />
                  AI Interview Coach & Notes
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
                onClick={() => {
                  recognitionRef.current?.stop();
                  setListening(false);
                  setPrepJob(null);
                }}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  1. Pick a Practice Question
                </h3>
                <span className="text-[11px] text-[#6657D9] font-medium">
                  AI Mock Interview Evaluator
                </span>
              </div>
              {prepJob.interviewQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedQuestionIdx(idx);
                    setEvaluation(null);
                  }}
                  className={`w-full rounded-xl border p-3 text-left text-xs transition-all ${
                    selectedQuestionIdx === idx
                      ? 'border-[#6657D9] bg-[#F3F1FD]/60 text-[#172033]'
                      : 'border-slate-200 bg-[#F8FAFC] text-[#172033] hover:border-[#8B7CF6]'
                  }`}
                >
                  <span className="font-bold text-[#6657D9]">Q{idx + 1}. </span>
                  {q}
                </button>
              ))}
            </div>

            {/* Interactive Answer & Voice Input + AI Evaluation */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold text-[#172033]">
                  2. Practice Your Answer (Type or Speak)
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (listening && recognitionRef.current) {
                      recognitionRef.current.stop();
                      setListening(false);
                      return;
                    }

                    const win = window as unknown as {
                      SpeechRecognition?: new () => BrowserSpeechRecognition;
                      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
                    };
                    const SpeechCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
                    if (!SpeechCtor) {
                      setVoiceNote('Voice dictation is not supported in this browser; please type your answer.');
                      return;
                    }
                    setVoiceNote(null);
                    recognitionRef.current?.stop();
                    baseDraftRef.current = answerDraft.trimEnd();

                    const rec = new SpeechCtor();
                    rec.lang = 'en-US';
                    rec.continuous = false;
                    rec.interimResults = false;
                    rec.maxAlternatives = 1;

                    rec.onresult = (event) => {
                      const chunks: string[] = [];
                      for (let i = 0; i < event.results.length; i++) {
                        const res = event.results[i];
                        if (res?.isFinal === false) continue;
                        const text = res?.[0]?.transcript?.trim();
                        if (text && chunks[chunks.length - 1] !== text) {
                          chunks.push(text);
                        }
                      }
                      const spoken = chunks.join(' ').trim();
                      if (!spoken) return;
                      const base = baseDraftRef.current;
                      setAnswerDraft(base ? `${base} ${spoken}` : spoken);
                    };

                    rec.onerror = () => {
                      setListening(false);
                      recognitionRef.current = null;
                      setVoiceNote('Microphone access unavailable or cancelled.');
                    };

                    rec.onend = () => {
                      setListening(false);
                      recognitionRef.current = null;
                    };

                    recognitionRef.current = rec;
                    setListening(true);
                    rec.start();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                    listening
                      ? 'border-rose-300 bg-rose-50 text-rose-700'
                      : 'border-slate-200 bg-white text-[#172033] hover:border-[#6657D9]'
                  }`}
                >
                  {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5 text-[#6657D9]" />}
                  {listening ? 'Listening…' : 'Speak Answer'}
                </button>
              </div>

              {voiceNote && <p className="text-[11px] text-amber-700">{voiceNote}</p>}

              <textarea
                rows={3}
                value={answerDraft}
                onChange={(e) => setAnswerDraft(e.target.value)}
                placeholder="Draft your STAR / structured answer here..."
                className="input-field bg-white text-xs"
              />

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!answerDraft.trim() || evalBusy}
                  onClick={async () => {
                    setEvalBusy(true);
                    try {
                      const qText = prepJob.interviewQuestions[selectedQuestionIdx] || '';
                      const res = await evaluateInterviewAnswer(
                        prepJob.roleTitle,
                        prepJob.company,
                        qText,
                        answerDraft,
                        state
                      );
                      setEvaluation(res.data);
                      setEvalIsDemo(res.isDemoResponse);
                    } finally {
                      setEvalBusy(false);
                    }
                  }}
                  className="btn-primary px-3.5 py-1.5 text-xs"
                >
                  {evalBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  Evaluate Answer with AI
                </button>
              </div>

              {evaluation && (
                <div className="rounded-xl border border-[#8B7CF6]/35 bg-white p-3.5 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#172033]">AI Coaching Feedback</span>
                    <span className="rounded-full bg-[#F3F1FD] px-2.5 py-0.5 font-extrabold text-[#6657D9]">
                      Score: {evaluation.score}/10
                    </span>
                  </div>
                  <p className="text-[#64748B]">{evaluation.feedback}</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-lg bg-emerald-50/70 p-2.5">
                      <p className="font-semibold text-emerald-800">What Worked</p>
                      <ul className="mt-1 list-disc pl-4 text-slate-700 space-y-0.5">
                        {evaluation.strengths.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg bg-amber-50/70 p-2.5">
                      <p className="font-semibold text-amber-800">Missing Signal</p>
                      <ul className="mt-1 list-disc pl-4 text-slate-700 space-y-0.5">
                        {evaluation.missingSignal.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#F8FAFC] p-2.5">
                    <p className="font-semibold text-[#6657D9]">Upgraded Example Answer</p>
                    <p className="mt-1 text-[#172033] leading-relaxed">{evaluation.improvedAnswer}</p>
                  </div>
                  {evalIsDemo && (
                    <p className="text-[10px] text-[#64748B]">
                      Demonstration evaluator response (live Gemini is used automatically when /api/ai responds).
                    </p>
                  )}
                </div>
              )}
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
                onClick={() => {
                  recognitionRef.current?.stop();
                  setListening(false);
                  setPrepJob(null);
                }}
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
