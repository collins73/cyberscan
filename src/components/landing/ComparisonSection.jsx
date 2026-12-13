import React from 'react';
import { motion } from 'framer-motion';
import { Check, Minus, ShieldCheck } from 'lucide-react';

const ROWS = [
  { label: 'Finds vulnerabilities', ghas: true, snyk: true, codeguard: true },
  { label: 'Suggests fixes', ghas: true, snyk: true, codeguard: true },
  { label: 'Maps findings to named threat actors targeting your industry', ghas: false, snyk: false, codeguard: true },
  { label: 'Verifies the fix defeats the mapped attack chain', ghas: false, snyk: false, codeguard: true },
  { label: 'Generates audit-ready evidence for SOC 2 / PCI DSS / vendor security reviews', ghas: false, snyk: false, codeguard: true },
];

const Cell = ({ yes }) => (
  <td className="px-4 py-4 text-center">
    {yes
      ? <Check className="w-5 h-5 text-emerald-400 mx-auto" />
      : <Minus className="w-5 h-5 text-slate-600 mx-auto" />}
  </td>
);

export default function ComparisonSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-1.5 text-cyan-400 text-sm mb-5">
            <ShieldCheck className="w-4 h-4" /> Complementary, Not a Replacement
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Detection is solved. Verification isn't.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Tools like GitHub Advanced Security and Snyk are excellent at finding and fixing vulnerabilities —
            run DDC-AI-Cybersecurity alongside what you already have to verify the fixes hold and produce the evidence.
          </p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs">
                <th className="px-4 py-4 text-left font-medium w-2/5">Capability</th>
                <th className="px-4 py-4 text-center font-medium">GitHub Advanced Security<br />+ Copilot Autofix</th>
                <th className="px-4 py-4 text-center font-medium">Snyk</th>
                <th className="px-4 py-4 text-center font-semibold text-cyan-400 bg-cyan-500/5">DDC-AI-Cybersecurity</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(row => (
                <tr key={row.label} className="border-b border-slate-800/50 last:border-0">
                  <td className="px-4 py-4 text-slate-300 leading-snug">{row.label}</td>
                  <Cell yes={row.ghas} />
                  <Cell yes={row.snyk} />
                  <td className="px-4 py-4 text-center bg-cyan-500/5">
                    {row.codeguard
                      ? <Check className="w-5 h-5 text-cyan-400 mx-auto" />
                      : <Minus className="w-5 h-5 text-slate-600 mx-auto" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-slate-600 text-xs text-center mt-4">
          Capability comparison reflects each product's publicly documented core focus as of this writing — all three are strong tools that solve different problems.
        </p>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto mt-12 bg-slate-900/60 border border-slate-800 rounded-xl p-6">
          <h3 className="font-bold text-white mb-3">"We already use Copilot Autofix — why DDC-AI-Cybersecurity?"</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Keep using it — it's great at generating fixes fast. DDC-AI-Cybersecurity answers the question Autofix doesn't:
            did that fix actually defeat the attack chain a real adversary would use? You get verification
            evidence you can hand to an auditor, mapped to the threat actors targeting your industry.
          </p>
        </div>
      </motion.div>
    </section>
  );
}