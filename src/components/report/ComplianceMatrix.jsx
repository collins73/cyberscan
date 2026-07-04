import React from 'react';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

const STATUS_ICON = {
  verified: <CheckCircle className="w-4 h-4 text-green-400" />,
  failed: <XCircle className="w-4 h-4 text-red-400" />,
  pending: <Clock className="w-4 h-4 text-amber-400" />,
};

export default function ComplianceMatrix({ findings }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-4">Compliance Mapping</h2>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-slate-800 text-slate-500 text-left text-xs">
              <th className="px-4 py-3 font-medium">Finding</th>
              <th className="px-4 py-3 font-medium">OWASP Top 10</th>
              <th className="px-4 py-3 font-medium">PCI DSS</th>
              <th className="px-4 py-3 font-medium">SOC 2 Control</th>
              <th className="px-4 py-3 font-medium">Fix Status</th>
            </tr>
          </thead>
          <tbody>
            {findings.map(f => (
              <tr key={f.id} className="border-b border-slate-800/50 last:border-0">
                <td className="px-4 py-3 font-mono text-cyan-400 text-xs">{f.id}</td>
                <td className="px-4 py-3 text-slate-300">{f.owasp}</td>
                <td className="px-4 py-3 text-slate-300">{f.pci}</td>
                <td className="px-4 py-3 text-slate-300">{f.soc2}</td>
                <td className="px-4 py-3">{STATUS_ICON[f.verification]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}