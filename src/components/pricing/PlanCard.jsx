import React from 'react';
import { Check } from 'lucide-react';

export default function PlanCard({ tier, isCurrent, children }) {
  return (
    <div className={`relative bg-slate-900/60 border rounded-2xl p-6 flex flex-col ${isCurrent ? 'border-green-500/60' : tier.accent} ${tier.highlighted ? 'md:-translate-y-2' : ''}`}>
      {isCurrent ? (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-wider text-black bg-green-400 rounded-full px-3 py-1">
          YOUR PLAN
        </span>
      ) : tier.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-wider text-black bg-cyan-400 rounded-full px-3 py-1">
          MOST POPULAR
        </span>
      )}
      <h3 className="text-lg font-bold mb-1">{tier.name}</h3>
      <p className="text-3xl font-extrabold mb-1">{tier.price}<span className="text-sm text-slate-500 font-normal">{tier.per}</span></p>
      <p className="text-cyan-400 text-sm mb-5">{tier.limit}</p>
      <ul className="space-y-2 mb-6 flex-1">
        {tier.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
            <Check className="w-4 h-4 text-green-400 flex-shrink-0" /> {f}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}