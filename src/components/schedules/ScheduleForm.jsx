import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FREQUENCIES } from '@/lib/scheduleUtils';

const NO_PROJECT = 'none';

export default function ScheduleForm({ open, initial, saving, onClose, onSave }) {
  const [form, setForm] = useState(() => ({
    name: initial?.name || '', target: initial?.target || '', branch: initial?.branch || '',
    frequency: initial?.frequency === 'hourly' ? 'daily' : (initial?.frequency || 'daily'), project_id: initial?.project_id || NO_PROJECT,
  }));
  const { data: projects = [] } = useQuery({ queryKey: ['projects'], queryFn: () => base44.entities.Project.list('-created_date', 100) });
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }));
  const valid = form.name.trim() && /^(https:\/\/github\.com\/)?[^/\s]+\/[^/\s]+$/.test(form.target.trim());

  const submit = (e) => {
    e.preventDefault();
    const project = projects.find((p) => p.id === form.project_id);
    onSave({
      name: form.name.trim(), target: form.target.trim(), target_type: 'repository', branch: form.branch.trim(),
      frequency: form.frequency, project_id: project?.id || '', project_name: project?.name || '',
    });
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-slate-900 border-slate-700 text-white">
        <DialogHeader><DialogTitle>{initial ? 'Edit scheduled scan' : 'New scheduled scan'}</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div><Label>Name</Label><Input value={form.name} onChange={set('name')} placeholder="Nightly API scan" className="bg-slate-950 border-slate-700 mt-1" /></div>
          <div><Label>Repository</Label><Input value={form.target} onChange={set('target')} placeholder="https://github.com/owner/repo or owner/repo" className="bg-slate-950 border-slate-700 mt-1" /></div>
          <div><Label>Branch (optional)</Label><Input value={form.branch} onChange={set('branch')} placeholder="Leave empty for the default branch" className="bg-slate-950 border-slate-700 mt-1" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><Label>Frequency</Label>
              <Select value={form.frequency} onValueChange={set('frequency')}>
                <SelectTrigger className="bg-slate-950 border-slate-700 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{FREQUENCIES.map((f) => <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Project (optional)</Label>
              <Select value={form.project_id} onValueChange={set('project_id')}>
                <SelectTrigger className="bg-slate-950 border-slate-700 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value={NO_PROJECT}>No project</SelectItem>
                  {projects.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <p className="text-xs text-slate-400">Each run scans up to 30 files and uses AI credits. Public repositories can be scheduled by anyone; private repositories only by an admin.</p>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose} className="border-slate-700 text-slate-300 hover:bg-slate-800">Cancel</Button>
            <Button type="submit" disabled={!valid || saving} className="bg-cyan-500 text-black hover:bg-cyan-400">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save schedule
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}