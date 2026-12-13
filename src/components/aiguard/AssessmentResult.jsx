import React from 'react';
import { ClipboardCheck } from 'lucide-react';
import FindingCard from './FindingCard';
import CoverageList from './CoverageList';
import Pill from './Pill';
import { SEVERITY_STYLES } from '@/lib/aiThreats';

export default function AssessmentResult({ assessment }) {
  const a = assessment;
  const total = a.coverage?.length || 20;
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4">
        <ClipboardCheck className="w-6 h-6 shrink-0 text-cyan-400" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-bold text-lg text-white">{a.system_name}</p>
            {a.highest_severity !== 'none' && <Pill className={SEVERITY_STYLES[a.highest_severity]}>highest {a.highest_severity}</Pill>}
          </div>
          <p className="text-sm text-slate-300">
            {a.finding_count} finding{a.finding_count === 1 ? '' : 's'} across {a.assessed_count} of {total} OWASP categories assessed.
            {a.assessed_count < total && ' Categories without enough detail are shown as not assessed.'}
          </p>
          {a.file_name && <p className="text-xs text-slate-500 mt-1">Document: {a.file_name}</p>}
        </div>
      </div>
      {(a.findings || []).map((f, i) => <FindingCard key={i} finding={f} />)}
      <CoverageList coverage={a.coverage} />
    </div>
  );
}