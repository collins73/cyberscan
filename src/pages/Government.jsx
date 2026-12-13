import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, ArrowLeft, Landmark, FileCheck, Crosshair, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SDVOSBBadge from '@/components/government/SDVOSBBadge';
import GovCompanyData from '@/components/government/GovCompanyData';
import GovContactForm from '@/components/government/GovContactForm';
import CapabilityStatementDownload from '@/components/government/CapabilityStatementDownload';
import NavAuthButton from '@/components/landing/NavAuthButton';

const COMPLIANCE_POINTS = [
  {
    title: 'CMMC 2.0 Readiness',
    desc: 'DDC-AI-Cybersecurity verification evidence supports CMMC 2.0 practices around secure software development, vulnerability remediation, and audit documentation for DIB subcontractors.',
  },
  {
    title: 'NIST SP 800-171',
    desc: 'Independent fix verification maps to NIST SP 800-171 requirements for flaw remediation (3.14.1) and security assessment — with evidence you can attach to your SSP and POA&M.',
  },
  {
    title: 'Set-Aside & Sole-Source Eligibility',
    desc: 'As an SDVOSB, DDC-AI-Cybersecurity is eligible for SDVOSB set-aside and sole-source awards, helping agencies and primes meet small business subcontracting goals.',
  },
];

const TTP_MAPPING = [
  { actor: 'APT28 (Fancy Bear)', focus: 'Credential access, exploitation of public-facing applications, injection-based initial access chains.' },
  { actor: 'Lazarus Group', focus: 'Supply-chain compromise, dependency tampering, and hardcoded-secret exploitation paths.' },
  { actor: 'FIN7', focus: 'Web application exploitation, data exfiltration chains targeting payment and PII data flows.' },
];

export default function Government() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Nav */}
      <nav className="border-b border-amber-500/20 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-slate-400 hover:text-amber-400 text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div className="flex items-center gap-3">
            <SDVOSBBadge className="hidden sm:inline-flex" />
            <NavAuthButton />
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="p-2.5 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg">
              <Landmark className="w-6 h-6 text-black" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Government &amp; Defense</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-6">
            Adversary-emulation fix verification for DIB subcontractors and government buyers — from a
            Service-Disabled Veteran-Owned Small Business built on 15+ years of DoD program protection experience.
          </p>
          <GovCompanyData />
        </motion.header>

        {/* Compliance */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <FileCheck className="w-5 h-5 text-amber-400" />
            <h2 className="text-2xl font-bold">Compliance &amp; Contracting</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPLIANCE_POINTS.map((point) => (
              <div key={point.title} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
                <CheckCircle className="w-5 h-5 text-green-400 mb-3" />
                <h3 className="font-bold mb-2">{point.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Threat actor emulation */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <Crosshair className="w-5 h-5 text-red-400" />
            <h2 className="text-2xl font-bold">Real Adversary TTP Emulation</h2>
          </div>
          <p className="text-slate-400 text-sm mb-6 max-w-3xl">
            DDC-AI-Cybersecurity doesn't just scan for vulnerabilities — it replays attack chains mapped to named threat
            actors using MITRE ATT&amp;CK TTPs, then verifies that applied fixes actually defeat them. The same
            adversaries targeting the defense industrial base are the adversaries we emulate.
          </p>
          <div className="space-y-3">
            {TTP_MAPPING.map((row) => (
              <div key={row.actor} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 bg-slate-900/60 border border-red-500/20 rounded-xl p-4">
                <span className="text-red-400 font-mono font-bold text-sm md:w-56 flex-shrink-0">{row.actor}</span>
                <span className="text-slate-400 text-sm">{row.focus}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Capability statement + contact */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-3xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-1">Request a Capability Statement</h2>
                <p className="text-slate-400 text-sm">
                  Get our one-page capability statement — company overview, SDVOSB status, core competencies,
                  differentiators, and contracting data.
                </p>
              </div>
              <CapabilityStatementDownload />
            </div>
            <GovContactForm />
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-cyan-500" />
            <span className="text-slate-400 font-semibold">DDC-AI-Cybersecurity</span>
          </div>
          <SDVOSBBadge />
          <p className="mt-3">© {new Date().getFullYear()} Demayne Collins. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}