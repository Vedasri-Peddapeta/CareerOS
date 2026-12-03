import React from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { CheckCircle2, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import { CareerGapRadarData } from '../types/career';

interface Props {
  data: CareerGapRadarData;
  compact?: boolean;
  onActionClick?: () => void;
}

export const CareerGapRadarChart: React.FC<Props> = ({
  data,
  compact = false,
  onActionClick,
}) => {
  return (
    <div className="flex flex-col gap-4 min-w-0">
      <div className={compact ? 'h-56 w-full min-w-0' : 'h-72 w-full min-w-0'}>
        <ResponsiveContainer width="100%" height="100%" minHeight={200}>
          <RadarChart cx="50%" cy="50%" outerRadius={compact ? '68%' : '74%'} data={data.radarPoints}>
            <PolarGrid stroke="#E2E8F0" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fill: '#475569', fontSize: compact ? 10 : 11, fontWeight: 500 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />
            <Radar
              name="Target Role Benchmark"
              dataKey="target"
              stroke="#8B7CF6"
              strokeDasharray="4 4"
              fill="#8B7CF6"
              fillOpacity={0.1}
            />
            <Radar
              name="Your Current Readiness"
              dataKey="current"
              stroke="#6657D9"
              strokeWidth={2.5}
              fill="#6657D9"
              fillOpacity={0.28}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
                fontSize: '12px',
                boxShadow: '0 6px 20px rgba(23,32,51,0.08)',
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Existing ({data.existingSkills.length})
          </div>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            {data.existingSkills.length
              ? data.existingSkills.map((s) => s.name).join(', ')
              : 'Add known skills in Learn'}
          </p>
        </div>

        <div className="rounded-xl border border-indigo-200/70 bg-[#F3F1FD]/60 p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6657D9]">
            <Clock className="h-3.5 w-3.5" />
            In Progress ({data.inProgressSkills.length})
          </div>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            {data.inProgressSkills.length
              ? data.inProgressSkills.map((s) => s.name).join(', ')
              : 'None active yet'}
          </p>
        </div>

        <div className="rounded-xl border border-amber-200/70 bg-amber-50/60 p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <AlertCircle className="h-3.5 w-3.5" />
            Missing ({data.missingSkills.length})
          </div>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            {data.missingSkills.length
              ? data.missingSkills.join(', ')
              : 'All target skills covered!'}
          </p>
        </div>
      </div>

      {!compact && data.recommendedActions.length > 0 && (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Recommended Next Actions
          </p>
          <ul className="mt-2 space-y-1.5">
            {data.recommendedActions.map((act, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-[#172033]">
                <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6657D9]" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
          {onActionClick && (
            <button
              type="button"
              onClick={onActionClick}
              className="mt-3 text-xs font-semibold text-[#6657D9] hover:underline"
            >
              Open Learn & Upskill to close gaps →
            </button>
          )}
        </div>
      )}
    </div>
  );
};
