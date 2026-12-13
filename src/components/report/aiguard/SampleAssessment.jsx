import React from 'react';
import Pill from '@/components/aiguard/Pill';
import { SEVERITY_STYLES, COVERAGE_STATUS } from '@/lib/aiThreats';
import { ASSESSMENT, AG_META } from './aiGuardSampleData';

export default function SampleAssessment() {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-1">System Assessment</h2>
      <p className="text-slate-500 text-sm mb-4">
        {AG_META.system}. Details provided: {ASSESSMENT.provided.join(', ')}. {ASSESSMENT.assessed} of 20 categories had a basis to assess.
      </p>
      <div className="space-y-3 mb-5">
        {ASSESSMENT.findings.map((f) => (
          <div key={f.title} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Pill className={SEVERITY_STYLES[f.severity]}>{f.severity}</Pill>
              <span className="text-sm font-semibold text-white">{f.title}</span>
              <span className="text-xs text-cyan-300 ml-auto">{f.category}</span>
            </div>
            <p className="text-xs text-slate-400 mb-1">Evidence: {f.evidence}</p>
            <p className="text-xs text-slate-300">Mitigation: {f.mitigation}</p>
          </div>
        ))}
      </div>
      <h3 className="text-sm font-semibold text-white mb-2">Not assessed</h3>
      <div className="space-y-2">
        {ASSESSMENT.notAssessed.map((n) => (
          <div key={n.category} className="flex flex-wrap items-start gap-2 text-xs bg-slate-900/40 border border-slate-800 rounded-lg p-3">
            <Pill className={COVERAGE_STATUS.not_assessed.cls}>{COVERAGE_STATUS.not_assessed.label}</Pill>
            <span className="text-slate-200">{n.category}</span>
            <span className="text-slate-500 w-full">{n.reason}</span>
          </div>
        ))}
      </div>
    </section>
  );
}