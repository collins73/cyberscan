import React, { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Loader2, ChevronDown, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import Pill from './Pill';
import CheckResult from './CheckResult';
import { VERDICT_STYLES, SOURCE_TYPES } from '@/lib/aiThreats';

export default function CheckHistory() {
  const { user } = useAuth();
  const [openId, setOpenId] = useState(null);
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['aiChecks', user?.id],
    enabled: !!user,
    initialPageParam: null,
    queryFn: ({ pageParam }) => base44.entities.AICheck.filter(
      { created_by_id: user.id },
      { sort: '-created_date', limit: 25, ...(pageParam ? { cursor: pageParam } : {}) }
    ),
    getNextPageParam: (last) => (last.has_more ? last.next_cursor : undefined),
  });
  const checks = data?.pages.flatMap((p) => p.items) || [];

  if (isLoading) return <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>;
  if (!checks.length) return <p className="text-sm text-slate-500 text-center py-10">No checks yet. Run one from the Analyze tab.</p>;

  return (
    <div className="space-y-2">
      {checks.map((c) => {
        const open = openId === c.id;
        return (
          <div key={c.id} className="rounded-lg border border-slate-800 bg-slate-900/60">
            <button onClick={() => setOpenId(open ? null : c.id)} className="w-full flex items-center gap-3 p-4 text-left">
              {open ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
              <Pill className={VERDICT_STYLES[c.verdict]}>{c.verdict}</Pill>
              {c.origin === 'api' && <Pill className="text-purple-300 bg-purple-500/10 border-purple-500/30">API</Pill>}
              <span className="flex-1 min-w-0 truncate text-sm text-slate-300 font-mono">{c.input_text}</span>
              <span className="hidden sm:inline text-xs text-slate-500">{SOURCE_TYPES[c.source_type]}</span>
              <span className="text-xs text-slate-500">{c.finding_count} findings</span>
              <span className="hidden md:inline text-xs text-slate-500">{format(new Date(c.created_date), 'MMM d, HH:mm')}</span>
            </button>
            {open && <div className="px-4 pb-4"><CheckResult check={c} /></div>}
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