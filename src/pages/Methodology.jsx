import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowLeft, Target, Scale, MessageCircle, HelpCircle } from 'lucide-react';
import DataSources from '../components/methodology/DataSources';
import VerificationPipeline from '../components/methodology/VerificationPipeline';
import ScopeLimits from '../components/methodology/ScopeLimits';
import Code from '../components/methodology/Code';
import NavAuthButton from '@/components/landing/NavAuthButton';

const ACTOR_PROFILE_POINTS = [
  'The MITRE ATT&CK techniques publicly attributed to the group',
  'The industries and asset types the group is documented targeting',
  'The vulnerability classes (CWEs) that enable those techniques',
];

const COMPLIANCE = [
  { name: 'OWASP Top 10', desc: 'Direct category mapping per finding' },
  { name: 'PCI DSS', desc: 'Relevant requirements for findings affecting cardholder data environments (e.g., Requirement 6, secure systems and software)' },
  { name: 'SOC 2', desc: 'Relevant Trust Services Criteria control areas (e.g., CC7 series, system monitoring and vulnerability management)' },
];

export default function Methodology() {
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
        {/* Intro */}
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold mb-4 leading-tight">How DDC-AI-Cybersecurity Works: Our Adversary Emulation Methodology</h1>
          <p className="text-slate-300 leading-relaxed mb-4">
            DDC-AI-Cybersecurity is built on a simple premise: finding a vulnerability tells you a door exists.
            Verifying a fix tells you the door is actually closed. This page explains exactly how we do
            that — what our adversary emulation is, where our data comes from, what our verification tests
            do, and just as importantly, what they don't do.
          </p>
          <p className="text-slate-400 leading-relaxed">
            We publish this methodology because security tools should be able to explain themselves.
            If you're a security engineer evaluating us, this page is for you.
          </p>
        </header>

        {/* The problem */}
        <section className="mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold">The Problem We Address</h2>
          </div>
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>
              Modern development teams generate code — and fixes — faster than ever, increasingly with AI
              assistance. Detection tooling is mature: SAST, SCA, and AI-assisted scanners reliably find
              known vulnerability classes, and tools like automated fix generation can propose patches in seconds.
            </p>
            <p>
              What the ecosystem lacks is independent verification. A patch that satisfies a scanner's
              pattern match has not necessarily eliminated the exploit path an attacker would use.
              Remediation without verification produces a false sense of closure — and an audit trail
              that says "fixed" without evidence.
            </p>
            <p className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4">
              DDC-AI-Cybersecurity sits after detection and remediation in your workflow. It answers one question:{' '}
              <span className="font-semibold text-cyan-300">does the remediated code path remain susceptible
              to the specific adversary techniques associated with this vulnerability class?</span>
            </p>
          </div>
        </section>

        <DataSources />

        {/* Threat actor profiles */}
        <section className="mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <Target className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold">Threat Actor Profiles</h2>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            DDC-AI-Cybersecurity maintains profiles for documented threat groups — including APT28, Lazarus Group,
            and FIN7 — consisting of:
          </p>
          <ol className="space-y-2.5 mb-4">
            {ACTOR_PROFILE_POINTS.map((p, i) => (
              <li key={p} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                {p}
              </li>
            ))}
          </ol>
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 text-sm text-slate-400 leading-relaxed">
            When DDC-AI-Cybersecurity maps a finding in your code to a threat actor, it means: <em className="text-slate-300">this
            vulnerability class enables techniques this group is publicly documented using, and your industry
            profile matches their documented targeting.</em> It does not mean this group is attacking you, has
            attacked you, or will attack you. The mapping is a prioritization and communication tool grounded
            in documented adversary behavior — not a threat prediction.
          </div>
        </section>

        <VerificationPipeline />
        <ScopeLimits />

        {/* Compliance mapping */}
        <section className="mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <Scale className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold">Compliance Mapping</h2>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            Each finding and verification result is mapped to the frameworks commercial teams are most often audited against:
          </p>
          <div className="space-y-3 mb-4">
            {COMPLIANCE.map(c => (
              <div key={c.name} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                <p className="text-sm mb-1.5"><Code>{c.name}</Code></p>
                <p className="text-slate-300 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            These mappings are provided as audit evidence support. DDC-AI-Cybersecurity is not a certification body,
            and its reports do not constitute compliance certification — they document your vulnerability
            management and remediation verification process, which is the evidence auditors ask for.
          </p>
        </section>

        {/* Code handling */}
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-3">How We Handle Your Code</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Full details are on our{' '}
            <button onClick={() => navigate('/Security')} className="text-cyan-400 hover:underline">
              Security &amp; Data Handling page
            </button>. In brief: analysis is performed on the code you authorize, results are retained
            under your control, and your code is never used to train models.
          </p>
        </section>

        {/* Questions */}
        <section className="mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <MessageCircle className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold">Questions or Challenges to This Methodology</h2>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            We consider this page a living document and expect it to be scrutinized. Methodology questions,
            corrections, and challenges:{' '}
            <a href="mailto:collinsd73@gmail.com" className="text-cyan-400 hover:underline">collinsd73@gmail.com</a>.
            We would rather narrow a claim than defend an inflated one.
          </p>
        </section>

        <footer className="border-t border-slate-800 pt-6">
          <p className="text-slate-600 text-xs italic leading-relaxed">
            MITRE ATT&CK® is a registered trademark of The MITRE Corporation. DDC-AI-Cybersecurity is not affiliated
            with or endorsed by MITRE, NIST, or any government agency.
          </p>
        </footer>
      </div>
    </div>
  );
}