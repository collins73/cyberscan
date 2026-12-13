import React from 'react';
import { ChevronRight, AlertTriangle } from 'lucide-react';

export default function ManualBlocks({ content }) {
  return content.map((block, i) => {
    if (block.type === 'para') return <p key={i} className="text-slate-300 leading-relaxed mb-3">{block.text}</p>;
    if (block.type === 'heading') return <h4 key={i} className="text-white font-semibold mt-5 mb-2">{block.text}</h4>;
    if (block.type === 'list') {
      return (
        <ul key={i} className="space-y-1.5 mb-3">
          {block.items.map((item, j) => (
            <li key={j} className="flex items-start gap-2 text-slate-300">
              <ChevronRight className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    }
    if (block.type === 'steps') {
      return (
        <ol key={i} className="space-y-2 mb-3">
          {block.items.map((item, j) => (
            <li key={j} className="flex items-start gap-3 text-slate-300">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold flex items-center justify-center mt-0.5">{j + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    }
    if (block.type === 'note') {
      return (
        <div key={i} className="flex items-start gap-2 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 mb-3 text-sm text-amber-300">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{block.text}</span>
        </div>
      );
    }
    return null;
  });
}