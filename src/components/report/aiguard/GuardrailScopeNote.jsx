import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { SCOPE_NOTES } from './aiGuardSampleData';

export default function GuardrailScopeNote() {
  return (
    <section className="mb-10 bg-amber-500/5 border border-amber-500/20 rounded-xl p-5">
      <h2 className="flex items-center gap-2 text-lg font-bold text-amber-300 mb-3">
        <AlertTriangle className="w-5 h-5" /> What a guardrail decision does NOT mean
      </h2>
      <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
        {SCOPE_NOTES.map((n) => <li key={n}>{n}</li>)}
      </ul>
    </section>
  );
}