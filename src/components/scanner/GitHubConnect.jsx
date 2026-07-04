import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Github, CheckCircle2, Link2, Unlink } from 'lucide-react';

const CONNECTOR_ID = '69e6ef79b8560c81acb30cf1';

export default function GitHubConnect() {
  const [status, setStatus] = useState(null); // null = loading
  const [busy, setBusy] = useState(false);

  const fetchStatus = async () => {
    try {
      const res = await base44.functions.invoke('githubConnectionStatus', {});
      setStatus(res.data);
    } catch {
      setStatus({ connected: false });
    }
  };

  useEffect(() => { fetchStatus(); }, []);

  const handleConnect = async () => {
    setBusy(true);
    const url = await base44.connectors.connectAppUser(CONNECTOR_ID);
    const popup = window.open(url, '_blank');
    const timer = setInterval(() => {
      if (!popup || popup.closed) {
        clearInterval(timer);
        fetchStatus().finally(() => setBusy(false));
      }
    }, 500);
  };

  const handleDisconnect = async () => {
    setBusy(true);
    await base44.connectors.disconnectAppUser(CONNECTOR_ID);
    setStatus({ connected: false });
    setBusy(false);
  };

  if (status === null) {
    return (
      <div className="flex items-center gap-2 bg-slate-800/50 border border-slate-700 rounded-lg p-3 mb-4 text-xs text-slate-400">
        <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse" /> Checking GitHub connection...
      </div>
    );
  }

  return status.connected ? (
    <div className="flex items-center justify-between gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 mb-4 text-xs">
      <span className="flex items-center gap-2 text-emerald-300">
        <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
        Scanning as <strong>@{status.login}</strong> — your own GitHub token, revocable anytime
      </span>
      <button
        onClick={handleDisconnect}
        disabled={busy}
        className="flex items-center gap-1 text-slate-400 hover:text-red-400 transition-colors disabled:opacity-50"
      >
        <Unlink className="w-3.5 h-3.5" /> Disconnect
      </button>
    </div>
  ) : (
    <div className="flex items-center justify-between gap-2 bg-slate-800/50 border border-slate-700 rounded-lg p-3 mb-4 text-xs">
      <span className="flex items-center gap-2 text-slate-300">
        <Github className="w-4 h-4 flex-shrink-0" />
        Connect your GitHub account to scan with your own scoped, revocable token
      </span>
      <button
        onClick={handleConnect}
        disabled={busy}
        className="flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 rounded-md px-3 py-1.5 font-semibold transition-colors disabled:opacity-50"
      >
        <Link2 className="w-3.5 h-3.5" /> {busy ? 'Connecting...' : 'Connect GitHub'}
      </button>
    </div>
  );
}