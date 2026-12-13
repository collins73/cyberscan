import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, ShieldCheck, FileText, Download, ArrowLeft, Github, Code, Crosshair,
  Search, GitPullRequest, BarChart3, Bell, Activity, Globe, Lock, BookOpen, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ManualBlocks from '@/components/manual/ManualBlocks';
import { SECTIONS, MANUAL_VERSION } from '@/components/manual/manualSections';
import { downloadWord, downloadPDF } from '@/components/manual/manualExport';

const ICONS = {
  shield: Shield, shieldCheck: ShieldCheck, book: BookOpen, chart: BarChart3, search: Search,
  pr: GitPullRequest, globe: Globe, activity: Activity, bell: Bell, code: Code, lock: Lock,
  github: Github, crosshair: Crosshair, check: CheckCircle,
};

const colorClasses = {
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  blue: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  green: 'text-green-400 bg-green-500/10 border-green-500/30',
  orange: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
  violet: 'text-violet-400 bg-violet-500/10 border-violet-500/30',
  rose: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
  amber: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  teal: 'text-teal-400 bg-teal-500/10 border-teal-500/30',
};

export default function OperationsManual() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDIxNywyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30 pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="p-2.5 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
              <Shield className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Operations Manual</h1>
              <p className="text-slate-400 text-sm">DDC-AI-Cybersecurity End-User Guide · v{MANUAL_VERSION}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={downloadWord} variant="outline" className="border-blue-500/40 text-blue-400 hover:bg-blue-500/10 gap-2">
              <FileText className="w-4 h-4" /> Download Word
            </Button>
            <Button onClick={downloadPDF} className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold gap-2 hover:opacity-90">
              <Download className="w-4 h-4" /> Download PDF
            </Button>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 mb-8">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-400" /> Table of Contents
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SECTIONS.map((sec) => {
              const Icon = ICONS[sec.icon];
              return (
                <a key={sec.id} href={`#${sec.id}`} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 text-sm py-1 transition-colors">
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                  {sec.title}
                </a>
              );
            })}
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {SECTIONS.map((sec) => {
            const Icon = ICONS[sec.icon];
            return (
              <div key={sec.id} id={sec.id} className="bg-slate-900/60 border border-slate-700/40 rounded-2xl p-6 scroll-mt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg border ${colorClasses[sec.color]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-white">{sec.title}</h2>
                </div>
                <ManualBlocks content={sec.content} />
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-slate-600 text-sm pb-10">
          <p>DDC-AI-Cybersecurity Operations Manual · Version {MANUAL_VERSION}</p>
          <p className="mt-1">© {new Date().getFullYear()} Demayne Collins. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}