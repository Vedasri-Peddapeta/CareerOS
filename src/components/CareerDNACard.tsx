import React, { useState } from 'react';
import { Dna, Info, Sparkles } from 'lucide-react';
import { CareerDNA } from '../types/career';

interface Props {
  dna: CareerDNA;
  goalTitle: string;
}

export const CareerDNACard: React.FC<Props> = ({ dna, goalTitle }) => {
  const [showMethod, setShowMethod] = useState(false);

  return (
    <div className="card-surface p-5 sm:p-6 bg-gradient-to-br from-white via-white to-[#F3F1FD]/60">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6657D9]/10 text-[#6657D9]">
            <Dna className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-[#172033]">Career DNA</h2>
              <span className="badge-lavender">
                <Sparkles className="h-3 w-3" />
                {dna.readinessLabel}
              </span>
            </div>
            <p className="text-xs text-[#64748B] mt-0.5">
              Target Track: <span className="font-medium text-[#172033]">{goalTitle}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-baseline justify-end gap-1">
              <span className="text-3xl font-extrabold tracking-tight text-[#6657D9]">
                {dna.overallScore}
              </span>
              <span className="text-xs font-semibold text-[#64748B]">/ 100</span>
            </div>
            <button
              type="button"
              onClick={() => setShowMethod((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#6657D9]"
            >
              <Info className="h-3 w-3" />
              {showMethod ? 'Hide formula' : 'How it’s calculated'}
            </button>
          </div>
        </div>
      </div>

      {showMethod && (
        <div className="mt-4 rounded-xl border border-[#8B7CF6]/30 bg-[#F5F3FF]/70 p-3 text-xs text-slate-700 leading-relaxed">
          {dna.methodologyNote}
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {dna.dimensions.map((dim) => (
          <div
            key={dim.key}
            className="rounded-xl border border-slate-200/80 bg-white/90 p-3"
            title={dim.explanation}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#172033] truncate pr-1">{dim.label}</span>
              <span className="font-bold text-[#6657D9]">{dim.score}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#6657D9] to-[#8B7CF6] transition-all duration-500"
                style={{ width: `${dim.score}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-[#64748B]">Weight: {dim.weight}%</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-emerald-700">Strengths:</span>
          {dna.strengths.map((s) => (
            <span
              key={s}
              className="rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-amber-700">Focus next:</span>
          {dna.focusAreas.map((f) => (
            <span
              key={f}
              className="rounded-lg bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
