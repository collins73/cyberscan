import React from 'react';
import Pill from '@/components/aiguard/Pill';
import { ACTION_STYLES } from '@/lib/aiThreats';
import { GUARDRAILS } from './aiGuardSampleData';

export default function GuardrailConfigTable() {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-1">Guardrail Configuration</h2>
      <p className="text-slate-500 text-sm mb-4">All 20 default guardrails were enabled for the whole period. When several match, the strictest action wins.</p>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-slate-500 text-left text-xs">
              <th className="px-4 py-2 font-medium">Guardrail</th>
              <th className="px-4 py-2 font-medium">Category</th>
              <th className="px-4 py-2 font-medium">Applies to</th>
              <th className="px-4 py-2 font-medium">Severity</th>
              <th className="px-4 py-2 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {GUARDRAILS.map((g) => (
              <tr key={g.id} className="border-b border-slate-800/50 last:border-0">
                <td className="px-4 py-2 text-slate-200">{g.name}</td>
                <td className="px-4 py-2 font-mono text-cyan-300 text-xs">{g.id}</td>
                <td className="px-4 py-2 text-slate-400">{g.appliesTo}</td>
                <td className="px-4 py-2 text-slate-400 capitalize">{g.severity}</td>
                <td className="px-4 py-2"><Pill className={ACTION_STYLES[g.action]}>{g.action}</Pill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}