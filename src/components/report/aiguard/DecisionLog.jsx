import React from 'react';
import Pill from '@/components/aiguard/Pill';
import { ACTION_STYLES, SEVERITY_STYLES } from '@/lib/aiThreats';
import { DECISIONS } from './aiGuardSampleData';

export default function DecisionLog() {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-1">Decision Log</h2>
      <p className="text-slate-500 text-sm mb-4">Each runtime check with its source, evidence, OWASP category, the guardrail that triggered and the action taken.</p>
      <div className="space-y-3">
        {DECISIONS.map((d) => (
          <div key={d.time} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Pill className={ACTION_STYLES[d.action]}>{d.action}</Pill>
              {d.severity && <Pill className={SEVERITY_STYLES[d.severity]}>{d.severity}</Pill>}
              <span className="text-sm font-semibold text-white">{d.note}</span>
              <span className="ml-auto text-xs text-slate-500 font-mono">{d.time}</span>
            </div>
            <p className="text-xs text-slate-500 mb-2">Source: {d.source} · Location: {d.location}</p>
            <pre className="text-xs text-slate-300 bg-slate-950 border border-slate-800 rounded-md p-2 whitespace-pre-wrap font-mono mb-2">{d.evidence}</pre>
            <p className="text-xs text-slate-400">
              {d.category ? <>Category: <span className="text-cyan-300">{d.category}</span> · Guardrail: <span className="text-slate-200">{d.guardrail}</span></> : 'No enabled guardrail matched.'}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}