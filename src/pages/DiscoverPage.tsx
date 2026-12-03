import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Compass,
  GitCompare,
  Search,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { skillsMatch } from '../lib/careerEngine';
import { CareerRecommendation } from '../types/career';

export const DiscoverPage: React.FC = () => {
  const { state, selectCareerGoal, toggleSaveCareer } = useCareer();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [streamOnly, setStreamOnly] = useState(false);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<CareerRecommendation | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(state.careerRecommendations.map((c) => c.category)))],
    [state.careerRecommendations]
  );

  const filtered = useMemo(() => {
    return state.careerRecommendations.filter((c) => {
      const matchSearch =
        !search.trim() ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase()) ||
        c.requiredSkills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const matchCategory = categoryFilter === 'All' || c.category === categoryFilter;
      const matchStream =
        !streamOnly || c.suitableStreams.includes(state.profile.academicStream);
      return matchSearch && matchCategory && matchStream;
    });
  }, [state.careerRecommendations, search, categoryFilter, streamOnly, state.profile.academicStream]);

  const toggleCompare = (title: string) => {
    setCompareList((prev) =>
      prev.includes(title)
        ? prev.filter((t) => t !== title)
        : prev.length < 3
        ? [...prev, title]
        : prev
    );
  };

  const comparedCareers = state.careerRecommendations.filter((c) =>
    compareList.includes(c.title)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              Discover Careers
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Tailored for <span className="font-semibold text-[#172033]">{state.profile.academicStream}</span>{' '}
            ({state.profile.branch || state.profile.degree}) — explore both classic and unexpected tracks.
          </p>
        </div>

        <div className="rounded-xl border border-[#8B7CF6]/30 bg-[#F3F1FD] px-3.5 py-2 text-xs">
          <span className="text-[#64748B]">Active Primary Goal: </span>
          <span className="font-bold text-[#6657D9]">{state.careerGoal.title}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="card-surface p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search career titles, skills, or domains..."
            className="input-field pl-10 py-2 text-xs"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                categoryFilter === cat
                  ? 'bg-[#6657D9] text-white'
                  : 'bg-slate-100 text-[#64748B] hover:text-[#172033]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-[#172033] cursor-pointer">
          <input
            type="checkbox"
            checked={streamOnly}
            onChange={(e) => setStreamOnly(e.target.checked)}
            className="rounded accent-[#6657D9]"
          />
          Best for {state.profile.academicStream}
        </label>
      </div>

      {/* Career Comparison Tray */}
      {comparedCareers.length > 0 && (
        <div className="card-surface p-5 border-[#8B7CF6]/40 bg-gradient-to-br from-white to-[#F5F3FF]/60">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-[#6657D9]" />
              <h2 className="text-sm font-bold text-[#172033]">
                Career Comparison ({comparedCareers.length}/3)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setCompareList([])}
              className="btn-ghost text-xs"
            >
              Clear comparison
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {comparedCareers.map((career) => {
              const overlap = career.requiredSkills.filter((req) =>
                state.skills.some(
                  (s) =>
                    skillsMatch(s.name, req) &&
                    (s.status === 'known' || s.status === 'completed')
                )
              );
              return (
                <div key={career.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#172033]">{career.title}</h3>
                    <span className="badge-lavender">{career.matchScore}%</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#64748B]">{career.category}</p>
                  <div className="mt-3 space-y-2 text-xs">
                    <div>
                      <span className="font-semibold text-emerald-700">Your skill overlap: </span>
                      <span className="text-slate-600">
                        {overlap.length ? overlap.join(', ') : 'Starting fresh'}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#172033]">Key responsibilities: </span>
                      <span className="text-slate-600">{career.typicalResponsibilities[0]}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#172033]">First learning step: </span>
                      <span className="text-slate-600">{career.learningPath[0]}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectCareerGoal(career.title)}
                    className="btn-primary mt-3 w-full py-2 text-xs"
                  >
                    Set as Primary Goal
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Career Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((career) => {
          const isPrimary = state.careerGoal.title === career.title;
          const isCompared = compareList.includes(career.title);

          return (
            <div key={career.id} className="card-surface-hover p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge-lavender">{career.category}</span>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        {career.matchScore}% Fit
                      </span>
                      {isPrimary && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#6657D9] px-2.5 py-0.5 text-xs font-semibold text-white">
                          <CheckCircle2 className="h-3 w-3" />
                          Active Goal
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-[#172033]">{career.title}</h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSaveCareer(career.title)}
                    title={career.isSaved ? 'Saved' : 'Save career'}
                    className={`rounded-xl p-2 transition-colors ${
                      career.isSaved
                        ? 'bg-[#F3F1FD] text-[#6657D9]'
                        : 'text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" fill={career.isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  {career.description}
                </p>

                <div className="mt-3 rounded-xl bg-[#F8FAFC] p-3 text-xs text-[#172033]">
                  <span className="font-semibold text-[#6657D9]">Why it fits you: </span>
                  {career.fitReason}
                </div>

                <div className="mt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Core Skills Required
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {career.requiredSkills.map((sk) => {
                      const has = state.skills.some(
                        (s) =>
                          skillsMatch(s.name, sk) &&
                          (s.status === 'known' || s.status === 'completed')
                      );
                      return (
                        <span
                          key={sk}
                          className={`rounded-lg px-2 py-0.5 text-[11px] font-medium ${
                            has
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-[#172033]'
                          }`}
                        >
                          {sk}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCareer(career)}
                    className="btn-secondary px-3 py-2 text-xs"
                  >
                    Inspect Path
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(career.title)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      isCompared
                        ? 'border-[#6657D9] bg-[#F3F1FD] text-[#6657D9]'
                        : 'border-slate-200 text-[#64748B] hover:text-[#172033]'
                    }`}
                  >
                    {isCompared ? 'In Comparison' : 'Compare'}
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isPrimary}
                  onClick={() => selectCareerGoal(career.title)}
                  className="btn-primary px-3.5 py-2 text-xs"
                >
                  <Target className="h-3.5 w-3.5" />
                  {isPrimary ? 'Current Goal' : 'Set as Primary Goal'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Career Detail Modal */}
      {selectedCareer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="badge-lavender">{selectedCareer.category}</span>
                <h2 className="mt-2 text-xl font-extrabold text-[#172033]">
                  {selectedCareer.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCareer(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm text-[#64748B]">{selectedCareer.description}</p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Typical Responsibilities
                </h3>
                <ul className="mt-2 space-y-2 text-xs text-[#172033]">
                  {selectedCareer.typicalResponsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6657D9]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Suggested Learning Path
                </h3>
                <ol className="mt-2 space-y-2 text-xs text-[#172033]">
                  {selectedCareer.learningPath.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F3F1FD] text-[10px] font-bold text-[#6657D9]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedCareer(null)}
                className="btn-secondary text-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  selectCareerGoal(selectedCareer.title);
                  setSelectedCareer(null);
                }}
                className="btn-primary text-xs"
              >
                Switch Goal & Regenerate Roadmap
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
