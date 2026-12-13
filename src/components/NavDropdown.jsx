import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Dropdown of page links. Used for "More" in the top nav and "Pages" in page headers.
export default function NavDropdown({ label, icon: Icon, items, triggerClassName }) {
  const navigate = useNavigate();
  const location = useLocation();
  const active = items.some((i) => i.path === location.pathname);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className={triggerClassName || `flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${active ? 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10' : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800'}`}>
          {Icon && <Icon className="w-4 h-4" />}
          {label}
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-slate-950 border-slate-700 text-slate-200 z-[60]">
        {items.map(({ label: l, path, icon: ItemIcon }) => (
          <DropdownMenuItem
            key={path}
            onClick={() => navigate(path)}
            className={`cursor-pointer gap-2 focus:bg-slate-800 focus:text-white ${location.pathname === path ? 'text-cyan-400' : ''}`}
          >
            <ItemIcon className="w-4 h-4" /> {l}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}