import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { THREAT_CATEGORIES, SEVERITIES, ACTIONS } from '@/lib/aiThreats';

const EMPTY = { name: '', category: 'LLM01', applies_to: 'both', severity: 'high', action: 'flag', description: '', enabled: true };

function Field({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-xs uppercase text-slate-400 mb-1 block">{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="bg-slate-950 border-slate-700 text-slate-200"><SelectValue /></SelectTrigger>
        <SelectContent>{options.map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );
}

export default function GuardrailForm({ open, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    setSaving(true);
    await onSave(form);
    setSaving(false);
    setForm(EMPTY);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-slate-900 border-slate-700 text-white">
        <DialogHeader><DialogTitle>New guardrail</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div>
            <label className="text-xs uppercase text-slate-400 mb-1 block">Name</label>
            <Input value={form.name} onChange={(e) => set('name')(e.target.value)} placeholder="e.g. Block jailbreaks in support chat" className="bg-slate-950 border-slate-700 text-slate-200" />
          </div>
          <Field label="Threat category" value={form.category} onChange={set('category')} options={Object.values(THREAT_CATEGORIES).map((c) => [c.id, `${c.id} ${c.name}`])} />
          <div className="grid grid-cols-3 gap-3">
            <Field label="Applies to" value={form.applies_to} onChange={set('applies_to')} options={[['input', 'Input'], ['output', 'Output'], ['both', 'Both'], ['system', 'System']]} />
            <Field label="Severity" value={form.severity} onChange={set('severity')} options={SEVERITIES.map((s) => [s, s])} />
            <Field label="Action" value={form.action} onChange={set('action')} options={ACTIONS.map((a) => [a, a])} />
          </div>
          <div>
            <label className="text-xs uppercase text-slate-400 mb-1 block">Description (optional)</label>
            <Input value={form.description} onChange={(e) => set('description')(e.target.value)} className="bg-slate-950 border-slate-700 text-slate-200" />
          </div>
          <Button onClick={save} disabled={saving || !form.name.trim()} className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold">
            {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save guardrail
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}