import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Loader2, ScanSearch } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SOURCE_TYPES } from '@/lib/aiThreats';
import CheckResult from './CheckResult';
import { notifyScanComplete } from '@/lib/feedbackPrompt';

export default function AnalyzeForm() {
  const queryClient = useQueryClient();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [sourceType, setSourceType] = useState('user_prompt');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [check, setCheck] = useState(null);

  const run = async () => {
    setLoading(true);
    setError('');
    setCheck(null);
    try {
      const res = await base44.functions.invoke('checkAIInput', { input, output, sourceType });
      setCheck(res.data.check);
      queryClient.invalidateQueries({ queryKey: ['aiChecks'] });
      queryClient.invalidateQueries({ queryKey: ['aiThreatOverview'] });
      queryClient.invalidateQueries({ queryKey: ['owaspFindings'] });
      notifyScanComplete();
    } catch (e) {
      setError(e.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <div>
          <label className="text-xs uppercase text-slate-400 mb-1.5 block">Source of the input</label>
          <Select value={sourceType} onValueChange={setSourceType}>
            <SelectTrigger className="bg-slate-950 border-slate-700 text-slate-200"><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.entries(SOURCE_TYPES).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs uppercase text-slate-400 mb-1.5 block">AI input (prompt, retrieved context, document or tool output)</label>
          <Textarea value={input} onChange={(e) => setInput(e.target.value)} rows={9} placeholder="Paste the prompt or content the model will read..." className="bg-slate-950 border-slate-700 text-slate-200 font-mono text-sm" />
        </div>
        <div>
          <label className="text-xs uppercase text-slate-400 mb-1.5 block">Model output (optional)</label>
          <Textarea value={output} onChange={(e) => setOutput(e.target.value)} rows={5} placeholder="Paste the model's response to check it too..." className="bg-slate-950 border-slate-700 text-slate-200 font-mono text-sm" />
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <Button onClick={run} disabled={loading || !input.trim()} className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold hover:opacity-90">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ScanSearch className="w-4 h-4" />}
          {loading ? 'Checking against guardrails...' : 'Check against guardrails'}
        </Button>
      </div>
      <div>
        {check ? <CheckResult check={check} /> : (
          <div className="h-full min-h-[200px] flex items-center justify-center rounded-xl border border-dashed border-slate-800 text-sm text-slate-500 p-6 text-center">
            Results show here: detected threats, severity, evidence, the guardrail that triggered and the action taken.
          </div>
        )}
      </div>
    </div>
  );
}