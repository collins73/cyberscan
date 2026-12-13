import React from 'react';
import { AlertTriangle } from 'lucide-react';

const LIMITS = [
  { label: 'Verification is static-analysis-based.', desc: 'DDC-AI-Cybersecurity does not currently execute live exploits against your running application. "Verified" means the remediated code no longer exhibits the analyzable weakness conditions enabling the mapped techniques — it is not a penetration test, and it does not replace one.' },
  { label: 'Verification is scoped to the mapped techniques.', desc: "It does not assert your application is free of vulnerabilities, immune to the named threat actor, or secure in any absolute sense. No tool can honestly claim that, and we won't." },
  { label: 'Coverage is bounded by detection.', desc: 'DDC-AI-Cybersecurity can only verify fixes for weakness classes it can detect. Runtime misconfigurations, business logic abuse, and environment-level issues are outside static analysis scope.' },
  { label: 'Threat actor mappings are documentation, not attribution.', desc: 'They describe documented adversary capability relevant to your finding — not activity against your organization.' },
];

export default function ScopeLimits() {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-2.5 mb-4">
        <AlertTriangle className="w-5 h-5 text-amber-400" />
        <h2 className="text-xl font-bold">What Verification Does Not Mean</h2>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">
        We scope our claims deliberately, and we ask you to hold us to this:
      </p>
      <ul className="space-y-3 bg-slate-900/60 border border-slate-800 rounded-xl p-5">
        {LIMITS.map(l => (
          <li key={l.label} className="flex gap-2.5 text-sm leading-relaxed">
            <span className="text-amber-500 mt-1 flex-shrink-0">·</span>
            <span className="text-slate-400"><span className="font-semibold text-slate-200">{l.label}</span> {l.desc}</span>
          </li>
        ))}
      </ul>
      <p className="text-slate-400 text-sm leading-relaxed mt-4">
        If you find a case where a "Verified" finding remains exploitable within our stated scope, we want to know.
        Responsible disclosure reports go to{' '}
        <a href="mailto:collinsd73@gmail.com" className="text-cyan-400 hover:underline">collinsd73@gmail.com</a>{' '}
        and we credit reporters who consent.
      </p>
    </section>
  );
}