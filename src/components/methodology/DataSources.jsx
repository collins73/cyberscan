import React from 'react';
import { Database } from 'lucide-react';

const SOURCES = [
  { name: 'MITRE ATT&CK®', desc: 'Threat actor group profiles, technique definitions (T-numbers), and documented procedure examples. ATT&CK is the industry-standard knowledge base of adversary behavior, built from public incident reporting.' },
  { name: 'CVE / NVD', desc: 'Vulnerability identifiers, descriptions, and CVSS scoring from the National Vulnerability Database.' },
  { name: 'CWE', desc: 'The Common Weakness Enumeration taxonomy, which lets us map code-level findings to weakness classes.' },
  { name: 'Public advisories & incident reports', desc: 'CISA advisories and vendor threat research that document which groups use which techniques.' },
];

export default function DataSources() {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-2.5 mb-4">
        <Database className="w-5 h-5 text-cyan-400" />
        <h2 className="text-xl font-bold">Our Data Sources</h2>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">
        All threat actor intelligence used in DDC-AI-Cybersecurity comes from public, citable sources:
      </p>
      <div className="space-y-3">
        {SOURCES.map(s => (
          <div key={s.name} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <p className="text-cyan-400 font-semibold text-sm mb-1">{s.name}</p>
            <p className="text-slate-300 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
      <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4 mt-4 text-sm text-slate-300 leading-relaxed">
        We do not use classified, proprietary, or non-public threat intelligence. Every actor-to-technique
        association DDC-AI-Cybersecurity displays can be traced to a public MITRE ATT&CK group page or an equivalent
        public source, and our reports cite the relevant technique IDs so your team can verify the mapping independently.
      </div>
    </section>
  );
}