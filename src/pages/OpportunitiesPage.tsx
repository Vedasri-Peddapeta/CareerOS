import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Calendar,
  ExternalLink,
  Info,
  MapPin,
  Search,
  Trophy,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { computeOpportunityMatch } from '../lib/careerEngine';
import { OpportunityCategory } from '../types/career';

const CATEGORIES: Array<'All' | OpportunityCategory> = [
  'All',
  'Hackathon',
  'Competition',
  'Workshop',
  'Scholarship',
  'Conference',
  'Student Event',
];

export const OpportunitiesPage: React.FC = () => {
  const { state, toggleBookmarkOpportunity } = useCareer();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | OpportunityCategory>('All');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  const filtered = useMemo(() => {
    return state.opportunities
      .filter((opp) => {
        const matchSearch =
          !search.trim() ||
          opp.title.toLowerCase().includes(search.toLowerCase()) ||
          opp.organizer.toLowerCase().includes(search.toLowerCase()) ||
          opp.description.toLowerCase().includes(search.toLowerCase());
        const matchCategory = category === 'All' || opp.category === category;
        const matchBookmark = !bookmarkedOnly || opp.bookmarked;
        return matchSearch && matchCategory && matchBookmark;
      })
      .map((opp) => ({ opp, match: computeOpportunityMatch(opp, state) }))
      .sort((a, b) => b.match.score - a.match.score);
  }, [state, search, category, bookmarkedOnly]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-[#6657D9]" />
            <h1 className="text-2xl font-extrabold tracking-tight text-[#172033]">
              Opportunities
            </h1>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Hackathons, competitions, workshops, scholarships, and conferences ranked for your background.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          <Info className="h-4 w-4 shrink-0" />
          <span>Demonstration listings shown — not claimed as live external feeds.</span>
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
            placeholder="Search hackathons, scholarships, workshops..."
            className="input-field pl-10 py-2 text-xs"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                category === cat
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
            checked={bookmarkedOnly}
            onChange={(e) => setBookmarkedOnly(e.target.checked)}
            className="rounded accent-[#6657D9]"
          />
          Bookmarked only
        </label>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="card-surface p-8 text-center text-sm text-[#64748B]">
          No opportunities match your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map(({ opp, match }) => (
            <div key={opp.id} className="card-surface-hover p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="badge-lavender">{opp.category}</span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                      {match.score}% Relevance
                    </span>
                    {opp.isDemoListing && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
                        Demo Listing
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmarkOpportunity(opp.id)}
                    aria-label="Bookmark opportunity"
                    className={`rounded-lg p-1.5 ${
                      opp.bookmarked
                        ? 'bg-[#F3F1FD] text-[#6657D9]'
                        : 'text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" fill={opp.bookmarked ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <h2 className="mt-2.5 text-base font-bold text-[#172033]">{opp.title}</h2>
                <p className="text-xs font-medium text-[#64748B]">{opp.organizer}</p>

                <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#6657D9]" />
                    Deadline: <strong className="text-[#172033]">{opp.deadline}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#6657D9]" />
                    {opp.mode} • {opp.location}
                  </span>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#64748B]">{opp.description}</p>
                <p className="mt-2 rounded-xl bg-[#F8FAFC] p-2.5 text-[11px] text-[#172033]">
                  <span className="font-semibold text-[#6657D9]">Why relevant: </span>
                  {match.reason}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-[11px] text-[#64748B]">{opp.eligibility}</span>
                <a
                  href={opp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary px-3 py-1.5 text-xs shrink-0"
                >
                  Explore Portal
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
