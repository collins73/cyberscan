import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { buildReport, reportStart } from '@/lib/monthlyReport';

export default function useMonthlyReport() {
  const start = reportStart();
  return useQuery({
    queryKey: ['monthlyReport', start],
    queryFn: async () => {
      const query = { status: 'completed', archived: { $ne: true }, created_date: { $gte: start } };
      const [agg, page, projects] = await Promise.all([
        base44.entities.CodeScan.aggregate({
          query,
          groupBy: ['project_id'],
          avg: ['overall_score'],
          dateBucket: { field: 'created_date', unit: 'month' },
        }),
        base44.entities.CodeScan.filter(query, { sort: '-created_date', limit: 500 }),
        base44.entities.Project.list(),
      ]);
      return buildReport({ rows: agg.rows, scans: page.items, projects });
    },
  });
}