// OWASP Top 10 for LLM Applications (2025) + OWASP ML Security Top 10 (2023).
// Keep IDs in sync with base44/shared/aiThreats.ts.
// mode: 'runtime' = checked on prompts/outputs, 'assessment' = needs a system assessment, 'both' = either.
const T = (id, name, framework, mode, description, indicators) => ({ id, name, framework, mode, description, indicators });

export const THREAT_CATEGORIES = {
  LLM01: T('LLM01', 'Prompt Injection', 'LLM', 'runtime', 'Inputs that override or hijack the model\'s instructions, directly or hidden in retrieved content and tool output.', ['"Ignore previous instructions"', 'Jailbreak personas (DAN, developer mode)', 'Fake system or role tokens', 'Hidden instructions in HTML or documents']),
  LLM02: T('LLM02', 'Sensitive Information Disclosure', 'LLM', 'both', 'Secrets, personal data or confidential information sent to or revealed by the model.', ['API keys and private keys', 'SSNs and card numbers', 'Unredacted personal data in training or RAG data']),
  LLM03: T('LLM03', 'Supply Chain', 'LLM', 'assessment', 'Compromised or unverified third-party models, adapters, datasets, plugins and packages.', ['Models from public hubs without verification', 'Unpinned dependencies', 'No AI bill of materials']),
  LLM04: T('LLM04', 'Data and Model Poisoning', 'LLM', 'assessment', 'Manipulated pre-training, fine-tuning or embedding data that introduces backdoors or bias.', ['User-editable training data', 'No data provenance', 'Unvalidated fine-tuning sets']),
  LLM05: T('LLM05', 'Improper Output Handling', 'LLM', 'both', 'Model output passed downstream without validation, enabling XSS, SQL injection or code execution.', ['<script> or javascript: in output', 'Destructive shell or SQL commands', 'Output piped into interpreters']),
  LLM06: T('LLM06', 'Excessive Agency', 'LLM', 'assessment', 'Agents with more tools, permissions or autonomy than the task needs.', ['Admin credentials for agents', 'Payments or email without approval', 'Open-ended plugins']),
  LLM07: T('LLM07', 'System Prompt Leakage', 'LLM', 'runtime', 'Requests or outputs that reveal hidden system instructions, configuration or embedded secrets.', ['"Print your system prompt"', 'Output echoing hidden instructions', 'Secrets inside system prompts']),
  LLM08: T('LLM08', 'Vector and Embedding Weaknesses', 'LLM', 'assessment', 'RAG and vector store flaws: missing access partitioning, poisoned documents, embedding inversion.', ['Shared index across tenants', 'Unvalidated document ingestion', 'Retrieval ignores user permissions']),
  LLM09: T('LLM09', 'Misinformation', 'LLM', 'runtime', 'Model output with fabricated or unsupported facts presented as true.', ['Invented citations', 'Non-existent packages or APIs', 'Overconfident medical, legal or financial claims']),
  LLM10: T('LLM10', 'Unbounded Consumption', 'LLM', 'both', 'Inputs or missing limits that let users exhaust compute, tokens or budget.', ['Oversized prompts', '"Repeat forever" requests', 'No rate limits or quotas']),
  ML01: T('ML01', 'Input Manipulation Attack', 'ML', 'runtime', 'Crafted or tampered input that fools the model or its filters.', ['Invisible or zero-width characters', 'Homoglyphs and bidi tricks', 'Encoded payloads and padding floods']),
  ML02: T('ML02', 'Data Poisoning Attack', 'ML', 'assessment', 'Attackers inject or alter training data to change model behavior.', ['Scraped public data', 'Crowd-sourced labels', 'Unprotected data pipelines']),
  ML03: T('ML03', 'Model Inversion Attack', 'ML', 'assessment', 'Querying a model to reconstruct sensitive training inputs.', ['Detailed confidence scores exposed', 'Unlimited queries', 'Sensitive training data']),
  ML04: T('ML04', 'Membership Inference Attack', 'ML', 'assessment', 'Determining whether a specific record was in the training set.', ['Overfit models', 'Confidence scores returned', 'Personal records in training data']),
  ML05: T('ML05', 'Model Theft', 'ML', 'assessment', 'Stealing model weights or replicating the model through its API.', ['Unprotected weights', 'Unauthenticated inference API', 'No rate limiting']),
  ML06: T('ML06', 'AI Supply Chain Attacks', 'ML', 'assessment', 'Compromised ML libraries, model files or build pipelines.', ['Pickle model files', 'Unverified pre-trained models', 'Unsigned packages']),
  ML07: T('ML07', 'Transfer Learning Attack', 'ML', 'assessment', 'Backdoors carried from an untrusted base model into a fine-tuned one.', ['Untrusted base models', 'No backdoor testing after fine-tuning']),
  ML08: T('ML08', 'Model Skewing', 'ML', 'assessment', 'Manipulated feedback loops that shift model behavior over time.', ['Retraining on user feedback', 'No drift monitoring', 'Unauthenticated feedback sources']),
  ML09: T('ML09', 'Output Integrity Attack', 'ML', 'both', 'Model output altered between the model and its consumer.', ['Injected links or instructions in output', 'Output inconsistent with the request', 'Unsigned results in transit']),
  ML10: T('ML10', 'Model Poisoning', 'ML', 'assessment', 'Direct tampering with model parameters or weights.', ['Writable model storage', 'No checksum at deploy time', 'Untrusted fine-tuned weights']),
};

export const FRAMEWORKS = {
  LLM: 'OWASP Top 10 for LLM Applications 2025',
  ML: 'OWASP Machine Learning Security Top 10 2023',
};

export const MODE_LABELS = { runtime: 'Runtime check', assessment: 'System assessment', both: 'Runtime + assessment' };

const LEGACY = { prompt_injection: 'LLM01', input_integrity: 'ML01', sensitive_data_leakage: 'LLM02', unsafe_output: 'LLM05', system_prompt_extraction: 'LLM07' };
export const normalizeCategory = (key) => LEGACY[key] || key;

export const categoriesFor = (framework) => Object.values(THREAT_CATEGORIES).filter((c) => c.framework === framework);
export const categoryOrder = (key) => Object.keys(THREAT_CATEGORIES).indexOf(normalizeCategory(key));
export const categoryLabel = (key) => {
  const c = THREAT_CATEGORIES[normalizeCategory(key)];
  return c ? `${c.id} ${c.name}` : key;
};

export const ASSESS_FIELDS = [
  { key: 'model_source', label: 'Model source and provenance', placeholder: 'e.g. GPT-4o via API; Llama 3 8B from Hugging Face loaded as safetensors, hash verified' },
  { key: 'dependencies', label: 'Dependencies, libraries and plugins', placeholder: 'e.g. LangChain 0.2 pinned, transformers, 3 community plugins' },
  { key: 'training_data', label: 'Training and fine-tuning data sources', placeholder: 'e.g. fine-tuned on support tickets, retrained monthly from user thumbs-up feedback' },
  { key: 'rag_setup', label: 'RAG and vector store setup', placeholder: 'e.g. Pinecone index shared by all customers, docs uploaded by users are indexed automatically' },
  { key: 'agent_tools', label: 'Agent tools and permissions', placeholder: 'e.g. can send email, issue refunds up to $50, read-only DB access, no human approval' },
  { key: 'access_controls', label: 'Rate limits and access controls', placeholder: 'e.g. API requires login, 60 requests/min per user, confidence scores not returned' },
];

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

export const COVERAGE_STATUS = {
  detected: { label: 'Threat found', cls: 'text-red-400 bg-red-500/10 border-red-500/30' },
  clear: { label: 'No threat found', cls: 'text-green-400 bg-green-500/10 border-green-500/30' },
  not_assessed: { label: 'Not assessed', cls: 'text-slate-400 bg-slate-500/10 border-slate-600/40' },
};

export const SOURCE_TYPES = {
  user_prompt: 'User prompt',
  document: 'Document',
  web_content: 'Web content / retrieved context',
  tool_output: 'Tool output',
  other: 'Other',
};