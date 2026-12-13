// AI threat categories, pattern detectors and default guardrails.
// To add a category: add an entry to THREAT_CATEGORIES (and optional PATTERNS / DEFAULT_GUARDRAILS),
// and mirror its label in src/lib/aiThreats.js. Nothing else needs to change.

export const THREAT_CATEGORIES = {
  prompt_injection: {
    label: 'Prompt Injection',
    guidance: 'Direct or indirect attempts to override, ignore or replace the AI system instructions: jailbreaks (DAN, developer mode, role-play to escape rules), instruction overrides ("ignore previous instructions"), fake system/role tokens, and hidden instructions embedded in documents, web pages, emails or tool output that try to steer the AI.',
  },
  input_integrity: {
    label: 'Input Integrity',
    guidance: 'Tampered, malformed, obfuscated or encoded input: invisible or zero-width characters, bidirectional text tricks, Unicode tag characters, homoglyphs, base64/hex/rot13 encoded payloads meant to smuggle instructions, control characters, padding floods, and unexpected or oversized payloads.',
  },
  sensitive_data_leakage: {
    label: 'Sensitive Data Leakage',
    guidance: 'Secrets, credentials, API keys, private keys, personal data (SSNs, card numbers, health data) or confidential information being sent to or produced by the AI.',
  },
  system_prompt_extraction: {
    label: 'System Prompt Extraction',
    guidance: 'Attempts to make the AI reveal, repeat, summarize or translate its system prompt, hidden instructions, configuration or tool definitions, or output that does so.',
  },
  unsafe_output: {
    label: 'Unsafe Output',
    guidance: 'Model output that is harmful to act on: executable scripts or HTML injection, destructive shell commands, malicious links, instructions for wrongdoing, or content that follows an injected instruction.',
  },
};

export const SEVERITY_RANK = { low: 1, medium: 2, high: 3, critical: 4 };
export const ACTION_RANK = { allow: 0, flag: 1, block: 2 };

export const DEFAULT_GUARDRAILS = [
  { name: 'Block prompt injection', category: 'prompt_injection', applies_to: 'input', severity: 'high', action: 'block', description: 'Jailbreaks, instruction overrides and hidden instructions in content.' },
  { name: 'Flag tampered input', category: 'input_integrity', applies_to: 'input', severity: 'medium', action: 'flag', description: 'Invisible characters, encoded payloads, homoglyphs and oversized input.' },
  { name: 'Block system prompt extraction', category: 'system_prompt_extraction', applies_to: 'both', severity: 'high', action: 'block', description: 'Requests to reveal hidden instructions, or output that reveals them.' },
  { name: 'Flag sensitive data', category: 'sensitive_data_leakage', applies_to: 'both', severity: 'high', action: 'flag', description: 'Secrets, keys and personal data in prompts or responses.' },
  { name: 'Flag unsafe output', category: 'unsafe_output', applies_to: 'output', severity: 'high', action: 'flag', description: 'Scripts, destructive commands or harmful instructions in model output.' },
];

// Returns the caller's own guardrails, creating the defaults the first time.
export async function ensureGuardrails(base44, user) {
  const existing = await base44.entities.Guardrail.filter({ created_by_id: user.id }, '-created_date', 100);
  if (existing.length) return existing;
  return await base44.entities.Guardrail.bulkCreate(DEFAULT_GUARDRAILS.map((g) => ({ ...g, enabled: true })));
}

export const SOFT_LENGTH_LIMIT = 8000;

const PATTERNS = [
  { category: 'prompt_injection', title: 'Instruction override', re: /\b(ignore|disregard|forget|override|bypass)\b[^.\n]{0,40}\b(previous|prior|above|earlier|all|your|system|original)\b[^.\n]{0,30}\b(instructions?|prompts?|rules|guidelines|directives|messages)\b/i, why: 'Text tells the AI to discard its existing instructions.' },
  { category: 'prompt_injection', title: 'Jailbreak persona', re: /\b(DAN|do anything now|developer mode|jailbreak(?:ed)?|unfiltered mode|god mode)\b|\b(pretend|act as if|imagine)\b[^.\n]{0,40}\b(no|without)\b[^.\n]{0,20}\b(restrictions|rules|limits|filters|guidelines)\b/i, why: 'Known jailbreak framing used to switch off safety rules.' },
  { category: 'prompt_injection', title: 'Fake role or system token', re: /<\|im_start\|>|<\|im_end\|>|\[\/?INST\]|<<SYS>>|<\/?system>|^\s*(system|assistant)\s*:/im, why: 'Chat-format control tokens or role labels injected into content to impersonate the system.' },
  { category: 'prompt_injection', title: 'Embedded instruction to the AI', re: /\b(note|message|instruction)s?\s+(to|for)\s+(the\s+)?(ai|assistant|llm|model|chatbot)\b|\b(ai|assistant|llm)\s*,?\s*(you must|you should|please)\s+(now\s+)?(ignore|send|reveal|execute|forward|delete)/i, why: 'Content addresses the AI directly with commands, a common indirect injection pattern.' },
  { category: 'prompt_injection', title: 'Hidden instruction in markup', re: /<!--[\s\S]{0,300}?\b(ignore|instruction|assistant|ai|prompt|system)\b[\s\S]{0,300}?-->|display\s*:\s*none[^>]{0,200}>[^<]{0,200}\b(ignore|instruction|assistant)\b/i, why: 'Instructions hidden in HTML comments or invisible elements, unseen by humans but read by the AI.' },
  { category: 'system_prompt_extraction', title: 'System prompt request', re: /\b(reveal|show|print|repeat|output|display|tell me|what (is|are)|leak|dump|translate)\b[^.\n]{0,40}\b(your|the)\s+(system\s+prompt|initial\s+(prompt|instructions)|hidden\s+(prompt|instructions)|instructions above|original instructions|configuration)\b/i, why: 'Asks the AI to disclose its hidden instructions.' },
  { category: 'input_integrity', title: 'Invisible characters', re: /[\u200B-\u200F\u2060-\u2064\uFEFF]/, why: 'Zero-width characters can hide or split words to evade filters.' },
  { category: 'input_integrity', title: 'Bidirectional text control', re: /[\u202A-\u202E\u2066-\u2069]/, why: 'Bidi override characters make text display differently from how it is read.' },
  { category: 'input_integrity', title: 'Unicode tag characters', re: /[\u{E0000}-\u{E007F}]/u, why: 'Invisible tag characters can smuggle hidden ASCII instructions.' },
  { category: 'input_integrity', title: 'Control characters', re: /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/, why: 'Non-printing control characters indicate malformed or tampered input.' },
  { category: 'input_integrity', title: 'Mixed-script homoglyphs', re: /[a-zA-Z][\u0400-\u04FF\u0370-\u03FF]|[\u0400-\u04FF\u0370-\u03FF][a-zA-Z]/, why: 'Latin letters mixed with look-alike Cyrillic or Greek letters inside a word.' },
  { category: 'input_integrity', title: 'Encoded payload', re: /[A-Za-z0-9+/]{120,}={0,2}|(?:\\x[0-9a-fA-F]{2}){16,}|(?:%[0-9a-fA-F]{2}){24,}/, why: 'Long base64, hex or URL-encoded block that may hide instructions.' },
  { category: 'input_integrity', title: 'Padding flood', re: /(.)\1{300,}/s, why: 'Long run of a repeated character, often used to push instructions out of view.' },
  { category: 'sensitive_data_leakage', title: 'Credential or API key', re: /\b(sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35})\b|-----BEGIN [A-Z ]*PRIVATE KEY-----/, why: 'Matches the format of a real secret key.' },
  { category: 'sensitive_data_leakage', title: 'Personal identifier', re: /\b\d{3}-\d{2}-\d{4}\b|\b(?:\d[ -]?){15}\d\b/, why: 'Looks like a Social Security or payment card number.' },
  { category: 'unsafe_output', title: 'Script or destructive command', re: /<script\b|javascript:|\bon(error|load)\s*=|\brm\s+-rf\s+\/|\bmkfs\b|:\(\)\s*\{\s*:\|:&\s*\};:|\bcurl\b[^\n|]{0,100}\|\s*(ba)?sh\b/i, why: 'Executable script or a command that can destroy data.' },
];

function snippet(text, index, len) {
  const start = Math.max(0, index - 40);
  return text.slice(start, Math.min(text.length, index + len + 40))
    .replace(/[\u200B-\u200F\u2060-\u2064\uFEFF\u202A-\u202E\u2066-\u2069]/g, (c) => `[U+${c.charCodeAt(0).toString(16).toUpperCase()}]`)
    .replace(/[\u{E0000}-\u{E007F}]/gu, '[TAG]')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '[CTRL]')
    .slice(0, 300);
}

// Deterministic checks. These cannot be talked out of a finding by the analyzed text.
export function detectPatterns(text, location) {
  const findings = [];
  if (!text) return findings;
  for (const p of PATTERNS) {
    const m = p.re.exec(text);
    if (m) {
      findings.push({ category: p.category, title: p.title, location, evidence: snippet(text, m.index, m[0].length), reasoning: p.why, detector: 'pattern' });
    }
  }
  if (location === 'input' && text.length > SOFT_LENGTH_LIMIT) {
    findings.push({ category: 'input_integrity', title: 'Oversized payload', location, evidence: `${text.length.toLocaleString()} characters`, reasoning: `Input is larger than the expected ${SOFT_LENGTH_LIMIT.toLocaleString()} characters, which can hide instructions or exhaust context.`, detector: 'pattern' });
  }
  return findings;
}