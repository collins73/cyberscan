import React from 'react';

export default function Code({ children }) {
  return (
    <code className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-mono text-[0.85em] whitespace-nowrap">
      {children}
    </code>
  );
}