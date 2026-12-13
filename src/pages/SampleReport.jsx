import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowLeft, FileCheck, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { REPORT_META, FINDINGS, VERIFICATION_DEFINITION } from '../components/report/sampleReportData';
import ExecutiveSummary from '../components/report/ExecutiveSummary';
import FindingCard from '../components/report/FindingCard';
import ComplianceMatrix from '../components/report/ComplianceMatrix';
import NavAuthButton from '@/components/landing/NavAuthButton';

export default function SampleReport() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Nav */}
      <nav className="border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-sm">DDC-AI-Cybersecurity</span>
            <NavAuthButton />
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Report header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[10px] font-bold tracking-wider text-amber-400 border border-amber-500/40 bg-amber-500/10 rounded px-2 py-1">
              SAMPLE REPORT
            </span>
            <span className="text-slate-500 font-mono text-xs">{REPORT_META.id}</span>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <FileCheck className="w-8 h-8 text-cyan-400" />
            <h1 className="text-3xl md:text-4xl font-extrabold">{REPORT_META.title}</h1>
          </div>
          <p className="text-slate-400 text-sm">
            <span className="font-mono text-slate-300">{REPORT_META.repo}</span> · Generated {REPORT_META.generated} · {REPORT_META.scope}
          </p>
        </header>

        {/* Methodology / verification definition */}
        <div className="flex gap-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4 mb-10 text-sm text-slate-300 leading-relaxed">
          <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
          <p>
            <span className="text-cyan-400 font-semibold">What "verification" means: </span>
            {VERIFICATION_DEFINITION}
          </p>
        </div>

        <ExecutiveSummary findings={FINDINGS} />

        {/* Findings */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Findings & Fix Verification</h2>
          <div className="space-y-4">
            {FINDINGS.map(f => <FindingCard key={f.id} finding={f} />)}
          </div>
        </section>

        <ComplianceMatrix findings={FINDINGS} />

        {/* CTA */}
        <div className="text-center bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-2">Get this report for your codebase</h2>
          <p className="text-slate-400 text-sm mb-5 max-w-lg mx-auto">
            Every DDC-AI-Cybersecurity verification run produces an audit-ready report like this one — mapped to threat actor TTPs and your compliance frameworks.
          </p>
          <Button
            onClick={() => navigate('/Scanner')}
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold px-8 hover:opacity-90"
          >
            Verify Your Codebase
          </Button>
          <button onClick={() => navigate('/AIGuardSampleReport')} className="block mx-auto mt-4 text-sm text-cyan-400 hover:text-cyan-300 underline-offset-4 hover:underline">
            See the AI Guard sample audit report
          </button>
        </div>
      </div>
    </div>
  );
}