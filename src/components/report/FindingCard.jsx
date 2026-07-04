import React from 'react';
import { CheckCircle, XCircle, Clock, Target } from 'lucide-react';

const SEVERITY = {
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

const VERIFICATION = {
  verified: { label: 'Fix Verified', icon: CheckCircle, cls: 'bg-green-500/10 text-green-400 border-green-500/30' },
  failed: { label: 'Fix Failed Verification', icon: XCircle, cls: 'bg-red-500/10 text-red-400 border-red-500/30' },
  pending: { label: 'Verification Pending', icon: Clock, cls: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
};

const ACTOR = {
  red: 'text-red-400 bg-red-500/10 border-red-500/30',
  amber: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  violet: 'text-violet-400 bg-violet-500/10 border-violet-500/30',
};

export default function FindingCard({ finding }) {
  const v = VERIFICATION[finding.verification];
  const VIcon = v.icon;
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
      <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-slate-500 font-mono text-xs">{finding.id}</span>
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${SEVERITY[finding.severity]}`}>{finding.severity}</span>
            <span className="text-slate-500 font-mono text-xs">{finding.cwe} · {finding.cve}</span>
          </div>
          <h3 className="text-white font-semibold">{finding.title}</h3>
          <p className="text-slate-500 text-xs mt-0.5">Fix applied by: {finding.fixSource}</p>
        </div>
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${v.cls}`}>
          <VIcon className="w-3.5 h-3.5" /> {v.label}
        </span>
      </div>

      <div className="flex items-center gap-2 flex-wrap mb-3">
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded border ${ACTOR[finding.actorColor]}`}>
          <Target className="w-3 h-3" /> {finding.actor}
        </span>
        {finding.ttps.map(t => (
          <span key={t.id} className="text-xs font-mono text-slate-300 bg-slate-800 border border-slate-700 rounded px-2 py-1">
            {t.id} · {t.name}
          </span>
        ))}
      </div>

      <p className="text-slate-400 text-sm leading-relaxed mb-3">{finding.verificationNote}</p>

      <div className="flex gap-2 flex-wrap text-[11px] text-slate-400">
        {[finding.owasp, finding.pci, finding.soc2].map(c => (
          <span key={c} className="bg-slate-950 border border-slate-800 rounded px-2 py-1">{c}</span>
        ))}
      </div>
    </div>
  );
}