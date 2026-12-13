import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, ShieldCheck, Code, BarChart3, Activity, Globe, BookOpen, Home, MessageSquare, MoreHorizontal } from 'lucide-react';
import NavDropdown from '@/components/NavDropdown';
import { MORE_ITEMS } from '@/components/navLinks';
import { useAuth } from '@/lib/AuthContext';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: Home, color: 'cyan' },
  { label: 'Dashboard', path: '/Analytics', icon: BarChart3, color: 'cyan' },
  { label: 'AI Guard', path: '/AIGuard', icon: ShieldCheck, color: 'cyan' },
  { label: 'Code Scan', path: '/Scanner', icon: Code, color: 'cyan' },
  { label: 'Threat Intel', path: '/ThreatIntel', icon: Globe, color: 'orange' },
  { label: 'Monitoring', path: '/Monitoring', icon: Activity, color: 'cyan' },
  { label: 'Manual', path: '/OperationsManual', icon: BookOpen, color: 'blue' },
];

const colorClasses = {
  cyan: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10',
  orange: 'text-orange-400 border-orange-500/40 bg-orange-500/10',
  blue: 'text-blue-400 border-blue-500/40 bg-blue-500/10',
};

import NavAuthButton from '@/components/landing/NavAuthButton';
import MobileMenu from '@/components/MobileMenu';

export default function AppNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const items = user?.role === 'admin'
    ? [...NAV_ITEMS, { label: 'Feedback', path: '/Feedback', icon: MessageSquare, color: 'blue' }]
    : NAV_ITEMS;
  // "More" sits right after Monitoring on desktop; phones list everything in the menu.
  const moreIndex = items.findIndex((i) => i.path === '/Monitoring') + 1;
  const mobileItems = [...items.slice(0, moreIndex), ...MORE_ITEMS, ...items.slice(moreIndex)];

  return (
    <nav className="border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity shrink-0"
        >
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
            <Shield className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-bold text-white">DDC-AI-Cybersecurity</span>
          <span className="hidden xl:inline text-[10px] font-bold tracking-wider text-green-400 border border-green-500/40 bg-green-500/10 rounded px-1.5 py-0.5">
            AI Security Guardrails
          </span>
        </button>

        {/* Nav Links */}
        <div className="hidden md:flex gap-2 overflow-x-auto min-w-0 flex-1 justify-end">
          {items.map(({ label, path, icon: Icon, color }, idx) => {
            const isActive = location.pathname === path;
            const cls = colorClasses[color];
            return (
              <React.Fragment key={path}>
              {idx === moreIndex && <NavDropdown label="More" icon={MoreHorizontal} items={MORE_ITEMS} />}
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                  isActive
                    ? cls
                    : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
              </React.Fragment>
            );
          })}
        </div>
        <div className="shrink-0 ml-2 flex items-center gap-2">
          <NavAuthButton />
          <MobileMenu items={mobileItems.map(({ label, path, icon }) => ({
            label, icon, active: location.pathname === path, onClick: () => navigate(path),
          }))} />
        </div>
      </div>
    </nav>
  );
}