import React, { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { UPGRADE_REQUIRED_EVENT } from '@/lib/threatIntel';

export default function UpgradeNotice() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const onUpgrade = (e) => setMessage(e.detail);
    window.addEventListener(UPGRADE_REQUIRED_EVENT, onUpgrade);
    return () => window.removeEventListener(UPGRADE_REQUIRED_EVENT, onUpgrade);
  }, []);

  if (!message) return null;
  return (
    <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-orange-500/40 bg-orange-500/10 p-4">
      <Lock className="w-5 h-5 text-orange-400 shrink-0" />
      <p className="text-sm text-orange-200 flex-1">{message}</p>
      <a href="/#pricing" className="min-h-[40px] inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-4 text-sm font-bold text-black">
        View pricing
      </a>
    </div>
  );
}