import React from 'react';
import { ChevronRight } from 'lucide-react';
import Pill from './Pill';
import { FRAMEWORKS, THREAT_CATEGORIES, COVERAGE_STATUS, normalizeCategory } from '@/lib/aiThreats';

// Per-category result of a check or assessment: threat found, no threat found, or not assessed (with why).
export default function CoverageList({ coverage }) {
  if (!coverage?.length) return null;
  const byKey = Object.fromEntries(coverage.map((c) => [normalizeCategory(c.category), c]));
  const assessed = coverage.filter((c) => c.status !== 'not_assessed').length;

  return (
    <details className="group rounded-lg border border-slate-800 bg-slate-900/60">
      <summary className="flex cursor-pointer list-none items-center gap-2 p-4 text-sm text-slate-300">
        <ChevronRight className="w-4 h-4 text-slate-500 transition-transform group-open:rotate-90" />
        <span className="font-semibold text-white">OWASP coverage</span>
        <span className="text-slate-500">{assessed} of {coverage.length} categories assessed · {coverage.length - assessed} not assessed</span>
      </summary>
      <div className="grid gap-4 px-4 pb-4 md:grid-cols-2">
        {Object.entries(FRAMEWORKS).map(([fw, title]) => (
          <div key={fw}>
            <p className="text-xs uppercase text-slate-500 mb-2">{title}</p>
            <div className="space-y-1.5">
              {Object.values(THREAT_CATEGORIES).filter((c) => c.framework === fw).map((c) => {
                const r = byKey[c.id] || { status: 'not_assessed', reason: 'Not part of this run.' };
                const s = COVERAGE_STATUS[r.status] || COVERAGE_STATUS.not_assessed;
                return (
                  <div key={c.id} className="rounded-md border border-slate-800 bg-slate-950/60 px-3 py-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm text-slate-200"><span className="font-mono text-cyan-400">{c.id}</span> {c.name}</span>
                      <Pill className={`${s.cls} shrink-0`}>{s.label}{r.finding_count ? ` · ${r.finding_count}` : ''}</Pill>
                    </div>
                    {r.reason && <p className="text-xs text-slate-500 mt-1">{r.reason}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </details>
  );
}