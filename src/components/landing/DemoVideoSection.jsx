import React, { useEffect, useState } from 'react';
import { Share2, Check } from 'lucide-react';

// Paste the uploaded demo recording URL here. The section stays hidden until it is set.
export const DEMO_VIDEO_URL = '';

export default function DemoVideoSection() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (DEMO_VIDEO_URL && window.location.hash === '#demo') {
      document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  if (!DEMO_VIDEO_URL) return null;

  const share = async () => {
    const url = `${window.location.origin}/#demo`;
    if (navigator.share) {
      await navigator.share({ title: 'DDC-AI-Cybersecurity demo', url }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="demo" className="max-w-5xl mx-auto px-6 py-20 scroll-mt-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">See a Prompt Injection Get Blocked</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          A 2-minute live demo: a real injection attempt is caught by a guardrail, blocked, and recorded in the audit log.
        </p>
      </div>
      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60">
        <video src={DEMO_VIDEO_URL} controls playsInline preload="metadata" className="w-full aspect-video bg-black" />
      </div>
      <div className="flex justify-center mt-5">
        <button
          onClick={share}
          className="flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-400 border border-slate-700 hover:border-cyan-500/50 rounded-md px-4 py-2 transition-colors"
        >
          {copied ? <><Check className="w-4 h-4" /> Link copied</> : <><Share2 className="w-4 h-4" /> Share this demo</>}
        </button>
      </div>
    </section>
  );
}