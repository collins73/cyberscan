import React from 'react';
import { Star } from 'lucide-react';

export default function SDVOSBBadge({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 rounded-full px-3 py-1 text-amber-400 text-xs font-semibold ${className}`}>
      <Star className="w-3.5 h-3.5" /> SDVOSB — Veteran-Owned &amp; Operated
    </span>
  );
}