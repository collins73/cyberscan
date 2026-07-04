import React from 'react';
import { CheckCircle, XCircle, Clock, ShieldAlert } from 'lucide-react';

export default function ExecutiveSummary({ findings }) {
  const verified = findings.filter(f => f.verification === 'verified').length;
  const failed = findings.filter(f => f.verification === 'failed').length;
  const pending = findings.filter(f => f.verification === 'pending').length;

  const stats = [
    { label: 'Findings Assessed', value: findings.length, icon: ShieldAlert, color: 'text-cyan-400' },
    { label: 'Fixes Verified', value: verified, icon: CheckCircle, color: 'text-green-400' },
    { label: 'Fixes Failed Verification', value: failed, icon: XCircle, color: 'text-red-400' },
    { label: 'Verification Pending', value: pending, icon: Clock, color: 'text-amber-400' },
  ];

  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-4">Executive Summary</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-center">
            <Icon className={`w-5 h-5 mx-auto mb-2 ${color}`} />
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-slate-500 text-xs mt-1">{label}</p>
          </div>
        ))}
      </div>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 text-sm text-slate-300 leading-relaxed">
        Four remediated findings in <span className="font-mono text-cyan-400">acme-corp/payments-service</span> were
        assessed against attack chains mapped to FIN7, Lazarus Group, and APT28 TTPs. Two fixes held under all tested
        chains. One fix (SSRF, CG-0161) failed verification against a DNS-rebinding variant and requires the proposed
        hardening change before deployment. One verification is pending. Compliance mappings for OWASP Top 10, PCI DSS,
        and SOC 2 are included for each finding.
      </div>
    </section>
  );
}