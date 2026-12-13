import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader2, Plus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import GuardrailRow from './GuardrailRow';
import GuardrailForm from './GuardrailForm';

export default function GuardrailList() {
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const { data: guardrails = [], isLoading } = useQuery({
    queryKey: ['guardrails'],
    queryFn: async () => (await base44.functions.invoke('getGuardrails', {})).data.guardrails,
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['guardrails'] });

  const update = async (id, data) => { await base44.entities.Guardrail.update(id, data); refresh(); };
  const remove = async (id) => { await base44.entities.Guardrail.delete(id); refresh(); };
  const create = async (data) => { await base44.entities.Guardrail.create(data); refresh(); };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-slate-400 flex-1">
          Enabled guardrails are applied to every check. When several match a threat, the strictest action wins.
        </p>
        <Button onClick={() => setFormOpen(true)} className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold">
          <Plus className="w-4 h-4" /> New guardrail
        </Button>
      </div>
      {isLoading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>
      ) : guardrails.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-10">No guardrails yet. Add one to start enforcing policies.</p>
      ) : (
        <div className="space-y-2">
          {guardrails.map((g) => <GuardrailRow key={g.id} guardrail={g} onUpdate={update} onDelete={remove} />)}
        </div>
      )}
      <GuardrailForm open={formOpen} onClose={() => setFormOpen(false)} onSave={create} />
    </div>
  );
}