import React, { useMemo, useState } from 'react';
import {
  CalendarPlus,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  LayoutList,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import {
  buildRoadmapICS,
  buildRoadmapMarkdown,
  downloadTextFile,
} from '../lib/calendarExport';
import { RoadmapTaskStatus, RoadmapTaskType } from '../types/career';

export const RoadmapPage: React.FC = () => {
  const {
    state,
    setRoadmapTaskStatus,
    addRoadmapTask,
    deleteRoadmapTask,
    regenerateRoadmap,
  } = useCareer();

  const [filter, setFilter] = useState<'all' | RoadmapTaskStatus>('all');
  const [copiedMd, setCopiedMd] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newWeek, setNewWeek] = useState(1);
  const [newType, setNewType] = useState<RoadmapTaskType>('learning');
  const [newSkill, setNewSkill] = useState('');

  const tasks = state.roadmap.tasks;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;
  const pct = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const visibleTasks = useMemo(() => {
    const base =
      filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);
    return [...base].sort((a, b) => a.weekNumber - b.weekNumber);
  }, [tasks, filter]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addRoadmapTask({
      weekNumber: newWeek,
      title: newTitle.trim(),
      description: newDesc.trim() || 'Custom student milestone.',
      taskType: newType,
      relatedSkill: newSkill.trim(),
      priority: 'medium',
      estimatedHours: 3,
    });
    setNewTitle('');
    setNewDesc('');
    setNewSkill('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <LayoutList className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              My Career Roadmap
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Personalized plan for <span className="font-semibold text-[#172033]">{state.careerGoal.title}</span> •{' '}
            {state.profile.weeklyLearningHours} hrs/week pace
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const ics = buildRoadmapICS(state.roadmap, state.profile.fullName);
              downloadTextFile('careeros-weekly-plan.ics', ics, 'text/calendar;charset=utf-8');
            }}
            className="btn-secondary text-xs"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-[#6657D9]" />
            Export Calendar (.ics)
          </button>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(buildRoadmapMarkdown(state.roadmap));
                setCopiedMd(true);
                setTimeout(() => setCopiedMd(false), 2000);
              } catch {
                downloadTextFile(
                  'careeros-roadmap.md',
                  buildRoadmapMarkdown(state.roadmap),
                  'text/markdown;charset=utf-8'
                );
              }
            }}
            className="btn-secondary text-xs"
          >
            <Copy className="h-3.5 w-3.5" />
            {copiedMd ? 'Copied Markdown!' : 'Copy Study Plan'}
          </button>
          <button
            type="button"
            onClick={() => regenerateRoadmap()}
            className="btn-secondary text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh for Current Skills
          </button>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="btn-primary text-xs"
          >
            <Plus className="h-4 w-4" />
            Add Milestone
          </button>
        </div>
      </div>

      {/* Short-term & Long-term Goals + Progress */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card-surface p-4">
          <span className="badge-lavender">Short-Term Goal</span>
          <p className="mt-2 text-xs font-medium leading-relaxed text-[#172033]">
            {state.roadmap.shortTermGoal}
          </p>
        </div>
        <div className="card-surface p-4">
          <span className="badge-lavender">Long-Term Goal</span>
          <p className="mt-2 text-xs font-medium leading-relaxed text-[#172033]">
            {state.roadmap.longTermGoal}
          </p>
        </div>
        <div className="card-surface p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#172033]">Milestone Progress</span>
            <span className="text-lg font-extrabold text-[#6657D9]">{pct}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6657D9] to-[#8B7CF6] transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#64748B]">
            {completedCount} completed • {tasks.length - completedCount} remaining
          </p>
        </div>
      </div>

      {/* Add Task Form */}
      {showAddForm && (
        <form onSubmit={handleAddTask} className="card-surface p-5 space-y-4">
          <h2 className="text-sm font-bold text-[#172033]">Add Custom Roadmap Milestone</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold">Milestone Title *</label>
              <input
                type="text"
                className="input-field py-2 text-xs"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Build Cohort Retention Chart"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Week #</label>
              <input
                type="number"
                min={1}
                max={24}
                className="input-field py-2 text-xs"
                value={newWeek}
                onChange={(e) => setNewWeek(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Type</label>
              <select
                className="input-field py-2 text-xs"
                value={newType}
                onChange={(e) => setNewType(e.target.value as RoadmapTaskType)}
              >
                <option value="learning">Learning</option>
                <option value="project">Project</option>
                <option value="career">Career / Resume</option>
                <option value="milestone">Milestone</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">Related Skill (syncs automatically)</label>
              <input
                type="text"
                className="input-field py-2 text-xs"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="e.g., SQL"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Description</label>
              <input
                type="text"
                className="input-field py-2 text-xs"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Brief details or deliverable..."
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Save Milestone
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs + Timeline List */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'in_progress', 'pending', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold capitalize transition-all ${
                filter === tab
                  ? 'bg-[#6657D9] text-white'
                  : 'bg-white border border-slate-200 text-[#64748B] hover:text-[#172033]'
              }`}
            >
              {tab.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#64748B]">Change sprint:</span>
          {['3 months', '6 months', '12 months'].map((tl) => (
            <button
              key={tl}
              type="button"
              onClick={() => regenerateRoadmap(tl)}
              className={`rounded-lg px-2.5 py-1 font-medium ${
                state.careerGoal.targetTimeline === tl
                  ? 'bg-[#F3F1FD] text-[#6657D9]'
                  : 'text-[#64748B] hover:bg-slate-100'
              }`}
            >
              {tl}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {visibleTasks.length === 0 ? (
          <div className="card-surface p-8 text-center text-sm text-[#64748B]">
            No milestones match this filter.
          </div>
        ) : (
          visibleTasks.map((task) => (
            <div
              key={task.id}
              className="card-surface p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setRoadmapTaskStatus(
                      task.id,
                      task.status === 'completed' ? 'pending' : 'completed'
                    )
                  }
                  className="mt-0.5 text-slate-400 hover:text-[#6657D9]"
                  title="Toggle complete"
                >
                  {task.status === 'completed' ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </button>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#F3F1FD] px-2 py-0.5 text-[11px] font-bold text-[#6657D9]">
                      Week {task.weekNumber}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium capitalize text-[#64748B]">
                      {task.taskType}
                    </span>
                    {task.relatedSkill && (
                      <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700">
                        Skill: {task.relatedSkill}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B]">
                      <Clock className="h-3 w-3" />
                      {task.estimatedHours}h
                    </span>
                  </div>
                  <h3
                    className={`mt-1.5 text-sm font-bold ${
                      task.status === 'completed'
                        ? 'line-through text-slate-400'
                        : 'text-[#172033]'
                    }`}
                  >
                    {task.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#64748B]">{task.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <select
                  value={task.status}
                  onChange={(e) =>
                    setRoadmapTaskStatus(task.id, e.target.value as RoadmapTaskStatus)
                  }
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#172033]"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <button
                  type="button"
                  onClick={() => deleteRoadmapTask(task.id)}
                  aria-label="Delete milestone"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
