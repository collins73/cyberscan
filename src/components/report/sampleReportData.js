export const REPORT_META = {
  id: 'CG-RPT-2026-0847',
  title: 'Adversary-Verified Remediation Report',
  repo: 'acme-corp/payments-service',
  generated: 'July 4, 2026',
  scope: '3 pull requests · 14 files · 2,847 lines changed',
};

export const VERIFICATION_DEFINITION =
  'DDC-AI-Cybersecurity tests whether the remediated code path remains susceptible to the specific TTPs associated with the mapped CVE. Verification reflects resistance to the tested attack chains at the time of testing — it is not a certification of overall security.';

export const FINDINGS = [
  {
    id: 'CG-0142',
    title: 'SQL Injection in user lookup endpoint',
    severity: 'critical',
    cwe: 'CWE-89',
    cve: 'CVE-2024-1597 (class)',
    fixSource: 'Copilot Autofix',
    actor: 'FIN7',
    actorColor: 'red',
    ttps: [
      { id: 'T1190', name: 'Exploit Public-Facing Application' },
      { id: 'T1505.003', name: 'Server Software Component: Web Shell' },
    ],
    verification: 'verified',
    verificationNote:
      'Remediated code path tested against 12 injection payload variants used in FIN7 intrusion sets. No payload reached the query planner; parameterization held across all tested chains.',
    owasp: 'A03:2021 – Injection',
    pci: 'PCI DSS 6.5.1',
    soc2: 'SOC 2 CC7.1',
  },
  {
    id: 'CG-0156',
    title: 'Hardcoded AWS credentials in deployment script',
    severity: 'high',
    cwe: 'CWE-798',
    cve: 'CVE-2023-46604 (class)',
    fixSource: 'Human patch',
    actor: 'Lazarus Group',
    actorColor: 'amber',
    ttps: [
      { id: 'T1552.001', name: 'Unsecured Credentials: Credentials In Files' },
      { id: 'T1078.004', name: 'Valid Accounts: Cloud Accounts' },
    ],
    verification: 'verified',
    verificationNote:
      'Repository history and remediated path re-tested for credential exposure using Lazarus Group credential-harvesting TTPs. Secrets removed from history; runtime retrieval now uses the secret manager.',
    owasp: 'A07:2021 – Identification & Authentication Failures',
    pci: 'PCI DSS 8.2.1',
    soc2: 'SOC 2 CC6.1',
  },
  {
    id: 'CG-0161',
    title: 'SSRF in webhook URL validation',
    severity: 'high',
    cwe: 'CWE-918',
    cve: 'CVE-2024-21893 (class)',
    fixSource: 'Snyk fix PR',
    actor: 'APT28',
    actorColor: 'violet',
    ttps: [
      { id: 'T1190', name: 'Exploit Public-Facing Application' },
      { id: 'T1071.001', name: 'Application Layer Protocol: Web Protocols' },
    ],
    verification: 'failed',
    verificationNote:
      'The applied fix blocks direct internal IPs but the remediated code path remains susceptible to DNS-rebinding variants of the mapped TTPs. A hardening PR with a resolve-then-validate check has been proposed.',
    owasp: 'A10:2021 – Server-Side Request Forgery',
    pci: 'PCI DSS 6.5.8',
    soc2: 'SOC 2 CC7.2',
  },
  {
    id: 'CG-0177',
    title: 'Stored XSS in customer notes field',
    severity: 'medium',
    cwe: 'CWE-79',
    cve: 'CVE-2024-4577 (class)',
    fixSource: 'Copilot Autofix',
    actor: 'FIN7',
    actorColor: 'red',
    ttps: [
      { id: 'T1189', name: 'Drive-by Compromise' },
      { id: 'T1059.007', name: 'Command and Scripting Interpreter: JavaScript' },
    ],
    verification: 'pending',
    verificationNote:
      'Fix applied in PR #58. Verification against the mapped TTP payload set is queued and will complete on the next pipeline run.',
    owasp: 'A03:2021 – Injection',
    pci: 'PCI DSS 6.5.7',
    soc2: 'SOC 2 CC7.1',
  },
];