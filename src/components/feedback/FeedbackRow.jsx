import React from 'react';
import { format } from 'date-fns';
import { SENTIMENTS } from './SentimentPicker';

export default function FeedbackRow({ item }) {
  const s = SENTIMENTS.find((x) => x.value === item.sentiment) || SENTIMENTS[2];
  const Icon = s.icon;
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium ${s.active}`}>
          <Icon className="w-3 h-3" /> {s.label}
        </span>
        <span className="text-xs text-slate-500">{format(new Date(item.created_date), 'MMM d, yyyy h:mm a')}</span>
        <span className="text-xs text-cyan-400 font-mono">{item.page_path || '—'}</span>
      </div>
      <p className="text-sm text-slate-200 whitespace-pre-wrap break-words">
        {item.comment || <span className="text-slate-500 italic">No comment</span>}
      </p>
      {(item.name || item.email) && (
        <p className="mt-2 text-xs text-slate-400 break-all">{[item.name, item.email].filter(Boolean).join(' · ')}</p>
      )}
    </div>
  );
}