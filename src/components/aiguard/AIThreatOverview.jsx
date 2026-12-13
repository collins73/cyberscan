import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Loader2, ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { SEVERITIES, SEVERITY_STYLES } from '@/lib/aiThreats';
import OwaspCoverage from './OwaspCoverage';

const toMap = (rows, key) => Object.fromEntries(rows.map((r) => [r[key], r.count]));

export default function AIThreatOverview() {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ['aiThreatOverview'],
    queryFn: async () => {
      const [verdicts, severities, assessments] = await Promise.all([
        base44.entities.AICheck.aggregate({ groupBy: 'verdict' }),
        base44.entities.AIFinding.aggregate({ groupBy: 'severity' }),
        base44.entities.AIAssessment.count({}),
      ]);
      return { verdicts: toMap(verdicts.rows, 'verdict'), severities: toMap(severities.rows, 'severity'), assessments };
    },
  });

  const v = data?.verdicts || {};
  const total = (v.blocked || 0) + (v.flagged || 0) + (v.allowed || 0);
  const stats = [['Checks', total, 'text-white'], ['Blocked', v.blocked || 0, 'text-red-400'], ['Flagged', v.flagged || 0, 'text-yellow-400'], ['Assessments', data?.assessments || 0, 'text-cyan-400']];

  return (
    <section className="rounded-2xl border border-cyan-500/20 bg-slate-900/40 p-6 space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-cyan-400" />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white">AI Guard Overview</h3>
          <p className="text-sm text-slate-400">Runtime checks and system assessments against the OWASP LLM and ML Top 10</p>
        </div>
        <button onClick={() => navigate('/AIGuard')} className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
          Open AI Guard <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      {isLoading ? (
        <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 content-start">
            {stats.map(([label, n, cls]) => (
              <div key={label} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                <p className={`text-2xl font-bold ${cls}`}>{n}</p>
                <p className="text-xs uppercase text-slate-500">{label}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2 content-start">
            {SEVERITIES.map((s) => (
              <div key={s} className={`rounded-md border px-3 py-2 ${SEVERITY_STYLES[s]}`}>
                <p className="text-lg font-bold">{data.severities[s] || 0}</p>
                <p className="text-[10px] uppercase">{s}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400 mb-3">OWASP coverage</h4>
        <OwaspCoverage />
      </div>
    </section>
  );
}