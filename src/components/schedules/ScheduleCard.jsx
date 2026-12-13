import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';

const STATUS = {
  running: 'text-blue-400', completed: 'text-green-400', failed: 'text-red-400',
};

export default function ScheduleCard({ scan, onToggle, onEdit, onDelete }) {
  return (
    <Card className={`bg-slate-900/60 border ${scan.enabled ? 'border-cyan-500/20' : 'border-slate-800 opacity-60'}`}>
      <CardContent className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-white font-semibold text-sm truncate">{scan.name}</h3>
            <p className="text-slate-500 text-xs truncate mt-0.5">{scan.target}{scan.branch ? ` @ ${scan.branch}` : ''}</p>
            {scan.project_name && <p className="text-slate-500 text-xs truncate">Project: {scan.project_name}</p>}
          </div>
          <Badge className={scan.enabled ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs' : 'bg-slate-700 text-slate-400 text-xs'}>
            {scan.enabled ? scan.frequency : 'paused'}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
          <span>Last run: {scan.last_run ? new Date(scan.last_run).toLocaleString() : 'never'}</span>
          {scan.enabled && scan.next_run && <span>Next: {new Date(scan.next_run).toLocaleString()}</span>}
          <span>{scan.total_runs || 0} runs</span>
          <span className={scan.last_vuln_count > 0 ? 'text-orange-400' : ''}>{scan.last_vuln_count || 0} issues</span>
          {scan.last_score != null && <span>Score {scan.last_score}</span>}
        </div>
        {scan.last_status && (
          <p className={`text-xs ${STATUS[scan.last_status]}`}>
            {scan.last_status}{scan.last_message ? `: ${scan.last_message}` : ''}
          </p>
        )}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <Switch checked={!!scan.enabled} onCheckedChange={onToggle} /> {scan.enabled ? 'Active' : 'Paused'}
          </label>
          <div className="flex gap-1">
            <button onClick={onEdit} aria-label="Edit schedule" className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800"><Pencil className="w-4 h-4" /></button>
            <button onClick={onDelete} aria-label="Delete schedule" className="p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-slate-800"><Trash2 className="w-4 h-4" /></button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}