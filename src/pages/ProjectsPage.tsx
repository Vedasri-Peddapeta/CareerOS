import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  FolderGit2,
  Github,
  Plus,
  Sparkles,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { StudentProject } from '../types/career';

export const ProjectsPage: React.FC = () => {
  const {
    state,
    updateProfile,
    startProject,
    toggleProjectMilestone,
    completeProject,
    addCustomProject,
  } = useCareer();

  const [statusFilter, setStatusFilter] = useState<'all' | StudentProject['status']>('all');
  const [githubInput, setGithubInput] = useState(state.profile.githubUsername || '');
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [difficulty, setDifficulty] = useState<StudentProject['difficulty']>('Intermediate');
  const [tools, setTools] = useState('');

  const filtered = state.projects.filter((p) =>
    statusFilter === 'all' ? true : p.status === statusFilter
  );

  const handleSaveGithub = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ githubUsername: githubInput.trim() });
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const toolList = tools
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    addCustomProject({
      title: title.trim(),
      summary: summary.trim() || 'Goal-aligned portfolio project.',
      difficulty,
      toolsAndTech: toolList.length ? toolList : state.careerGoal.requiredSkills.slice(0, 3),
      alignedSkills: toolList.length ? toolList.slice(0, 2) : state.careerGoal.requiredSkills.slice(0, 2),
    });
    setTitle('');
    setSummary('');
    setTools('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FolderGit2 className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              Build & Showcase
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Completing projects updates your skill evidence, Career DNA, and Professional Identity portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal((v) => !v)}
          className="btn-primary text-xs"
        >
          <Plus className="h-4 w-4" />
          New Custom Project
        </button>
      </div>

      {/* GitHub Integration Bar */}
      <form
        onSubmit={handleSaveGithub}
        className="card-surface p-4 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-[#172033]">
            <Github className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xs font-bold text-[#172033]">GitHub / Portfolio Link</h2>
            <p className="text-[11px] text-[#64748B]">
              Connect your handle (optional for non-coding streams) to showcase work.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={githubInput}
            onChange={(e) => setGithubInput(e.target.value)}
            placeholder="github-username"
            className="input-field w-48 py-1.5 text-xs"
          />
          <button type="submit" className="btn-secondary py-1.5 px-3 text-xs">
            Save Handle
          </button>
          {state.profile.githubUsername && (
            <a
              href={`https://github.com/${state.profile.githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost py-1.5 px-2.5 text-xs"
            >
              View Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </form>

      {/* Add Project Form */}
      {showAddModal && (
        <form onSubmit={handleCreateProject} className="card-surface p-5 space-y-4">
          <h2 className="text-sm font-bold text-[#172033]">Add Custom Portfolio Project</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold">Project Title *</label>
              <input
                type="text"
                className="input-field py-2 text-xs"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Retail Churn & Cohort SQL Study"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Difficulty</label>
              <select
                className="input-field py-2 text-xs"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as StudentProject['difficulty'])}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">Description</label>
              <input
                type="text"
                className="input-field py-2 text-xs"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="What problem does it solve?"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Tools / Methods (comma separated)</label>
              <input
                type="text"
                className="input-field py-2 text-xs"
                value={tools}
                onChange={(e) => setTools(e.target.value)}
                placeholder="SQL, Excel, Data Visualization"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Create Project
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {(['all', 'in_progress', 'recommended', 'completed'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold capitalize ${
              statusFilter === tab
                ? 'bg-[#6657D9] text-white'
                : 'bg-white border border-slate-200 text-[#64748B]'
            }`}
          >
            {tab.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {filtered.map((proj) => {
          const doneCount = proj.milestones.filter((m) => m.completed).length;
          const pct = proj.milestones.length
            ? Math.round((doneCount / proj.milestones.length) * 100)
            : 0;
          const isGoalAligned = proj.goalAlignment === state.careerGoal.title;

          return (
            <div key={proj.id} className="card-surface p-5 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="badge-lavender">{proj.difficulty}</span>
                    {isGoalAligned && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <Sparkles className="h-3 w-3" />
                        Best for {state.careerGoal.title}
                      </span>
                    )}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${
                      proj.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : proj.status === 'in_progress'
                        ? 'bg-[#F3F1FD] text-[#6657D9]'
                        : 'bg-slate-100 text-[#64748B]'
                    }`}
                  >
                    {proj.status.replace('_', ' ')}
                  </span>
                </div>

                <h2 className="mt-2.5 text-base font-bold text-[#172033]">{proj.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{proj.summary}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.toolsAndTech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-[#172033]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Milestones */}
                <div className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-[#172033]">Project Milestones</span>
                    <span className="font-bold text-[#6657D9]">{pct}%</span>
                  </div>
                  <div className="space-y-2">
                    {proj.milestones.map((ms) => (
                      <button
                        key={ms.id}
                        type="button"
                        onClick={() => toggleProjectMilestone(proj.id, ms.id)}
                        className="flex w-full items-start gap-2 text-left text-xs hover:text-[#6657D9]"
                      >
                        {ms.completed ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                        )}
                        <span
                          className={
                            ms.completed ? 'line-through text-slate-400' : 'text-[#172033]'
                          }
                        >
                          {ms.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <p className="text-[11px] text-[#64748B] max-w-xs">{proj.impactStatement}</p>
                <div className="flex items-center gap-2">
                  {proj.status === 'recommended' && (
                    <button
                      type="button"
                      onClick={() => startProject(proj.id)}
                      className="btn-secondary px-3 py-1.5 text-xs"
                    >
                      Start Building
                    </button>
                  )}
                  {proj.status !== 'completed' && (
                    <button
                      type="button"
                      onClick={() => completeProject(proj.id)}
                      className="btn-primary px-3 py-1.5 text-xs"
                    >
                      Complete & Showcase
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
