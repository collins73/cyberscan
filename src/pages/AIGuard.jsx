import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppNav from '@/components/AppNav';
import AnalyzeForm from '@/components/aiguard/AnalyzeForm';
import GuardrailList from '@/components/aiguard/GuardrailList';
import CheckHistory from '@/components/aiguard/CheckHistory';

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
          Check prompts, documents, web content, tool output and model responses against your guardrails.
          Detects prompt injection, input tampering, system prompt extraction, sensitive data and unsafe output.
        </p>
        <Tabs defaultValue="analyze">
          <TabsList className="bg-slate-900 border border-slate-800 mb-6">
            <TabsTrigger value="analyze">Analyze</TabsTrigger>
            <TabsTrigger value="guardrails">Guardrails</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <TabsContent value="analyze"><AnalyzeForm /></TabsContent>
          <TabsContent value="guardrails"><GuardrailList /></TabsContent>
          <TabsContent value="history"><CheckHistory /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}