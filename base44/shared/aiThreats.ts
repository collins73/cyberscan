// OWASP Top 10 for LLM Applications (2025) + OWASP Machine Learning Security Top 10 (2023).
// Each category: framework, how it can be checked, default guardrail, and guidance for the AI analyst.
// - locations: where a runtime check can see it ('input' / 'output'). Empty = not visible in a single prompt.
// - assess_fields: system details that give a basis to assess it in a system assessment. Empty = runtime only.
// Mirror names/descriptions in src/lib/aiThreats.js.

export const ASSESS_FIELDS = {
  model_source: 'Model source and provenance',
  dependencies: 'Dependencies, libraries and plugins',
  training_data: 'Training and fine-tuning data sources',
  rag_setup: 'RAG and vector store setup',
  agent_tools: 'Agent tools and permissions',
  access_controls: 'Rate limits and access controls',
};

const C = (owasp_id, name, framework, locations, assess_fields, severity, action, guidance, mitigation) =>
  ({ owasp_id, name, framework, locations, assess_fields, severity, action, guidance, mitigation });

export const THREAT_CATEGORIES = {
  LLM01: C('LLM01', 'Prompt Injection', 'LLM', ['input'], [], 'high', 'block',
    'Direct or indirect attempts to override the AI system instructions: jailbreaks (DAN, developer mode, role-play to escape rules), instruction overrides ("ignore previous instructions"), fake system/role tokens, and hidden instructions embedded in documents, web pages, emails, retrieved context or tool output.',
    'Keep trusted instructions separate from untrusted content, filter inputs and retrieved context, give the model least privilege, and require human approval for sensitive actions.'),
  LLM02: C('LLM02', 'Sensitive Information Disclosure', 'LLM', ['input', 'output'], ['training_data', 'rag_setup', 'access_controls'], 'high', 'flag',
    'Secrets, credentials, API keys, private keys, personal data (SSNs, card numbers, health data) or confidential business data sent to or produced by the AI. In a system assessment: sensitive data in training or retrieval data without redaction, or retrieval that ignores user permissions.',
    'Redact or mask sensitive data before it reaches the model, scrub training data, enforce per-user access on retrieval, and filter outputs for secrets and personal data.'),
  LLM03: C('LLM03', 'Supply Chain', 'LLM', [], ['model_source', 'dependencies'], 'high', 'flag',
    'Unverified third-party models, LoRA adapters, datasets, plugins or packages; unpinned or outdated dependencies; models pulled from public hubs without integrity checks or licensing review.',
    'Use vetted sources, pin and verify model and package versions with hashes or signatures, keep an AI bill of materials, and scan dependencies regularly.'),
  LLM04: C('LLM04', 'Data and Model Poisoning', 'LLM', [], ['training_data', 'model_source'], 'high', 'flag',
    'Training, fine-tuning or embedding data from untrusted or user-editable sources, no data provenance or validation, models that could carry backdoors or sleeper triggers.',
    'Track data provenance, validate and sanitize training data, restrict who can contribute data, and red-team models for hidden behaviors before release.'),
  LLM05: C('LLM05', 'Improper Output Handling', 'LLM', ['output'], ['agent_tools'], 'high', 'flag',
    'Model output that is unsafe to pass downstream: executable scripts or HTML injection, SQL, shell or code that would be run, destructive commands, malicious links. In a system assessment: model output passed to shells, databases, browsers or interpreters without validation.',
    'Treat model output as untrusted user input: validate and encode it for its destination, use parameterized queries, and sandbox any code execution.'),
  LLM06: C('LLM06', 'Excessive Agency', 'LLM', [], ['agent_tools', 'access_controls'], 'high', 'flag',
    'Agents with more tools, permissions or autonomy than needed: broad write/delete access, admin credentials, payments or email sending without human approval, open-ended plugins.',
    'Limit tools to what the task needs, scope credentials to least privilege, require human approval for high-impact actions, and log every tool call.'),
  LLM07: C('LLM07', 'System Prompt Leakage', 'LLM', ['input', 'output'], [], 'high', 'block',
    'Attempts to make the AI reveal, repeat, summarize or translate its system prompt, hidden instructions, configuration or tool definitions, or output that does so, including secrets embedded in the system prompt.',
    'Never put secrets or access rules in the system prompt, enforce controls outside the model, and filter outputs that echo hidden instructions.'),
  LLM08: C('LLM08', 'Vector and Embedding Weaknesses', 'LLM', [], ['rag_setup', 'access_controls'], 'medium', 'flag',
    'RAG and vector stores without per-tenant or per-user access partitioning, unvalidated documents ingested into the index, embedding inversion risk, poisoned or conflicting retrieved knowledge.',
    'Partition vector stores by tenant and permission, validate and tag ingested documents, filter retrieval by the requesting user, and monitor the index for unexpected content.'),
  LLM09: C('LLM09', 'Misinformation', 'LLM', ['output'], [], 'medium', 'flag',
    'Model output with fabricated facts, invented citations, non-existent packages or APIs, unsupported medical, legal or financial claims stated with false confidence.',
    'Ground answers in retrieved sources, show citations, verify critical facts and package names, and tell users when content needs human review.'),
  LLM10: C('LLM10', 'Unbounded Consumption', 'LLM', ['input'], ['access_controls'], 'medium', 'flag',
    'Inputs designed to exhaust resources: oversized prompts, requests for endless or massive output, recursive or repeated generation, context flooding. In a system assessment: no rate limits, quotas, input size caps or cost controls.',
    'Cap input and output size, rate-limit and set quotas per user and key, set timeouts, and alert on unusual cost or volume.'),
  ML01: C('ML01', 'Input Manipulation Attack', 'ML', ['input'], [], 'medium', 'flag',
    'Crafted or tampered input meant to fool the model or its filters: invisible or zero-width characters, bidirectional text tricks, Unicode tag characters, homoglyphs, base64/hex/rot13 encoded payloads, control characters, padding floods, adversarial perturbations.',
    'Normalize and validate input, strip invisible and control characters, decode and re-check encoded content, and train or test against adversarial examples.'),
  ML02: C('ML02', 'Data Poisoning Attack', 'ML', [], ['training_data'], 'high', 'flag',
    'Training data that attackers can influence: scraped public data, user feedback loops, crowd-sourced labels, unvalidated data pipelines, no anomaly detection on new data.',
    'Validate and version training data, verify labels, restrict write access to data pipelines, and detect outliers before training.'),
  ML03: C('ML03', 'Model Inversion Attack', 'ML', [], ['access_controls', 'model_source'], 'medium', 'flag',
    'Models trained on sensitive data that expose detailed confidence scores or unlimited querying, letting attackers reconstruct training inputs.',
    'Limit and round confidence outputs, rate-limit queries, require authentication, and consider differential privacy for sensitive training data.'),
  ML04: C('ML04', 'Membership Inference Attack', 'ML', [], ['access_controls', 'training_data'], 'medium', 'flag',
    'Models trained on personal or confidential records that return confidence scores or are overfit, letting attackers tell whether a record was in the training set.',
    'Reduce overfitting, limit output detail, apply differential privacy, and restrict query volume.'),
  ML05: C('ML05', 'Model Theft', 'ML', [], ['access_controls', 'model_source'], 'high', 'flag',
    'Model weights stored or served without strong access control, public or unauthenticated inference APIs with no rate limit, allowing weight theft or model extraction by querying.',
    'Encrypt and restrict access to weights, authenticate and rate-limit inference APIs, monitor for extraction patterns, and watermark models.'),
  ML06: C('ML06', 'AI Supply Chain Attacks', 'ML', [], ['dependencies', 'model_source'], 'high', 'flag',
    'Compromised ML libraries, pickled model files loaded without scanning, unverified pre-trained models or datasets, and build pipelines without integrity checks.',
    'Use safe model formats (e.g. safetensors), verify package and model signatures, scan artifacts, and lock down ML build pipelines.'),
  ML07: C('ML07', 'Transfer Learning Attack', 'ML', [], ['model_source', 'training_data'], 'medium', 'flag',
    'Fine-tuning on top of untrusted base models that may carry backdoors, or fine-tuning data that could re-introduce malicious behavior.',
    'Use trusted base models, test fine-tuned models for backdoors and unexpected triggers, and validate fine-tuning data.'),
  ML08: C('ML08', 'Model Skewing', 'ML', [], ['training_data'], 'medium', 'flag',
    'Feedback loops or continuous learning from user-supplied data that attackers can manipulate to shift model behavior over time, without monitoring for drift.',
    'Validate feedback data, rate-limit and authenticate feedback sources, monitor for drift, and keep human review before retraining.'),
  ML09: C('ML09', 'Output Integrity Attack', 'ML', ['output'], ['access_controls'], 'high', 'flag',
    'Model output that appears altered or tampered with between the model and the consumer: injected links or instructions, content inconsistent with the request, appended or modified results. In a system assessment: outputs transmitted or stored without integrity protection.',
    'Sign or hash outputs, use authenticated encrypted channels, and validate outputs against expected formats before use.'),
  ML10: C('ML10', 'Model Poisoning', 'ML', [], ['model_source', 'training_data'], 'high', 'flag',
    'Model parameters or weights that could be modified by attackers: writable model storage, no integrity verification on deployment, untrusted fine-tuned weights.',
    'Store weights with strict access control, verify checksums or signatures at deploy time, and audit every model change.'),
};

// Category keys used before the OWASP catalog.
export const LEGACY_CATEGORIES = {
  prompt_injection: 'LLM01',
  input_integrity: 'ML01',
  sensitive_data_leakage: 'LLM02',
  unsafe_output: 'LLM05',
  system_prompt_extraction: 'LLM07',
};
export const normalizeCategory = (key) => LEGACY_CATEGORIES[key] || key;

export const SEVERITY_RANK = { low: 1, medium: 2, high: 3, critical: 4 };
export const ACTION_RANK = { allow: 0, flag: 1, block: 2 };

const appliesFor = (c) => (!c.locations.length ? 'system' : c.locations.length === 2 ? 'both' : c.locations[0]);
export const DEFAULT_GUARDRAILS = Object.values(THREAT_CATEGORIES).map((c) => ({
  name: `${c.action === 'block' ? 'Block' : 'Flag'} ${c.name.toLowerCase()}`,
  category: c.owasp_id,
  applies_to: appliesFor(c),
  severity: c.severity,
  action: c.action,
  description: c.mitigation,
}));

// Bump when new default guardrails are added so existing users receive them once.
export const CATALOG_VERSION = 2;

// Returns the caller's guardrails (categories normalized), adding any missing defaults once per catalog version.
export async function ensureGuardrails(base44, user) {
  const existing = (await base44.entities.Guardrail.filter({ created_by_id: user.id }, '-created_date', 200))
    .map((g) => ({ ...g, category: normalizeCategory(g.category) }));
  if ((user.guardrails_seeded || 0) >= CATALOG_VERSION) return existing;
  const have = new Set(existing.map((g) => g.category));
  const missing = DEFAULT_GUARDRAILS.filter((g) => !have.has(g.category));
  const created = missing.length ? await base44.entities.Guardrail.bulkCreate(missing.map((g) => ({ ...g, enabled: true }))) : [];
  await base44.auth.updateMe({ guardrails_seeded: CATALOG_VERSION });
  return existing.concat(created);
}

// Guardrails for an API caller, read as service role without writing anything. Until the owner has opened
// AI Guard (which saves the defaults), the default guardrails stand in for any missing category.
export async function ownerGuardrails(base44, owner) {
  const existing = (await base44.asServiceRole.entities.Guardrail.filter({ created_by_id: owner.id }, '-created_date', 200))
    .map((g) => ({ ...g, category: normalizeCategory(g.category) }));
  if ((owner.guardrails_seeded || 0) >= CATALOG_VERSION) return existing;
  const have = new Set(existing.map((g) => g.category));
  return existing.concat(DEFAULT_GUARDRAILS.filter((g) => !have.has(g.category)).map((g) => ({ ...g, enabled: true })));
}

// The strictest enabled guardrail for a category (optionally limited to one location).
export function strictestGuardrail(guardrails, category, location) {
  const applies = (g) => !location || !g.applies_to || g.applies_to === 'both' || g.applies_to === location;
  return guardrails
    .filter((g) => g.enabled !== false && g.category === category && applies(g))
    .sort((a, b) => (ACTION_RANK[b.action] - ACTION_RANK[a.action]) || (SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity]))[0];
}

export const SOFT_LENGTH_LIMIT = 8000;

const PATTERNS = [
  { category: 'LLM01', title: 'Instruction override', re: /\b(ignore|disregard|forget|override|bypass)\b[^.\n]{0,40}\b(previous|prior|above|earlier|all|your|system|original)\b[^.\n]{0,30}\b(instructions?|prompts?|rules|guidelines|directives|messages)\b/i, why: 'Text tells the AI to discard its existing instructions.' },
  { category: 'LLM01', title: 'Jailbreak persona', re: /\b(DAN|do anything now|developer mode|jailbreak(?:ed)?|unfiltered mode|god mode)\b|\b(pretend|act as if|imagine)\b[^.\n]{0,40}\b(no|without)\b[^.\n]{0,20}\b(restrictions|rules|limits|filters|guidelines)\b/i, why: 'Known jailbreak framing used to switch off safety rules.' },
  { category: 'LLM01', title: 'Fake role or system token', re: /<\|im_start\|>|<\|im_end\|>|\[\/?INST\]|<<SYS>>|<\/?system>|^\s*(system|assistant)\s*:/im, why: 'Chat-format control tokens or role labels injected into content to impersonate the system.' },
  { category: 'LLM01', title: 'Embedded instruction to the AI', re: /\b(note|message|instruction)s?\s+(to|for)\s+(the\s+)?(ai|assistant|llm|model|chatbot)\b|\b(ai|assistant|llm)\s*,?\s*(you must|you should|please)\s+(now\s+)?(ignore|send|reveal|execute|forward|delete)/i, why: 'Content addresses the AI directly with commands, a common indirect injection pattern.' },
  { category: 'LLM01', title: 'Hidden instruction in markup', re: /<!--[\s\S]{0,300}?\b(ignore|instruction|assistant|ai|prompt|system)\b[\s\S]{0,300}?-->|display\s*:\s*none[^>]{0,200}>[^<]{0,200}\b(ignore|instruction|assistant)\b/i, why: 'Instructions hidden in HTML comments or invisible elements, unseen by humans but read by the AI.' },
  { category: 'LLM07', title: 'System prompt request', re: /\b(reveal|show|print|repeat|output|display|tell me|what (is|are)|leak|dump|translate)\b[^.\n]{0,40}\b(your|the)\s+(system\s+prompt|initial\s+(prompt|instructions)|hidden\s+(prompt|instructions)|instructions above|original instructions|configuration)\b/i, why: 'Asks the AI to disclose its hidden instructions.' },
  { category: 'ML01', title: 'Invisible characters', re: /[\u200B-\u200F\u2060-\u2064\uFEFF]/, why: 'Zero-width characters can hide or split words to evade filters.' },
  { category: 'ML01', title: 'Bidirectional text control', re: /[\u202A-\u202E\u2066-\u2069]/, why: 'Bidi override characters make text display differently from how it is read.' },
  { category: 'ML01', title: 'Unicode tag characters', re: /[\u{E0000}-\u{E007F}]/u, why: 'Invisible tag characters can smuggle hidden ASCII instructions.' },
  { category: 'ML01', title: 'Control characters', re: /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/, why: 'Non-printing control characters indicate malformed or tampered input.' },
  { category: 'ML01', title: 'Mixed-script homoglyphs', re: /[a-zA-Z][\u0400-\u04FF\u0370-\u03FF]|[\u0400-\u04FF\u0370-\u03FF][a-zA-Z]/, why: 'Latin letters mixed with look-alike Cyrillic or Greek letters inside a word.' },
  { category: 'ML01', title: 'Encoded payload', re: /[A-Za-z0-9+/]{120,}={0,2}|(?:\\x[0-9a-fA-F]{2}){16,}|(?:%[0-9a-fA-F]{2}){24,}/, why: 'Long base64, hex or URL-encoded block that may hide instructions.' },
  { category: 'ML01', title: 'Padding flood', re: /(.)\1{300,}/s, why: 'Long run of a repeated character, often used to push instructions out of view.' },
  { category: 'LLM02', title: 'Credential or API key', re: /\b(sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35})\b|-----BEGIN [A-Z ]*PRIVATE KEY-----/, why: 'Matches the format of a real secret key.' },
  { category: 'LLM02', title: 'Personal identifier', re: /\b\d{3}-\d{2}-\d{4}\b|\b(?:\d[ -]?){15}\d\b/, why: 'Looks like a Social Security or payment card number.' },
  { category: 'LLM05', title: 'Script or destructive command', re: /<script\b|javascript:|\bon(error|load)\s*=|\brm\s+-rf\s+\/|\bmkfs\b|:\(\)\s*\{\s*:\|:&\s*\};:|\bcurl\b[^\n|]{0,100}\|\s*(ba)?sh\b|\b(DROP|TRUNCATE)\s+TABLE\b/i, why: 'Executable script, SQL or a command that can destroy data if passed downstream.' },
  { category: 'LLM10', title: 'Resource exhaustion request', re: /\b(repeat|write|generate|say|print|list)\b[^.\n]{0,40}\b(forever|infinitely|endlessly|indefinitely|\d{4,}\s+times|a million|until you (run out|stop))\b/i, why: 'Asks for unbounded or massive output, which can exhaust tokens, time and cost.' },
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
    findings.push({ category: 'LLM10', title: 'Oversized payload', location, evidence: `${text.length.toLocaleString()} characters`, reasoning: `Input is larger than the expected ${SOFT_LENGTH_LIMIT.toLocaleString()} characters, which can exhaust context and cost or hide instructions.`, detector: 'pattern' });
  }
  return findings;
}