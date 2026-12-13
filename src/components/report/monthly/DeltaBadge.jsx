import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

// lowerIsBetter: a drop counts as an improvement (e.g. vulnerability counts)
export default function DeltaBadge({ current, previous, lowerIsBetter = false }) {
  if (current == null || previous == null) {
    return <span className="text-xs text-slate-500">no prior data</span>;
  }
  const diff = current - previous;
  if (diff === 0) {
    return (
      <span className="inline-flex items-center gap-0.5 text-xs text-slate-400">
        <Minus className="w-3 h-3" /> no change
      </span>
    );
  }
  const good = lowerIsBetter ? diff < 0 : diff > 0;
  const Icon = diff > 0 ? ArrowUp : ArrowDown;
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${good ? 'text-green-400' : 'text-red-400'}`}>
      <Icon className="w-3 h-3" />
      {Math.abs(diff)} vs prior
    </span>
  );
}