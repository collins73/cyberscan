import React, { useState } from 'react';
import { CalendarRange, Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import useMonthlyReport from '@/hooks/useMonthlyReport';
import { monthKeys, monthLabel } from '@/lib/monthlyReport';
import ProjectMonthCard from './ProjectMonthCard';

export default function MonthlyReport() {
  const months = monthKeys();
  const [monthKey, setMonthKey] = useState(months[months.length - 1]);
  const { data: projects = [], isLoading } = useMonthlyReport();

  return (
    <section className="rounded-2xl border border-cyan-500/20 bg-slate-900/40 p-6">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <CalendarRange className="w-5 h-5 text-cyan-400" />
        <div>
          <h3 className="text-lg font-bold text-white">Monthly Project Report</h3>
          <p className="text-sm text-slate-400">Vulnerabilities and security score per project, compared with the previous month</p>
        </div>
        <Select value={monthKey} onValueChange={setMonthKey}>
          <SelectTrigger className="ml-auto w-44 bg-slate-950 border-slate-700 text-slate-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[...months].reverse().map(k => (
              <SelectItem key={k} value={k}>{monthLabel(k)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="w-6 h-6 text-cyan-500 animate-spin" />
        </div>
      ) : projects.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-10">No completed scans in the last 6 months.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map(p => (
            <ProjectMonthCard key={p.id} project={p} monthKey={monthKey} />
          ))}
        </div>
      )}
    </section>
  );
}