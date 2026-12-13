import React from 'react';
import { FolderGit2 } from 'lucide-react';
import { SEVERITIES, previousMonth } from '@/lib/monthlyReport';
import DeltaBadge from './DeltaBadge';
import ScoreSparkline from './ScoreSparkline';

const SEVERITY_STYLES = {
  critical: 'text-red-400 bg-red-500/10 border-red-500/30',
  high: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  low: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
};

export default function ProjectMonthCard({ project, monthKey }) {
  const m = project.months[monthKey];
  const prev = previousMonth(project, monthKey);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
      <div className="flex items-center gap-2 mb-4">
        <FolderGit2 className="w-4 h-4 text-cyan-400" />
        <h4 className="text-white font-semibold truncate">{project.name}</h4>
        <span className="ml-auto text-xs text-slate-500">{m?.scans || 0} scans</span>
      </div>

      {m?.scans ? (
        <>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs uppercase text-slate-500 mb-1">Avg security score</p>
              <p className="text-2xl font-bold text-white">{m.avgScore ?? '—'}</p>
              <DeltaBadge current={m.avgScore} previous={prev?.avgScore} />
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500 mb-1">Vulnerabilities</p>
              <p className="text-2xl font-bold text-white">{m.total}</p>
              <DeltaBadge current={m.total} previous={prev?.total} lowerIsBetter />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {SEVERITIES.map(s => (
              <div key={s} className={`rounded-md border px-2 py-1.5 text-center ${SEVERITY_STYLES[s]}`}>
                <p className="text-sm font-bold">{m[s]}</p>
                <p className="text-[10px] uppercase">{s}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="text-sm text-slate-500 mb-4">No scans this month.</p>
      )}

      <p className="text-xs uppercase text-slate-500">Score trend, last 6 months</p>
      <ScoreSparkline project={project} />
    </div>
  );
}