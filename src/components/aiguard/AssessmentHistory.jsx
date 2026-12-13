import React, { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Loader2, ChevronDown, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import Pill from './Pill';
import AssessmentResult from './AssessmentResult';
import { SEVERITY_STYLES } from '@/lib/aiThreats';

export default function AssessmentHistory() {
  const { user } = useAuth();
  const [openId, setOpenId] = useState(null);
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['aiAssessments', user?.id],
    enabled: !!user,
    initialPageParam: null,
    queryFn: ({ pageParam }) => base44.entities.AIAssessment.filter(
      { created_by_id: user.id },
      { sort: '-created_date', limit: 25, ...(pageParam ? { cursor: pageParam } : {}) }
    ),
    getNextPageParam: (last) => (last.has_more ? last.next_cursor : undefined),
  });
  const items = data?.pages.flatMap((p) => p.items) || [];

  if (isLoading) return <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>;
  if (!items.length) return <p className="text-sm text-slate-500 text-center py-10">No system assessments yet.</p>;

  return (
    <div className="space-y-2">
      {items.map((a) => {
        const open = openId === a.id;
        return (
          <div key={a.id} className="rounded-lg border border-slate-800 bg-slate-900/60">
            <button onClick={() => setOpenId(open ? null : a.id)} className="w-full flex items-center gap-3 p-4 text-left">
              {open ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
              <Pill className={SEVERITY_STYLES[a.highest_severity || 'none']}>{a.highest_severity === 'none' ? 'no findings' : a.highest_severity}</Pill>
              <span className="flex-1 min-w-0 truncate text-sm text-slate-200">{a.system_name}</span>
              <span className="text-xs text-slate-500">{a.finding_count} findings · {a.assessed_count} assessed</span>
              <span className="hidden md:inline text-xs text-slate-500">{format(new Date(a.created_date), 'MMM d, HH:mm')}</span>
            </button>
            {open && <div className="px-4 pb-4"><AssessmentResult assessment={a} /></div>}
          </div>
        );
      })}
      {hasNextPage && (
        <Button variant="outline" onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className="w-full border-slate-700 text-slate-300 hover:bg-slate-800">
          {isFetchingNextPage && <Loader2 className="w-4 h-4 animate-spin" />} Load more
        </Button>
      )}
    </div>
  );
}