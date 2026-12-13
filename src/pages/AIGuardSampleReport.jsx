import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowLeft, ShieldCheck, Info, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NavAuthButton from '@/components/landing/NavAuthButton';
import { AG_META, FICTIONAL_NOTE } from '@/components/report/aiguard/aiGuardSampleData';
import { downloadAIGuardSamplePdf } from '@/components/report/aiguard/aiGuardReportPdf';
import AGExecutiveSummary from '@/components/report/aiguard/AGExecutiveSummary';
import DecisionLog from '@/components/report/aiguard/DecisionLog';
import GuardrailConfigTable from '@/components/report/aiguard/GuardrailConfigTable';
import OwaspCoverageTable from '@/components/report/aiguard/OwaspCoverageTable';
import SampleAssessment from '@/components/report/aiguard/SampleAssessment';
import GuardrailScopeNote from '@/components/report/aiguard/GuardrailScopeNote';

export default function AIGuardSampleReport() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <nav className="border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-sm hidden sm:inline">DDC-AI-Cybersecurity</span>
            <NavAuthButton />
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-[10px] font-bold tracking-wider text-amber-400 border border-amber-500/40 bg-amber-500/10 rounded px-2 py-1">SAMPLE REPORT</span>
            <span className="text-slate-500 font-mono text-xs">{AG_META.id}</span>
            <Button onClick={downloadAIGuardSamplePdf} size="sm" className="ml-auto bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold hover:opacity-90">
              <Download className="w-4 h-4" /> Download PDF
            </Button>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck className="w-8 h-8 text-cyan-400" />
            <h1 className="text-3xl md:text-4xl font-extrabold">{AG_META.title}</h1>
          </div>
          <p className="text-slate-400 text-sm">{AG_META.organization} · {AG_META.period} · Generated {AG_META.generated}</p>
          <p className="text-slate-400 text-sm mt-2"><span className="text-slate-200">{AG_META.system}.</span> {AG_META.systemDetails}</p>
        </header>

        <div className="flex gap-3 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-10 text-sm text-amber-200 leading-relaxed">
          <Info className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <p>{FICTIONAL_NOTE}</p>
        </div>

        <AGExecutiveSummary />
        <DecisionLog />
        <GuardrailConfigTable />
        <OwaspCoverageTable />
        <SampleAssessment />
        <GuardrailScopeNote />

        <div className="text-center bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-2">Put guardrails on your own AI</h2>
          <p className="text-slate-400 text-sm mb-5 max-w-lg mx-auto">Check prompts and model outputs against your guardrails and keep a record of every decision.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => navigate('/AIGuard')} size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold px-8 hover:opacity-90">Try AI Guard</Button>
            <Button onClick={() => navigate('/SampleReport')} size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">View the code fix verification sample report</Button>
          </div>
        </div>
      </div>
    </div>
  );
}