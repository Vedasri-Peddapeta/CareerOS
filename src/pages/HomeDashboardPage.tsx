import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  FolderGit2,
  LayoutList,
  Send,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CareerDNACard } from '../components/CareerDNACard';
import { CareerGapRadarChart } from '../components/CareerGapRadarChart';
import { useCareer } from '../context/CareerContext';
import { computeInternshipMatch } from '../lib/careerEngine';

export const HomeDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    careerDNA,
    careerGapRadar,
    dailyPriorities,
    toggleRoadmapTaskStatus,
    sendAgentMessage,
    agentBusy,
  } = useCareer();

  const [quickPrompt, setQuickPrompt] = useState('');

  const completedTasks = state.roadmap.tasks.filter((t) => t.status === 'completed').length;
  const totalTasks = state.roadmap.tasks.length;
  const roadmapPct = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const activeResources = state.learningResources.filter((r) => r.status !== 'not_started');
  const completedResources = state.learningResources.filter((r) => r.status === 'completed').length;

  const topProjects = state.projects.slice(0, 2);
  const topOpportunities = state.opportunities.slice(0, 3);
  const topInternships = state.internships
    .map((job) => ({ job, match: computeInternshipMatch(job, state) }))
    .sort((a, b) => b.match.score - a.match.score)
    .slice(0, 2);

  const lastAssistantMsg = [...state.messages]
    .reverse()
    .find((m) => m.role === 'assistant');

  const handleQuickAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPrompt.trim() || agentBusy) return;
    const msg = quickPrompt;
    setQuickPrompt('');
    await sendAgentMessage(msg);
  };

  return (
    <div className="space-y-6">
      {/* Header Welcome Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033] sm:text-3xl">
              Welcome back, {state.profile.fullName.split(' ')[0]}
            </h1>
            {state.mode === 'demo' && (
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                Demo Mode • Sample Student Data
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            {state.profile.degree || state.profile.academicStream} • {state.profile.currentYear} •{' '}
            <span className="font-medium text-[#172033]">
              Goal: {state.careerGoal.title} ({state.careerGoal.targetTimeline})
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/discover')}
            className="btn-secondary text-xs sm:text-sm"
          >
            <Target className="h-4 w-4 text-[#6657D9]" />
            Switch Career Goal
          </button>
          <button
            type="button"
            onClick={() => navigate('/agent')}
            className="btn-primary text-xs sm:text-sm"
          >
            <Sparkles className="h-4 w-4" />
            Open AI Career Agent
          </button>
        </div>
      </div>

      {/* Signature Feature A: Career DNA */}
      <CareerDNACard dna={careerDNA} goalTitle={state.careerGoal.title} />

      {/* Signature Feature B: What Should I Do Today? + Roadmap Progress */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#172033]">What Should I Do Today?</h2>
              <p className="text-xs text-[#64748B]">
                Your 3 highest-leverage actions based on your roadmap, gaps, and identity
              </p>
            </div>
            <span className="badge-lavender">Daily Focus</span>
          </div>

          <div className="mt-4 space-y-3">
            {dailyPriorities.map((action, idx) => (
              <div
                key={action.id}
                onClick={() => navigate(action.route)}
                className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 transition-all hover:border-[#8B7CF6]/50 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#6657D9] text-xs font-bold text-white">
                    {idx + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#172033] group-hover:text-[#6657D9]">
                      {action.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#64748B]">{action.subtitle}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="rounded-md bg-[#F3F1FD] px-2 py-0.5 font-medium text-[#6657D9]">
                        {action.module}
                      </span>
                      <span className="text-emerald-700 font-medium">{action.impactLabel}</span>
                      <span className="inline-flex items-center gap-1 text-[#64748B]">
                        <Clock className="h-3 w-3" />~{action.estimatedMinutes}m
                      </span>
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#6657D9]" />
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap Completion Card */}
        <div className="card-surface p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LayoutList className="h-5 w-5 text-[#6657D9]" />
                <h2 className="text-base font-bold text-[#172033]">Roadmap Completion</h2>
              </div>
              <span className="text-sm font-extrabold text-[#6657D9]">{roadmapPct}%</span>
            </div>
            <p className="mt-1 text-xs text-[#64748B]">{state.roadmap.shortTermGoal}</p>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#6657D9] to-[#8B7CF6] transition-all duration-500"
                style={{ width: `${roadmapPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-[#64748B]">
              {completedTasks} of {totalTasks} milestones completed
            </p>

            <div className="mt-4 space-y-2">
              {state.roadmap.tasks.slice(0, 3).map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleRoadmapTaskStatus(task.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200/80 px-3 py-2 text-left text-xs hover:bg-slate-50"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        task.status === 'completed'
                          ? 'text-emerald-600'
                          : task.status === 'in_progress'
                          ? 'text-[#6657D9]'
                          : 'text-slate-300'
                      }`}
                    />
                    <span
                      className={`truncate ${
                        task.status === 'completed'
                          ? 'line-through text-slate-400'
                          : 'font-medium text-[#172033]'
                      }`}
                    >
                      W{task.weekNumber}: {task.title}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold capitalize text-[#64748B]">
                    {task.status.replace('_', ' ')}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/roadmap')}
            className="mt-4 text-xs font-semibold text-[#6657D9] hover:underline self-start"
          >
            View full weekly roadmap →
          </button>
        </div>
      </div>

      {/* Signature Feature C: Career Gap Radar + Learning Progress */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <h2 className="text-base font-bold text-[#172033]">Career Gap Radar Preview</h2>
              <p className="text-xs text-[#64748B]">
                Current skills vs benchmark for {careerGapRadar.targetRole}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/learn')}
              className="btn-ghost text-xs"
            >
              Close skill gaps →
            </button>
          </div>
          <CareerGapRadarChart data={careerGapRadar} compact />
        </div>

        {/* Current Learning Progress & Recommended Projects */}
        <div className="space-y-6 lg:col-span-5">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#6657D9]" />
                <h2 className="text-base font-bold text-[#172033]">Learning Progress</h2>
              </div>
              <span className="text-xs font-semibold text-[#64748B]">
                {completedResources} completed • {activeResources.length} active
              </span>
            </div>
            <div className="mt-3 space-y-2.5">
              {state.learningResources.slice(0, 3).map((res) => (
                <div key={res.id} className="rounded-xl border border-slate-100 bg-slate-50/70 p-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#172033] truncate">{res.title}</span>
                    <span className="font-bold text-[#6657D9] shrink-0">{res.progressPercent}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-[#6657D9]"
                      style={{ width: `${res.progressPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => navigate('/learn')}
              className="mt-3 text-xs font-semibold text-[#6657D9] hover:underline"
            >
              Continue learning →
            </button>
          </div>

          <div className="card-surface p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderGit2 className="h-5 w-5 text-[#6657D9]" />
                <h2 className="text-base font-bold text-[#172033]">Recommended Projects</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="text-xs font-semibold text-[#6657D9] hover:underline"
              >
                All projects
              </button>
            </div>
            <div className="mt-3 space-y-2.5">
              {topProjects.map((proj) => {
                const done = proj.milestones.filter((m) => m.completed).length;
                return (
                  <div
                    key={proj.id}
                    onClick={() => navigate('/projects')}
                    className="cursor-pointer rounded-xl border border-slate-200/80 p-3 hover:border-[#8B7CF6]/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#172033] truncate">
                        {proj.title}
                      </span>
                      <span className="badge-lavender shrink-0 capitalize">
                        {proj.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      {done}/{proj.milestones.length} milestones • {proj.toolsAndTech.slice(0, 3).join(', ')}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Opportunities, Internships, AI Career Agent Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface p-5 lg:col-span-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-[#6657D9]" />
              <h2 className="text-base font-bold text-[#172033]">Upcoming Opportunities</h2>
            </div>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
              Sample Data
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {topOpportunities.map((opp) => (
              <div
                key={opp.id}
                onClick={() => navigate('/opportunities')}
                className="cursor-pointer rounded-xl border border-slate-200/80 p-3 hover:border-[#8B7CF6]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="badge-lavender">{opp.category}</span>
                  <span className="text-[11px] font-medium text-[#64748B]">Due {opp.deadline}</span>
                </div>
                <p className="mt-1.5 text-xs font-bold text-[#172033] line-clamp-1">{opp.title}</p>
                <p className="text-[11px] text-[#64748B]">{opp.organizer}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('/opportunities')}
            className="mt-3 text-xs font-semibold text-[#6657D9] hover:underline"
          >
            Browse all opportunities →
          </button>
        </div>

        <div className="card-surface p-5 lg:col-span-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-[#6657D9]" />
              <h2 className="text-base font-bold text-[#172033]">Matched Internships</h2>
            </div>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
              Sample Data
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {topInternships.map(({ job, match }) => (
              <div
                key={job.id}
                onClick={() => navigate('/jobs')}
                className="cursor-pointer rounded-xl border border-slate-200/80 p-3 hover:border-[#8B7CF6]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#172033] truncate">{job.roleTitle}</span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 shrink-0">
                    {match.score}% match
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#64748B]">
                  {job.company} • {job.location}
                </p>
                <p className="mt-1 text-[11px] text-[#64748B] line-clamp-2">{match.explanation}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('/jobs')}
            className="mt-3 text-xs font-semibold text-[#6657D9] hover:underline"
          >
            Open application tracker & prep →
          </button>
        </div>

        <div className="card-surface p-5 lg:col-span-4 flex flex-col justify-between bg-gradient-to-b from-white to-[#F5F3FF]/60">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-[#6657D9]" />
                <h2 className="text-base font-bold text-[#172033]">AI Career Agent</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/agent')}
                className="text-xs font-semibold text-[#6657D9] hover:underline"
              >
                Full chat
              </button>
            </div>
            <div className="mt-3 rounded-xl border border-slate-200/80 bg-white p-3 text-xs leading-relaxed text-[#172033] max-h-36 overflow-y-auto whitespace-pre-line">
              {lastAssistantMsg?.content}
            </div>
          </div>

          <form onSubmit={handleQuickAgent} className="mt-3 flex items-center gap-2">
            <input
              type="text"
              value={quickPrompt}
              onChange={(e) => setQuickPrompt(e.target.value)}
              placeholder="Ask CareerOS Agent..."
              className="input-field py-2 text-xs"
            />
            <button
              type="submit"
              disabled={!quickPrompt.trim() || agentBusy}
              className="btn-primary px-3 py-2"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
