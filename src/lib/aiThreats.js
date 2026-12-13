// Display info for AI threat categories. Keep keys in sync with base44/shared/aiThreats.ts.
export const THREAT_CATEGORIES = {
  prompt_injection: { label: 'Prompt Injection', desc: 'Jailbreaks, instruction overrides and hidden instructions in documents, web content or tool output.' },
  input_integrity: { label: 'Input Integrity', desc: 'Invisible or encoded characters, homoglyphs, malformed or oversized payloads.' },
  system_prompt_extraction: { label: 'System Prompt Extraction', desc: 'Attempts to reveal hidden instructions, or output that reveals them.' },
  sensitive_data_leakage: { label: 'Sensitive Data Leakage', desc: 'Secrets, keys and personal data in prompts or responses.' },
  unsafe_output: { label: 'Unsafe Output', desc: 'Scripts, destructive commands or harmful instructions in model output.' },
};

export const categoryLabel = (key) => THREAT_CATEGORIES[key]?.label || key;

export const SEVERITIES = ['critical', 'high', 'medium', 'low'];
export const ACTIONS = ['block', 'flag', 'allow'];

export const SEVERITY_STYLES = {
  critical: 'text-red-400 bg-red-500/10 border-red-500/30',
  high: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  low: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  none: 'text-slate-400 bg-slate-500/10 border-slate-500/30',
};

export const ACTION_STYLES = {
  block: 'text-red-400 bg-red-500/10 border-red-500/30',
  flag: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  allow: 'text-green-400 bg-green-500/10 border-green-500/30',
};

export const VERDICT_STYLES = {
  blocked: 'text-red-400 bg-red-500/10 border-red-500/30',
  flagged: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  allowed: 'text-green-400 bg-green-500/10 border-green-500/30',
};

export const SOURCE_TYPES = {
  user_prompt: 'User prompt',
  document: 'Document',
  web_content: 'Web content',
  tool_output: 'Tool output',
  other: 'Other',
};