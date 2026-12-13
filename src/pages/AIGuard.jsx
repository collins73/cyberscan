import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppNav from '@/components/AppNav';
import AnalyzeForm from '@/components/aiguard/AnalyzeForm';
import AssessmentForm from '@/components/aiguard/AssessmentForm';
import AssessmentHistory from '@/components/aiguard/AssessmentHistory';
import GuardrailList from '@/components/aiguard/GuardrailList';
import CheckHistory from '@/components/aiguard/CheckHistory';
import OwaspCoverage from '@/components/aiguard/OwaspCoverage';

export default function AIGuard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <AppNav />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">AI Guard</h1>
        </div>
        <p className="text-slate-400 mb-8 max-w-3xl">
          Guardrails for the full OWASP Top 10 for LLM Applications (2025) and OWASP ML Security Top 10 (2023).
          Check prompts, retrieved context, tool output and model responses at runtime, and assess your system design for threats a single prompt cannot reveal.
        </p>
        <Tabs defaultValue="analyze">
          <TabsList className="bg-slate-900 border border-slate-800 mb-6 flex-wrap h-auto">
            <TabsTrigger value="analyze">Analyze</TabsTrigger>
            <TabsTrigger value="assess">Assess System</TabsTrigger>
            <TabsTrigger value="guardrails">Guardrails</TabsTrigger>
            <TabsTrigger value="coverage">OWASP Coverage</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <TabsContent value="analyze"><AnalyzeForm /></TabsContent>
          <TabsContent value="assess">
            <AssessmentForm />
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400 mt-10 mb-3">Past assessments</h3>
            <AssessmentHistory />
          </TabsContent>
          <TabsContent value="guardrails"><GuardrailList /></TabsContent>
          <TabsContent value="coverage"><OwaspCoverage /></TabsContent>
          <TabsContent value="history"><CheckHistory /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}