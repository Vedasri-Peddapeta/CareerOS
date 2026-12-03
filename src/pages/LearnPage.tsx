import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Plus,
  Sparkles,
} from 'lucide-react';
import { CareerGapRadarChart } from '../components/CareerGapRadarChart';
import { useCareer } from '../context/CareerContext';
import { SkillStatus } from '../types/career';

export const LearnPage: React.FC = () => {
  const {
    state,
    careerGapRadar,
    updateResourceProgress,
    addSkill,
    updateSkillStatus,
  } = useCareer();

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillStatus, setNewSkillStatus] = useState<SkillStatus>('in_progress');
  const [skillFilter, setSkillFilter] = useState('All');

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    addSkill(newSkillName, newSkillStatus);
    setNewSkillName('');
  };

  const filteredResources = state.learningResources.filter((r) =>
    skillFilter === 'All'
      ? true
      : skillFilter === 'Goal Gaps'
      ? state.careerGoal.requiredSkills.some(
          (req) => req.toLowerCase() === r.skillName.toLowerCase()
        )
      : r.status === skillFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              Learn & Upskill
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Completing resources automatically updates your skill proficiency, Roadmap tasks, and Career DNA.
          </p>
        </div>
      </div>

      {/* Career Gap Radar + Skill Inventory */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface p-5 sm:p-6 lg:col-span-6">
          <h2 className="text-base font-bold text-[#172033]">
            Career Gap Radar — {careerGapRadar.targetRole}
          </h2>
          <p className="text-xs text-[#64748B] mb-2">
            Live comparison of your current skill mastery vs target career expectations
          </p>
          <CareerGapRadarChart data={careerGapRadar} />
        </div>

        <div className="card-surface p-5 sm:p-6 lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#172033]">Your Skill Inventory</h2>
              <span className="badge-lavender">{state.skills.length} tracked skills</span>
            </div>

            <form onSubmit={handleAddSkill} className="mt-3 flex flex-wrap gap-2">
              <input
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="Add skill (e.g., Tableau, Financial Modeling)..."
                className="input-field flex-1 min-w-[180px] py-2 text-xs"
              />
              <select
                value={newSkillStatus}
                onChange={(e) => setNewSkillStatus(e.target.value as SkillStatus)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium"
              >
                <option value="known">Known</option>
                <option value="in_progress">In Progress</option>
                <option value="target">Target</option>
              </select>
              <button type="submit" className="btn-primary px-3 py-2 text-xs">
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </form>

            <div className="mt-4 space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {state.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#172033] truncate">
                        {skill.name}
                      </span>
                      <span className="text-[10px] text-[#64748B]">
                        ({skill.proficiency}% • {skill.evidenceCount} proof)
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-36 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-[#6657D9]"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>

                  <select
                    value={skill.status}
                    onChange={(e) => updateSkillStatus(skill.id, e.target.value as SkillStatus)}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-[#172033]"
                  >
                    <option value="known">Known</option>
                    <option value="in_progress">In Progress</option>
                    <option value="target">Target</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              ))}
            </div>
          </div>

          {careerGapRadar.missingSkills.length > 0 && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs">
              <span className="font-semibold text-amber-800">Quick-add missing goal skill: </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {careerGapRadar.missingSkills.map((ms) => (
                  <button
                    key={ms}
                    type="button"
                    onClick={() => addSkill(ms, 'in_progress', 'Goal Gap')}
                    className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#6657D9] border border-[#8B7CF6]/40 hover:bg-[#F3F1FD]"
                  >
                    + Track {ms}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Curated Learning Resources */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#172033]">
            Recommended Courses & Documentation
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'All', label: 'All Resources' },
              { id: 'Goal Gaps', label: `For ${state.careerGoal.title}` },
              { id: 'in_progress', label: 'In Progress' },
              { id: 'completed', label: 'Completed' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSkillFilter(tab.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  skillFilter === tab.id
                    ? 'bg-[#6657D9] text-white'
                    : 'bg-white border border-slate-200 text-[#64748B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredResources.map((res) => (
            <div key={res.id} className="card-surface p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="badge-lavender">{res.skillName}</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium capitalize text-[#64748B]">
                      {res.resourceType} • {res.difficulty}
                    </span>
                  </div>
                  {res.status === 'completed' && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" />
                      Done
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-sm font-bold text-[#172033]">{res.title}</h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {res.provider} • ~{res.estimatedHours} hrs
                </p>

                <p className="mt-2 flex items-start gap-1.5 text-xs text-[#172033]">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6657D9]" />
                  <span>{res.whyRecommended}</span>
                </p>
              </div>

              <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#64748B]">Progress</span>
                    <span className="font-bold text-[#6657D9]">{res.progressPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={res.progressPercent}
                    onChange={(e) => updateResourceProgress(res.id, Number(e.target.value))}
                    className="w-full accent-[#6657D9]"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary px-3 py-1.5 text-xs"
                  >
                    Open Resource
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      updateResourceProgress(res.id, res.status === 'completed' ? 0 : 100)
                    }
                    className="btn-primary px-3 py-1.5 text-xs"
                  >
                    {res.status === 'completed' ? 'Reset Progress' : 'Mark Completed'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
