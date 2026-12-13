import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Rocket, Briefcase, ArrowRight } from 'lucide-react';

const SEGMENTS = [
  {
    icon: CreditCard,
    tag: 'Fintech & Payments',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    headline: 'Turn remediation into audit evidence',
    copy: 'PCI DSS and SOC 2 auditors want proof a fix works — not another scan log. DDC-AI-Cybersecurity produces adversary-verified remediation reports, showing each fix defeats real FIN7 attack chains.',
    cta: 'See a sample audit report',
    path: '/SampleReport',
  },
  {
    icon: Rocket,
    tag: 'AI-First Startups',
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    headline: 'Stop letting security reviews stall your deals',
    copy: 'Enterprise buyers freeze deals when your AI-generated codebase hits their vendor security review. Attach DDC-AI-Cybersecurity verification reports to security questionnaires and close enterprise deals faster.',
    cta: 'Verify your codebase',
    path: '/Scanner',
  },
  {
    icon: Briefcase,
    tag: 'Agencies & MSPs',
    color: 'text-violet-400 bg-violet-500/10 border-violet-500/30',
    headline: 'Deliverables that justify your fees',
    copy: 'Clients want to see what they paid for, not a pass/fail badge. Hand them adversary-mapped verification reports — polished artifacts that show exactly which threats their code now withstands.',
    cta: 'Preview a client report',
    path: '/SampleReport',
  },
];

export default function SegmentsSection() {
  const navigate = useNavigate();
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Built for Teams That Have to Prove It</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Whoever's asking for evidence — auditors, enterprise buyers, or your own clients — DDC-AI-Cybersecurity produces the artifact.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SEGMENTS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.tag}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all"
            >
              <div className={`inline-flex items-center gap-2 self-start text-xs font-semibold px-2.5 py-1 rounded-full border mb-4 ${s.color}`}>
                <Icon className="w-3.5 h-3.5" /> {s.tag}
              </div>
              <h3 className="text-lg font-bold text-white mb-2.5 leading-snug">{s.headline}</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-1">{s.copy}</p>
              <button
                onClick={() => navigate(s.path)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:gap-2.5 transition-all"
              >
                {s.cta} <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}