import React from 'react';
import { FRAMEWORKS, MODE_LABELS, categoriesFor } from '@/lib/aiThreats';

const MODE_CLS = { runtime: 'text-cyan-300', assessment: 'text-purple-300', both: 'text-emerald-300' };

export default function OwaspCoverageTable() {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-1">OWASP Coverage</h2>
      <p className="text-slate-500 text-sm mb-4">How each category is covered, matching the OWASP Coverage tab in AI Guard.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {Object.entries(FRAMEWORKS).map(([key, label]) => (
          <div key={key} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">{label}</h3>
            <div className="space-y-1.5">
              {categoriesFor(key).map((c) => (
                <div key={c.id} className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-slate-500 w-11">{c.id}</span>
                  <span className="flex-1 text-slate-300">{c.name}</span>
                  <span className={MODE_CLS[c.mode]}>{MODE_LABELS[c.mode]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}