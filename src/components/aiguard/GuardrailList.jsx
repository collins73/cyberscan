import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Loader2, Plus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import useGuardrails from '@/hooks/useGuardrails';
import { THREAT_CATEGORIES, categoryOrder } from '@/lib/aiThreats';
import GuardrailRow from './GuardrailRow';
import GuardrailForm from './GuardrailForm';

const FILTERS = [['all', 'All'], ['LLM', 'LLM Top 10'], ['ML', 'ML Top 10']];

export default function GuardrailList() {
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [framework, setFramework] = useState('all');
  const { data: guardrails = [], isLoading } = useGuardrails();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['guardrails'] });

  const update = async (id, data) => { await base44.entities.Guardrail.update(id, data); refresh(); };
  const remove = async (id) => { await base44.entities.Guardrail.delete(id); refresh(); };
  const create = async (data) => { await base44.entities.Guardrail.create(data); refresh(); };

  const shown = guardrails
    .filter((g) => framework === 'all' || THREAT_CATEGORIES[g.category]?.framework === framework)
    .sort((a, b) => categoryOrder(a.category) - categoryOrder(b.category));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-slate-400 flex-1 min-w-[240px]">
          Enabled guardrails are applied to every check and assessment. When several match a threat, the strictest action wins.
        </p>
        <Button onClick={() => setFormOpen(true)} className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold">
          <Plus className="w-4 h-4" /> New guardrail
        </Button>
      </div>
      <div className="flex gap-2">
        {FILTERS.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFramework(key)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${framework === key ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400' : 'border-slate-700 text-slate-400 hover:text-slate-200'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {isLoading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>
      ) : shown.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-10">No guardrails here yet. Add one to start enforcing policies.</p>
      ) : (
        <div className="space-y-2">
          {shown.map((g) => <GuardrailRow key={g.id} guardrail={g} onUpdate={update} onDelete={remove} />)}
        </div>
      )}
      <GuardrailForm open={formOpen} onClose={() => setFormOpen(false)} onSave={create} />
    </div>
  );
}