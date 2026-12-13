import React from 'react';
import { ShieldCheck } from 'lucide-react';

const FIELDS = [
  ['input', 'string, required', 'The AI input to check. Max 50,000 characters.'],
  ['sourceType', 'string, optional', 'Where the input came from: user_prompt (default), document, web_content, tool_output or other.'],
  ['output', 'string, optional', 'A model output to check as well. Max 50,000 characters.'],
];

const ERRORS = [
  ['401', 'Missing, invalid or deactivated API key.'],
  ['400', 'input is missing, or input or output is over 50,000 characters.'],
  ['403', 'The free trial for the key\'s account has ended and there is no active plan.'],
  ['429', 'The daily limit for the key\'s tier is reached. This limit is shared with your other API calls.'],
];

export default function GuardrailApiDocs({ curl, response, CodeBlock }) {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="w-5 h-5 text-cyan-400" />
        <h2 className="text-2xl font-bold">Check an AI input against your guardrails</h2>
      </div>
      <p className="text-slate-400 text-sm mb-4">
        Runs the same check as the "Check against guardrails" button in AI Guard, using the enabled guardrails of the account that owns the API key. When several guardrails match, the strictest action wins. Each check is saved for that account and marked as an API check.
      </p>
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-4 text-sm space-y-1.5">
        {FIELDS.map(([name, type, desc]) => (
          <p key={name} className="text-slate-400"><code className="text-cyan-300">{name}</code> <span className="text-slate-500">({type})</span>: {desc}</p>
        ))}
      </div>
      <CodeBlock code={curl} label="bash" />
      <p className="text-slate-400 text-sm mt-6 mb-3">Example response. <code className="text-cyan-300">action</code> is allow, flag or block.</p>
      <CodeBlock code={response} label="200 OK (application/json)" />
      <div className="mt-4 text-sm space-y-1">
        {ERRORS.map(([code, desc]) => (
          <p key={code} className="text-slate-400"><span className="font-mono text-amber-400">{code}</span> {desc}</p>
        ))}
      </div>
    </section>
  );
}