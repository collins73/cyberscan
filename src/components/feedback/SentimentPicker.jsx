import React from 'react';
import { ThumbsUp, ThumbsDown, Meh } from 'lucide-react';

export const SENTIMENTS = [
  { value: 'good', label: 'Good', icon: ThumbsUp, active: 'border-green-500 bg-green-500/15 text-green-400' },
  { value: 'bad', label: 'Bad', icon: ThumbsDown, active: 'border-red-500 bg-red-500/15 text-red-400' },
  { value: 'indifferent', label: 'Indifferent', icon: Meh, active: 'border-slate-400 bg-slate-500/15 text-slate-200' },
];

export default function SentimentPicker({ value, onChange }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {SENTIMENTS.map(({ value: v, label, icon: Icon, active }) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-lg border text-xs font-medium transition-colors ${
            value === v ? active : 'border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'
          }`}
        >
          <Icon className="w-4 h-4" /> {label}
        </button>
      ))}
    </div>
  );
}