import React from 'react';
import { ShieldAlert, Cpu, Search, ClipboardCheck, Wrench } from 'lucide-react';
import Pill from './Pill';
import { categoryLabel, SEVERITY_STYLES, ACTION_STYLES } from '@/lib/aiThreats';

const DETECTORS = {
  ai: { icon: Cpu, label: 'AI analysis' },
  pattern: { icon: Search, label: 'Pattern match' },
  assessment: { icon: ClipboardCheck, label: 'System assessment' },
};
const LOCATIONS = { input: 'input', output: 'model output', system: 'system design' };
const ACTION_TEXT = { allow: 'allowed', flag: 'flagged', block: 'blocked' };

export default function FindingCard({ finding }) {
  const det = DETECTORS[finding.detector] || DETECTORS.ai;
  const DetIcon = det.icon;
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <ShieldAlert className="w-4 h-4 text-orange-400" />
        <span className="text-white font-semibold">{finding.title}</span>
        <Pill className="text-cyan-400 bg-cyan-500/10 border-cyan-500/30 normal-case">{categoryLabel(finding.owasp_id || finding.category)}</Pill>
        <Pill className={SEVERITY_STYLES[finding.severity]}>{finding.severity}</Pill>
        <Pill className={ACTION_STYLES[finding.action]}>{ACTION_TEXT[finding.action]}</Pill>
      </div>
      <p className="text-sm text-slate-300 mb-2">{finding.reasoning}</p>
      {finding.evidence && (
        <pre className="text-xs text-orange-300 bg-slate-900 border border-slate-800 rounded p-2 whitespace-pre-wrap break-words mb-2">{finding.evidence}</pre>
      )}
      {finding.mitigation && (
        <div className="flex gap-2 text-sm text-green-300 bg-green-950/20 border border-green-500/20 rounded p-2 mb-2">
          <Wrench className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{finding.mitigation}</span>
        </div>
      )}
      <div className="flex flex-wrap gap-4 text-xs text-slate-500">
        <span>In: {LOCATIONS[finding.location] || finding.location}</span>
        <span>Guardrail: <span className="text-slate-300">{finding.guardrail_name}</span></span>
        <span className="flex items-center gap-1"><DetIcon className="w-3 h-3" />{det.label}</span>
      </div>
    </div>
  );
}