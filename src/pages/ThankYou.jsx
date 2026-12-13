import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Loader2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';

export default function ThankYou() {
  const navigate = useNavigate();
  const [state, setState] = useState({ status: 'checking', tier: null });

  const check = async () => {
    setState((s) => ({ ...s, status: 'checking' }));
    const authed = await base44.auth.isAuthenticated();
    if (!authed) { setState({ status: 'guest', tier: null }); return; }
    const res = await base44.functions.invoke('confirmSubscription', {});
    setState(res.data);
  };

  useEffect(() => { check(); }, []);

  const { status, tier } = state;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-slate-900/60 border border-slate-800 rounded-2xl p-8 text-center">
        {status === 'checking' && <Loader2 className="w-10 h-10 text-cyan-400 mx-auto mb-4 animate-spin" />}
        {status === 'active' && <CheckCircle className="w-10 h-10 text-green-400 mx-auto mb-4" />}
        {['processing', 'none', 'guest'].includes(status) && <Clock className="w-10 h-10 text-amber-400 mx-auto mb-4" />}

        <h1 className="text-2xl font-bold mb-2">
          {status === 'checking' && 'Confirming your payment...'}
          {status === 'active' && `Welcome to DDC-AI-Cybersecurity ${tier}`}
          {status === 'processing' && 'Payment processing'}
          {status === 'none' && 'No pending subscription found'}
          {status === 'guest' && 'Thanks for subscribing'}
        </h1>
        <p className="text-slate-400 text-sm mb-6">
          {status === 'active' && 'Your plan is active. All paid features are now unlocked.'}
          {status === 'processing' && 'Your payment is still settling. This usually takes under a minute.'}
          {status === 'none' && 'If you just paid, your plan will appear on the pricing page shortly.'}
          {status === 'guest' && 'Sign in with the email you used at checkout to see your plan once the payment is confirmed.'}
        </p>
        <div className="flex gap-3 justify-center">
          {status === 'processing' && <Button variant="outline" onClick={check} className="border-slate-700">Check again</Button>}
          <Button onClick={() => navigate('/DeveloperPortal')} className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold">
            View plans
          </Button>
        </div>
      </div>
    </div>
  );
}