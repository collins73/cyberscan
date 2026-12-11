import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import PlanCard from '@/components/pricing/PlanCard';
import useMySubscription from '@/hooks/useMySubscription';
import startCheckout from '@/lib/startCheckout';

const PLANS = [
  { name: 'Free', price: '$0', per: '/mo', limit: 'Find issues', features: ['Vulnerability detection', 'Basic threat actor mapping', 'OWASP Top 10 categorization', 'Community support'], accent: 'border-slate-700' },
  { name: 'Pro', price: '$19', per: '/mo', limit: 'Verify every fix', features: ['Everything in Free', 'Fix verification against mapped TTPs', 'PR-attached verification comments', 'Priority support'], accent: 'border-cyan-500/50', highlighted: true },
  { name: 'Team', price: '$49', per: '/mo', limit: 'Evidence at scale', features: ['Everything in Pro', 'Audit-ready report exports', 'Compliance mapping (OWASP, PCI DSS, SOC 2)', 'Multi-repo dashboards'], accent: 'border-violet-500/50' },
];

export default function PricingPlans() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, isLoading } = useMySubscription();
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const sub = data?.subscription;
  const currentTier = sub?.tier || 'Free';

  const upgrade = (tier) => {
    setError('');
    setBusy(tier);
    startCheckout(tier).catch((e) => setError(e.message)).finally(() => setBusy(''));
  };

  const cancel = async () => {
    if (!window.confirm('Cancel your subscription? You keep access until the end of the current billing period.')) return;
    setError('');
    setBusy('cancel');
    try {
      await base44.functions.invoke('cancelSubscription', { id: sub.id });
      queryClient.invalidateQueries({ queryKey: ['mySubscription'] });
    } catch (e) {
      setError(e?.response?.data?.error || 'Cancellation failed. Please try again.');
    }
    setBusy('');
  };

  const action = (plan) => {
    if (isLoading) return null;
    if (plan.name === currentTier) {
      if (plan.name === 'Free') return <Button disabled variant="outline" className="border-slate-700">Current plan</Button>;
      if (sub.cancel_at_period_end) return <p className="text-xs text-slate-400 text-center">Canceled, active until {sub.paid_until ? new Date(sub.paid_until).toLocaleDateString() : 'period end'}</p>;
      return (
        <Button variant="outline" onClick={cancel} disabled={busy === 'cancel'} className="border-slate-700 text-slate-300">
          {busy === 'cancel' && <Loader2 className="w-4 h-4 animate-spin" />} Cancel subscription
        </Button>
      );
    }
    if (plan.name === 'Free') return <Button disabled variant="outline" className="border-slate-700">Included</Button>;
    if (sub) return <p className="text-xs text-slate-500 text-center">Cancel your current plan to switch</p>;
    return (
      <Button onClick={() => upgrade(plan.name)} disabled={!!busy} className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold hover:opacity-90">
        {busy === plan.name && <Loader2 className="w-4 h-4 animate-spin" />} Upgrade to {plan.name}
      </Button>
    );
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map((plan) => (
          <PlanCard key={plan.name} tier={plan} isCurrent={!isLoading && plan.name === currentTier}>
            {action(plan)}
            {plan.name === 'Team' && (
              <p className="text-amber-400/90 text-xs mt-4 pt-3 border-t border-slate-800">
                Government purchasing paths available, SDVOSB set-aside eligible.{' '}
                <button onClick={() => navigate('/Government')} className="underline hover:text-amber-300">Government &amp; Defense →</button>
              </p>
            )}
          </PlanCard>
        ))}
      </div>
      {error && <p className="text-red-400 text-sm text-center mt-4">{error}</p>}
    </div>
  );
}