import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowLeft, Target, GitBranch, FlaskConical, AlertTriangle } from 'lucide-react';

const ACTORS = [
  {
    name: 'APT28', id: 'G0007', color: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
    desc: 'GRU-attributed group known for exploiting public-facing applications and credential access. Emulated TTPs include T1190 (Exploit Public-Facing Application) and T1071.001 (Web Protocols).',
  },
  {
    name: 'Lazarus Group', id: 'G0032', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    desc: 'DPRK-attributed group with extensive credential-harvesting and supply-chain tradecraft. Emulated TTPs include T1552.001 (Credentials In Files) and T1078.004 (Cloud Accounts).',
  },
  {
    name: 'FIN7', id: 'G0046', color: 'text-red-400 border-red-500/30 bg-red-500/10',
    desc: 'Financially motivated group targeting payment and e-commerce systems. Emulated TTPs include T1190, T1505.003 (Web Shell), and T1059.007 (JavaScript execution).',
  },
];

const MAPPINGS = [
  { ttp: 'T1190 — Exploit Public-Facing Application', classes: 'SQL Injection (CWE-89), SSRF (CWE-918), Insecure Deserialization (CWE-502)' },
  { ttp: 'T1552.001 — Credentials In Files', classes: 'Hardcoded Credentials (CWE-798)' },
  { ttp: 'T1059.007 — JavaScript Execution', classes: 'Cross-Site Scripting (CWE-79)' },
  { ttp: 'T1505.003 — Web Shell', classes: 'OS Command Injection (CWE-78), Unrestricted Upload (CWE-434)' },
  { ttp: 'T1078 — Valid Accounts', classes: 'Missing Authentication (CWE-306), Broken Access Control (CWE-284)' },
];

export default function Methodology() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <nav className="border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-sm">CodeGuard</span>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-14">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold mb-3">Adversary Emulation Methodology</h1>
          <p className="text-slate-400 leading-relaxed">
            How CodeGuard maps findings to real adversary tradecraft and what "verification" tests — written for security engineers who are right to be skeptical.
          </p>
        </header>

        {/* Threat actor profiles */}
        <section className="mb-10">
          <div className="flex items-center gap-2.5 mb-4">
            <Target className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold">Threat Actor Profiles</h2>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            Actor profiles are sourced entirely from public MITRE ATT&CK group data — the group-to-technique
            mappings published by MITRE, not proprietary intelligence. We emulate documented procedures; we do not claim insight into any group's current operations.
          </p>
          <div className="space-y-3">
            {ACTORS.map(a => (
              <div key={a.id} className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded border ${a.color}`}>{a.name}</span>
                  <span className="text-slate-500 font-mono text-xs">ATT&CK {a.id}</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TTP mapping */}
        <section className="mb-10">
          <div className="flex items-center gap-2.5 mb-4">
            <GitBranch className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold">How TTPs Map to Vulnerability Classes</h2>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            Each finding is classified by CWE. Each CWE class is associated with the ATT&CK techniques an adversary
            would use to exploit it, filtered to techniques documented in the emulated group's procedure examples.
            The mapping is deterministic — the same finding always maps to the same technique set.
          </p>
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-x-auto">
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500 text-left text-xs">
                  <th className="px-4 py-3 font-medium">ATT&CK Technique</th>
                  <th className="px-4 py-3 font-medium">Vulnerability Classes</th>
                </tr>
              </thead>
              <tbody>
                {MAPPINGS.map(m => (
                  <tr key={m.ttp} className="border-b border-slate-800/50 last:border-0">
                    <td className="px-4 py-3 font-mono text-cyan-400 text-xs whitespace-nowrap">{m.ttp}</td>
                    <td className="px-4 py-3 text-slate-300">{m.classes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Verification logic */}
        <section className="mb-10">
          <div className="flex items-center gap-2.5 mb-4">
            <FlaskConical className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold">Verification Test Logic</h2>
          </div>
          <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-5 mb-4 text-sm text-slate-300 leading-relaxed">
            <span className="text-cyan-400 font-semibold">Definition: </span>
            CodeGuard tests whether the remediated code path remains susceptible to the specific TTPs associated with the mapped CVE.
          </div>
          <ol className="space-y-3">
            {[
              'The original finding is classified by CWE and, where applicable, mapped to a known CVE class.',
              'The associated ATT&CK techniques are selected from the emulated actor\'s documented procedures.',
              'Attack-chain variants derived from those techniques — payload families, encoding variants, and bypass patterns — are evaluated against the remediated code path.',
              'The result is recorded per finding: verified (no tested variant reaches the vulnerable sink), failed (at least one variant does, with the specific variant documented), or pending.',
            ].map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        {/* Limitations */}
        <section>
          <div className="flex items-center gap-2.5 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-bold">Scope & Limitations</h2>
          </div>
          <ul className="space-y-2.5 bg-slate-900/60 border border-slate-800 rounded-xl p-5">
            {[
              'Verification covers the tested attack chains at the time of testing. It is not a penetration test, and it does not certify overall security.',
              'A "verified" result means no tested TTP variant succeeded against the remediated path — not that the code is immune to techniques outside the tested set.',
              'Novel exploitation techniques, runtime-environment issues, and business-logic flaws outside the mapped CWE class are out of scope for a given verification.',
            ].map(l => (
              <li key={l} className="flex gap-2.5 text-sm text-slate-400 leading-relaxed">
                <span className="text-amber-500 mt-1 flex-shrink-0">·</span> {l}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}