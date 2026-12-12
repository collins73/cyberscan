import React, { useState } from 'react';
import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Loader2 } from 'lucide-react';
import AppNav from '@/components/AppNav';
import { useAuth } from '@/lib/AuthContext';
import FeedbackRow from '@/components/feedback/FeedbackRow';
import { SENTIMENTS } from '@/components/feedback/SentimentPicker';

export default function FeedbackAdmin() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [filter, setFilter] = useState('all');

  const { data: counts } = useQuery({
    queryKey: ['feedbackCounts'],
    enabled: isAdmin,
    queryFn: async () => {
      const entries = await Promise.all(SENTIMENTS.map(async (s) => [s.value, await base44.entities.Feedback.count({ sentiment: s.value })]));
      return Object.fromEntries(entries);
    },
  });

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['feedback', filter],
    enabled: isAdmin,
    initialPageParam: undefined,
    queryFn: ({ pageParam }) => base44.entities.Feedback.filter(
      filter === 'all' ? {} : { sentiment: filter },
      { sort: '-created_date', limit: 50, cursor: pageParam }
    ),
    getNextPageParam: (last) => (last.has_more ? last.next_cursor : undefined),
  });
  const items = data?.pages.flatMap((p) => p.items) || [];

  const chip = (value, label) => (
    <button key={value} onClick={() => setFilter(value)} className={`min-h-[40px] px-4 rounded-lg border text-sm ${filter === value ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400' : 'border-slate-700 text-slate-400 hover:text-white'}`}>{label}</button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <AppNav />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-3xl font-bold text-white mb-6">User Feedback</h1>
        {!isAdmin ? (
          <p className="text-slate-400">This page is only available to admins.</p>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {SENTIMENTS.map(({ value, label, icon: Icon, active }) => (
                <div key={value} className={`rounded-xl border p-4 ${active}`}>
                  <div className="flex items-center gap-2 text-xs"><Icon className="w-4 h-4" /> {label}</div>
                  <p className="text-2xl font-bold mt-1">{counts?.[value] ?? '–'}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {chip('all', 'All')}
              {SENTIMENTS.map((s) => chip(s.value, s.label))}
            </div>
            {isLoading ? (
              <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 text-cyan-500 animate-spin" /></div>
            ) : items.length === 0 ? (
              <p className="text-slate-500 text-center py-12">No feedback yet.</p>
            ) : (
              <div className="space-y-3">
                {items.map((item) => <FeedbackRow key={item.id} item={item} />)}
                {hasNextPage && (
                  <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className="w-full min-h-[44px] rounded-lg border border-slate-700 text-slate-300 text-sm hover:bg-slate-800 disabled:opacity-60">
                    {isFetchingNextPage ? 'Loading...' : 'Load more'}
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}