import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

// Hamburger menu for small screens. items: [{ label, icon, onClick, active }]
export default function MobileMenu({ items, className = 'md:hidden' }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className="w-11 h-11 flex items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-full border-b border-cyan-500/20 bg-slate-950/95 backdrop-blur-xl px-4 py-2 shadow-2xl">
          {items.map(({ label, icon: Icon, onClick, active }) => (
            <button
              key={label}
              onClick={() => { setOpen(false); onClick(); }}
              className={`w-full min-h-[44px] flex items-center gap-3 px-3 rounded-lg text-sm font-medium ${
                active ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />} {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}