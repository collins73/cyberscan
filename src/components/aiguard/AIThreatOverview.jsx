import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Loader2, ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { THREAT_CATEGORIES, categoryLabel, SEVERITIES, SEVERITY_STYLES } from '@/lib/aiThreats';

const toMap = (rows, key) => Object.fromEntries(rows.map((r) => [r[key], r.count]));

export default function AIThreatOverview() {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ['aiThreatOverview'],
    queryFn: async () => {
      const [verdicts, categories, severities] = await Promise.all([
        base44.entities.AICheck.aggregate({ groupBy: 'verdict' }),
        base44.entities.AIFinding.aggregate({ groupBy: 'category' }),
        base44.entities.AIFinding.aggregate({ groupBy: 'severity' }),
      ]);
      return { verdicts: toMap(verdicts.rows, 'verdict'), categories: toMap(categories.rows, 'category'), severities: toMap(severities.rows, 'severity') };
    },
  });

  const v = data?.verdicts || {};
  const total = (v.blocked || 0) + (v.flagged || 0) + (v.allowed || 0);
  const catKeys = [...new Set([...Object.keys(THREAT_CATEGORIES), ...Object.keys(data?.categories || {})])];

  return (
    <section className="rounded-2xl border border-cyan-500/20 bg-slate-900/40 p-6">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <ShieldCheck className="w-5 h-5 text-cyan-400" />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white">AI Guard Overview</h3>
          <p className="text-sm text-slate-400">AI inputs and outputs checked against your guardrails</p>
        </div>
        <button onClick={() => navigate('/AIGuard')} className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
          Open AI Guard <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      {isLoading ? (
        <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>
      ) : total === 0 ? (
        <p className="text-sm text-slate-500 text-center py-8">No AI checks yet. Run one from AI Guard to see threats here.</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="grid grid-cols-2 gap-3 content-start">
            {[['Checks', total, 'text-white'], ['Blocked', v.blocked || 0, 'text-red-400'], ['Flagged', v.flagged || 0, 'text-yellow-400'], ['Allowed', v.allowed || 0, 'text-green-400']].map(([label, n, cls]) => (
              <div key={label} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                <p className={`text-2xl font-bold ${cls}`}>{n}</p>
                <p className="text-xs uppercase text-slate-500">{label}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500 mb-2">Findings by threat category</p>
            <div className="space-y-1.5">
              {catKeys.map((k) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-slate-300">{categoryLabel(k)}</span>
                  <span className="text-white font-semibold">{data.categories[k] || 0}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-500 mb-2">Findings by severity</p>
            <div className="grid grid-cols-2 gap-2">
              {SEVERITIES.map((s) => (
                <div key={s} className={`rounded-md border px-3 py-2 ${SEVERITY_STYLES[s]}`}>
                  <p className="text-lg font-bold">{data.severities[s] || 0}</p>
                  <p className="text-[10px] uppercase">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}