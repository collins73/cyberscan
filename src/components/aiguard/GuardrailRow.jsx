import React from 'react';
import { Trash2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categoryLabel, SEVERITIES, ACTIONS, SEVERITY_STYLES, ACTION_STYLES } from '@/lib/aiThreats';

function InlineSelect({ value, options, onChange, className }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={`h-8 w-28 border text-xs uppercase font-semibold ${className}`}><SelectValue /></SelectTrigger>
      <SelectContent>{options.map((o) => <SelectItem key={o} value={o} className="uppercase text-xs">{o}</SelectItem>)}</SelectContent>
    </Select>
  );
}

export default function GuardrailRow({ guardrail, onUpdate, onDelete }) {
  const g = guardrail;
  return (
    <div className={`flex flex-wrap items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4 ${g.enabled === false ? 'opacity-60' : ''}`}>
      <Switch checked={g.enabled !== false} onCheckedChange={(v) => onUpdate(g.id, { enabled: v })} />
      <div className="min-w-0 flex-1">
        <p className="text-white font-semibold truncate">{g.name}</p>
        <p className="text-xs text-slate-500">
          <span className="font-mono text-cyan-400">{categoryLabel(g.category)}</span> · applies to {g.applies_to === 'system' ? 'system design' : g.applies_to || 'both'}{g.description ? ` · ${g.description}` : ''}
        </p>
      </div>
      <InlineSelect value={g.severity} options={SEVERITIES} onChange={(v) => onUpdate(g.id, { severity: v })} className={SEVERITY_STYLES[g.severity]} />
      <InlineSelect value={g.action} options={ACTIONS} onChange={(v) => onUpdate(g.id, { action: v })} className={ACTION_STYLES[g.action]} />
      <button onClick={() => onDelete(g.id)} className="p-2 text-slate-500 hover:text-red-400" aria-label="Delete guardrail">
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}