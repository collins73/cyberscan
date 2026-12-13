import React from 'react';
import { LayoutGrid } from 'lucide-react';
import NavDropdown from '@/components/NavDropdown';
import { ALL_PAGES } from '@/components/navLinks';

// "Pages" menu for pages that use their own header instead of the top navigation.
export default function PageJumpMenu() {
  return (
    <NavDropdown
      label="Pages"
      icon={LayoutGrid}
      items={ALL_PAGES}
      triggerClassName="inline-flex items-center gap-2 h-9 px-4 rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium"
    />
  );
}