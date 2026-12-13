import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

export default function FounderSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 text-amber-400 text-sm mb-6">
          <Award className="w-4 h-4" /> Why Trust DDC-AI-Cybersecurity
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-5">
          Built by someone who spent a career protecting weapon systems from nation-state adversaries
        </h2>
        <p className="text-slate-400 leading-relaxed mb-4">
          DDC-AI-Cybersecurity was built by a retired U.S. Army Acquisition Lieutenant Colonel and DoD Lead System Security
          Engineer with 15+ years in program protection and anti-tamper engineering — a discipline where the threat
          model is a named, resourced, nation-state adversary and "probably secure" is never good enough. That's the
          standard applied to every verification DDC-AI-Cybersecurity runs.
        </p>
        <p className="text-slate-600 text-xs">
          No affiliation with, or endorsement by, any government agency or employer is stated or implied.
        </p>
      </motion.div>
    </section>
  );
}