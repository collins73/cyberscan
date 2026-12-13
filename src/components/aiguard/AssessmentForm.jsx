import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Loader2, ClipboardCheck } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ASSESS_FIELDS } from '@/lib/aiThreats';
import { notifyScanComplete } from '@/lib/feedbackPrompt';
import AssessmentFile from './AssessmentFile';
import AssessmentResult from './AssessmentResult';

const MAX_FILE = 10 * 1024 * 1024;
const MAX_TEXT = 30000;

export default function AssessmentForm() {
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [details, setDetails] = useState({});
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [assessment, setAssessment] = useState(null);
  const hasInput = file || Object.values(details).some((v) => v?.trim());

  const run = async () => {
    setLoading(true);
    setError('');
    setAssessment(null);
    try {
      const payload = { system_name: name, details };
      if (file) {
        if (file.size > MAX_FILE) throw new Error('The document is larger than 10 MB.');
        payload.file_name = file.name;
        if (file.name.toLowerCase().endsWith('.pdf')) {
          payload.file_uri = (await base44.integrations.Core.UploadPrivateFile({ file })).file_uri;
        } else {
          payload.document_text = await file.text();
          if (payload.document_text.length > MAX_TEXT) throw new Error(`Text documents can be up to ${MAX_TEXT.toLocaleString()} characters.`);
        }
      }
      const res = await base44.functions.invoke('assessAISystem', payload);
      setAssessment(res.data.assessment);
      ['aiAssessments', 'owaspFindings', 'aiThreatOverview'].forEach((k) => queryClient.invalidateQueries({ queryKey: [k] }));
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
        <p className="text-sm text-slate-400">
          For threats that live in design, data or the model pipeline. Describe what you can: categories without enough detail are reported as not assessed, never as passed.
        </p>
        <div>
          <label className="text-xs uppercase text-slate-400 mb-1.5 block">System name</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Customer support copilot" className="bg-slate-950 border-slate-700 text-slate-200" />
        </div>
        {ASSESS_FIELDS.map((f) => (
          <div key={f.key}>
            <label className="text-xs uppercase text-slate-400 mb-1.5 block">{f.label}</label>
            <Textarea rows={2} maxLength={5000} value={details[f.key] || ''} onChange={(e) => setDetails((d) => ({ ...d, [f.key]: e.target.value }))} placeholder={f.placeholder} className="bg-slate-950 border-slate-700 text-slate-200 text-sm" />
          </div>
        ))}
        <AssessmentFile file={file} onChange={setFile} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <Button onClick={run} disabled={loading || !hasInput} className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold hover:opacity-90">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ClipboardCheck className="w-4 h-4" />}
          {loading ? 'Assessing against OWASP LLM and ML Top 10...' : 'Run system assessment'}
        </Button>
      </div>
      <div>
        {assessment ? <AssessmentResult assessment={assessment} /> : (
          <div className="h-full min-h-[200px] flex items-center justify-center rounded-xl border border-dashed border-slate-800 text-sm text-slate-500 p-6 text-center">
            Findings show here, mapped to OWASP IDs with severity, evidence and recommended mitigations.
          </div>
        )}
      </div>
    </div>
  );
}