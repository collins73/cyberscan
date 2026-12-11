import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

// Returns { user, subscription } — subscription is the user's active paid plan, or null (Free).
export default function useMySubscription() {
  return useQuery({
    queryKey: ['mySubscription'],
    queryFn: async () => {
      const user = await base44.auth.me().catch(() => null);
      if (!user) return { user: null, subscription: null };
      const subs = await base44.entities.Subscription.filter({
        status: 'active',
        $or: [{ user_id: user.id }, { user_email: user.email }],
      });
      return { user, subscription: subs[0] || null };
    },
  });
}