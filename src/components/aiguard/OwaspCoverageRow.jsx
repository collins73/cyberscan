import React from 'react';
import Pill from './Pill';
import { MODE_LABELS, ACTION_STYLES } from '@/lib/aiThreats';

export default function OwaspCoverageRow({ category, guardrail, findings }) {
  return (
    <details className="group rounded-md border border-slate-800 bg-slate-950/60">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 px-3 py-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm text-slate-200"><span className="font-mono text-cyan-400">{category.id}</span> {category.name}</p>
          <p className="text-[11px] text-slate-500">{MODE_LABELS[category.mode]}</p>
        </div>
        {guardrail
          ? <Pill className={ACTION_STYLES[guardrail.action]}>On · {guardrail.action}</Pill>
          : <Pill className="text-slate-400 bg-slate-500/10 border-slate-600/40">Off</Pill>}
        <span className={`w-10 text-right text-sm font-bold ${findings ? 'text-orange-400' : 'text-slate-600'}`}>{findings}</span>
      </summary>
      <div className="border-t border-slate-800 px-3 py-2 text-xs text-slate-400">
        <p className="mb-1.5">{category.description}</p>
        <p className="text-slate-500 uppercase text-[10px] mb-1">Example indicators</p>
        <ul className="list-disc pl-4 space-y-0.5">
          {category.indicators.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </div>
    </details>
  );
}