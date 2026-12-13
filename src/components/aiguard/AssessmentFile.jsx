import React from 'react';
import { Paperclip, X } from 'lucide-react';

// Optional document describing the AI system: PDFs are uploaded, text files are read in the browser.
export default function AssessmentFile({ file, onChange }) {
  return (
    <div>
      <label className="text-xs uppercase text-slate-400 mb-1.5 block">Architecture or design document (optional)</label>
      {file ? (
        <div className="flex items-center gap-2 rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-300">
          <Paperclip className="w-4 h-4 text-cyan-400" />
          <span className="flex-1 truncate">{file.name}</span>
          <button onClick={() => onChange(null)} className="text-slate-500 hover:text-red-400" aria-label="Remove file"><X className="w-4 h-4" /></button>
        </div>
      ) : (
        <label className="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-slate-700 bg-slate-950 px-3 py-3 text-sm text-slate-500 hover:border-cyan-500/40">
          <Paperclip className="w-4 h-4" /> PDF, TXT, MD, JSON, YAML or CSV (max 10 MB)
          <input type="file" accept=".pdf,.txt,.md,.json,.yaml,.yml,.csv" className="hidden" onChange={(e) => onChange(e.target.files?.[0] || null)} />
        </label>
      )}
    </div>
  );
}