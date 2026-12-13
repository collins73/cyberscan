import React from 'react';
import { ShieldAlert, Cpu, Search as Regex } from 'lucide-react';
import Pill from './Pill';
import { categoryLabel, SEVERITY_STYLES, ACTION_STYLES } from '@/lib/aiThreats';

export default function FindingCard({ finding }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <ShieldAlert className="w-4 h-4 text-orange-400" />
        <span className="text-white font-semibold">{finding.title}</span>
        <Pill className="text-cyan-400 bg-cyan-500/10 border-cyan-500/30">{categoryLabel(finding.category)}</Pill>
        <Pill className={SEVERITY_STYLES[finding.severity]}>{finding.severity}</Pill>
        <Pill className={ACTION_STYLES[finding.action]}>{finding.action === 'allow' ? 'allowed' : finding.action === 'flag' ? 'flagged' : 'blocked'}</Pill>
      </div>
      <p className="text-sm text-slate-300 mb-2">{finding.reasoning}</p>
      {finding.evidence && (
        <pre className="text-xs text-orange-300 bg-slate-900 border border-slate-800 rounded p-2 whitespace-pre-wrap break-words mb-2">{finding.evidence}</pre>
      )}
      <div className="flex flex-wrap gap-4 text-xs text-slate-500">
        <span>In: {finding.location === 'output' ? 'model output' : 'input'}</span>
        <span>Guardrail: <span className="text-slate-300">{finding.guardrail_name}</span></span>
        <span className="flex items-center gap-1">
          {finding.detector === 'ai' ? <Cpu className="w-3 h-3" /> : <Regex className="w-3 h-3" />}
          {finding.detector === 'ai' ? 'AI analysis' : 'Pattern match'}
        </span>
      </div>
    </div>
  );
}