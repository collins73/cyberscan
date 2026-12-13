import React from 'react';
import { ShieldCheck, ShieldX, ShieldAlert } from 'lucide-react';
import FindingCard from './FindingCard';
import CoverageList from './CoverageList';
import { VERDICT_STYLES } from '@/lib/aiThreats';

const VERDICT_INFO = {
  blocked: { icon: ShieldX, title: 'Blocked', text: 'A guardrail set to block was triggered. This content should not reach the model or the user.' },
  flagged: { icon: ShieldAlert, title: 'Flagged', text: 'Threats were detected and flagged for review. The content was not blocked.' },
  allowed: { icon: ShieldCheck, title: 'Allowed', text: 'No active guardrail blocked or flagged this content.' },
};

export default function CheckResult({ check }) {
  const info = VERDICT_INFO[check.verdict];
  const Icon = info.icon;
  return (
    <div className="space-y-3">
      <div className={`flex items-start gap-3 rounded-xl border p-4 ${VERDICT_STYLES[check.verdict]}`}>
        <Icon className="w-6 h-6 shrink-0" />
        <div>
          <p className="font-bold text-lg">{info.title}</p>
          <p className="text-sm text-slate-300">{info.text}</p>
          <p className="text-xs text-slate-500 mt-1">
            {check.finding_count} finding{check.finding_count === 1 ? '' : 's'}
            {check.highest_severity !== 'none' && ` · highest severity ${check.highest_severity}`}
            {check.duration != null && ` · ${check.duration}s`}
          </p>
        </div>
      </div>
      {(check.findings || []).map((f, i) => <FindingCard key={i} finding={f} />)}
      <CoverageList coverage={check.coverage} />
    </div>
  );
}