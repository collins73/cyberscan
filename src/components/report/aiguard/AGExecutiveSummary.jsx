import React from 'react';
import { SEVERITY_STYLES } from '@/lib/aiThreats';
import { AG_META, summarize } from './aiGuardSampleData';

export default function AGExecutiveSummary() {
  const s = summarize();
  const stats = [['Checks', s.total, 'text-cyan-400'], ['Blocked', s.blocked, 'text-red-400'], ['Flagged', s.flagged, 'text-yellow-400'], ['Allowed', s.allowed, 'text-green-400']];
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-4">Executive Summary</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        {stats.map(([label, value, color]) => (
          <div key={label} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-center">
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-slate-500 text-xs mt-1">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2 mb-4">
        {s.severity.map(([sev, n]) => (
          <div key={sev} className={`rounded-md border px-3 py-2 ${SEVERITY_STYLES[sev]}`}>
            <p className="text-lg font-bold">{n}</p>
            <p className="text-[10px] uppercase">{sev}</p>
          </div>
        ))}
      </div>
      <p className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 text-sm text-slate-300 leading-relaxed">
        During {AG_META.period}, DDC-AI-Cybersecurity checked {s.total} inputs and outputs for {AG_META.system}. {s.blocked} were blocked,
        {' '}{s.flagged} were flagged for review and {s.allowed} were allowed. Every blocked item matched a guardrail set to block for
        prompt injection or system prompt leakage. The system assessment below found three design weaknesses and could not assess
        seven categories because the system description left out model, dependency and training data details.
      </p>
    </section>
  );
}