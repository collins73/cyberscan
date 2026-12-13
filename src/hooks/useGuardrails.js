import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { normalizeCategory } from '@/lib/aiThreats';

// The caller's guardrails (defaults are created on first load). One shared query for every view.
export default function useGuardrails() {
  return useQuery({
    queryKey: ['guardrails'],
    queryFn: async () => {
      const res = await base44.functions.invoke('getGuardrails', {});
      return res.data.guardrails.map((g) => ({ ...g, category: normalizeCategory(g.category) }));
    },
  });
}