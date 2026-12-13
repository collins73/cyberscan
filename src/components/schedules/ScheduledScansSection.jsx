import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Calendar, Plus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import ScheduleCard from '@/components/schedules/ScheduleCard';
import ScheduleForm from '@/components/schedules/ScheduleForm';
import { nextRunFrom } from '@/lib/scheduleUtils';

export default function ScheduledScansSection({ scans }) {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // null = closed, {} = new, record = edit
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['scheduledScans'] });

  const save = useMutation({
    mutationFn: (data) => {
      if (!editing?.id) {
        // First run happens at the next hourly check
        return base44.entities.ScheduledScan.create({ ...data, enabled: true, next_run: new Date().toISOString() });
      }
      const patch = { ...data };
      if (data.frequency !== editing.frequency) {
        patch.next_run = editing.last_run ? nextRunFrom(data.frequency, editing.last_run) : new Date().toISOString();
      }
      return base44.entities.ScheduledScan.update(editing.id, patch);
    },
    onSuccess: () => { setEditing(null); refresh(); },
  });
  const toggle = useMutation({
    mutationFn: (s) => base44.entities.ScheduledScan.update(s.id, { enabled: !s.enabled }),
    onSuccess: refresh,
  });
  const remove = useMutation({
    mutationFn: (id) => base44.entities.ScheduledScan.delete(id),
    onSuccess: refresh,
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
        <h2 className="text-white font-bold text-lg flex items-center gap-2">
          <Calendar className="w-5 h-5 text-cyan-400" /> Scheduled Scans
        </h2>
        <Button onClick={() => setEditing({})} className="bg-cyan-500 text-black hover:bg-cyan-400 h-9">
          <Plus className="w-4 h-4" /> New schedule
        </Button>
      </div>
      {scans.length === 0 ? (
        <p className="text-slate-500 text-sm">No scheduled scans yet. Create one to scan a GitHub repository daily, weekly or monthly.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {scans.map((s) => (
            <ScheduleCard
              key={s.id}
              scan={s}
              onToggle={() => toggle.mutate(s)}
              onEdit={() => setEditing(s)}
              onDelete={() => window.confirm(`Delete the schedule "${s.name}"?`) && remove.mutate(s.id)}
            />
          ))}
        </div>
      )}
      <p className="text-slate-500 text-xs mt-2">Due schedules are checked every hour.</p>
      {editing && (
        <ScheduleForm open initial={editing.id ? editing : null} saving={save.isPending} onClose={() => setEditing(null)} onSave={(d) => save.mutate(d)} />
      )}
    </div>
  );
}