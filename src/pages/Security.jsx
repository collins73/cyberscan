import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowLeft, Eye, Database, Clock, Brain, Lock } from 'lucide-react';
import NavAuthButton from '@/components/landing/NavAuthButton';

const SECTIONS = [
  {
    icon: Eye,
    title: 'What we access',
    points: [
      'Snippet scans: only the code you paste or submit. Nothing else is read.',
      'Repository scans: read-only access via the GitHub API to source files only — code file extensions under 100KB, up to 30 files per scan by default. Dependency, vendor, and build directories (node_modules, vendor, dist, build) are skipped.',
      'We never access your issues, wiki, CI/CD secrets, deploy keys, or repository settings.',
    ],
  },
  {
    icon: Database,
    title: 'What is stored vs. discarded',
    points: [
      'Stored: scan findings — vulnerability title, severity, description, remediation guidance, and short excerpts of the affected code needed to locate and explain each finding.',
      'Stored (dashboard snippet scans): the code you paste is saved with the scan so you can revisit results. You can delete or archive any scan at any time.',
      'Not stored (repository scans): full repository file contents are held in memory only for the duration of analysis and discarded when the scan completes. The scan record keeps only the repository URL, branch, and file count.',
      'Not stored (API snippet scans): code submitted to the scan API is analyzed and discarded — only the findings summary is retained.',
    ],
  },
  {
    icon: Clock,
    title: 'Retention',
    points: [
      'Scan results are automatically purged 30 days after creation — findings, code excerpts, and related metrics are deleted by a daily retention job.',
      'You can delete or archive any scan earlier at any time; deletion removes it from your workspace.',
    ],
  },
  {
    icon: Brain,
    title: 'Your code is never used for training',
    points: [
      'DDC-AI-Cybersecurity does not train any models on your code, ever.',
      'Analysis is performed through managed LLM APIs that process your code transiently to produce findings. Your code is not added to any DDC-AI-Cybersecurity training dataset.',
    ],
  },
  {
    icon: Lock,
    title: 'Access & transport',
    points: [
      'All traffic between your browser, DDC-AI-Cybersecurity, and the GitHub API is encrypted in transit (TLS).',
      'Repository scans use your own GitHub account via OAuth — you connect it yourself, scans run under your token, and you can revoke access at any time from your GitHub settings. If you haven\'t connected an account, scans fall back to DDC-AI-Cybersecurity\'s read-only service credential.',
      'GitHub access is read-only for scanning. DDC-AI-Cybersecurity only writes to your repository when you explicitly request a fix pull request.',
      'API keys are stored as SHA-256 hashes — the raw key is shown once and never persisted.',
    ],
  },
];

export default function Security() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <nav className="border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-sm">DDC-AI-Cybersecurity</span>
            <NavAuthButton />
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-14">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold mb-3">How We Handle Your Code</h1>
          <p className="text-slate-400 leading-relaxed">
            A security tool asking for repository access should be held to the highest standard.
            This page describes exactly what DDC-AI-Cybersecurity accesses, stores, and discards — nothing more than what the current system actually does.
          </p>
        </header>

        <div className="space-y-6">
          {SECTIONS.map(({ icon: Icon, title, points }) => (
            <section key={title} className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <Icon className="w-5 h-5 text-cyan-400" />
                <h2 className="text-lg font-bold">{title}</h2>
              </div>
              <ul className="space-y-2.5">
                {points.map(p => (
                  <li key={p} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                    <span className="text-cyan-500 mt-1 flex-shrink-0">·</span> {p}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="text-slate-500 text-xs mt-10 leading-relaxed">
          Questions about our data handling? We'd rather answer them before you connect a repo than after.
          This page is updated whenever our architecture changes.
        </p>
      </div>
    </div>
  );
}