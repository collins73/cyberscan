import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export const TRIAL_DAYS = 60;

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
      const trialEndsAt = new Date(new Date(user.created_date).getTime() + TRIAL_DAYS * 86400000);
      const trialDaysLeft = Math.max(0, Math.ceil((trialEndsAt - Date.now()) / 86400000));
      return { user, subscription: subs[0] || null, trialEndsAt, trialDaysLeft };
    },
  });
}