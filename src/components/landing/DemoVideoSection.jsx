import React, { useEffect } from 'react';

export const DEMO_VIDEO_URL = 'https://base44.app/api/apps/6a700903be72faf7af3c09a5/files/mp/public/6a700903be72faf7af3c09a5/0821a52b52c58ca3beaa6afa53656149_ddc-ai-cybersecurity-demo-with-music.mp4';

export default function DemoVideoSection() {
  useEffect(() => {
    if (window.location.hash === '#demo') {
      document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <section id="demo" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">See it in action</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          A 90-second walkthrough: block a prompt injection, scan code for vulnerabilities and monitor a deployed application.
        </p>
      </div>
      <div className="max-w-[900px] mx-auto">
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60">
          <video src={DEMO_VIDEO_URL} controls playsInline preload="metadata" className="w-full aspect-video bg-black" />
        </div>
        <p className="text-center text-xs text-slate-500 mt-3">
          Illustrative walkthrough with sample data. Screens are simplified from the live app.
        </p>
      </div>
    </section>
  );
}