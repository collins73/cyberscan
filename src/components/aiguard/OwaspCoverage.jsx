import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import useGuardrails from '@/hooks/useGuardrails';
import { FRAMEWORKS, categoriesFor, normalizeCategory } from '@/lib/aiThreats';
import OwaspCoverageRow from './OwaspCoverageRow';

const ACTION_RANK = { allow: 0, flag: 1, block: 2 };

// All 20 OWASP categories: enabled guardrail (strictest action) and findings recorded per category.
export default function OwaspCoverage() {
  const { data: guardrails = [], isLoading: loadingG } = useGuardrails();
  const { data: counts = {}, isLoading: loadingF } = useQuery({
    queryKey: ['owaspFindings'],
    queryFn: async () => {
      const { rows } = await base44.entities.AIFinding.aggregate({ groupBy: 'category' });
      return rows.reduce((m, r) => {
        const k = normalizeCategory(r.category);
        m[k] = (m[k] || 0) + r.count;
        return m;
      }, {});
    },
  });

  if (loadingG || loadingF) return <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>;

  const strictest = (id) => guardrails
    .filter((g) => g.enabled !== false && g.category === id)
    .sort((a, b) => ACTION_RANK[b.action] - ACTION_RANK[a.action])[0];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {Object.entries(FRAMEWORKS).map(([fw, title]) => {
        const cats = categoriesFor(fw);
        const enabled = cats.filter((c) => strictest(c.id)).length;
        return (
          <div key={fw}>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="text-xs text-slate-500">{enabled}/{cats.length} guarded</p>
            </div>
            <div className="flex justify-end gap-6 px-3 pb-1 text-[10px] uppercase text-slate-500">
              <span>Guardrail</span><span>Findings</span>
            </div>
            <div className="space-y-1.5">
              {cats.map((c) => <OwaspCoverageRow key={c.id} category={c} guardrail={strictest(c.id)} findings={counts[c.id] || 0} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}