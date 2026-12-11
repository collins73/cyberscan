import React from 'react';
import { LogIn, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';

export default function NavAuthButton() {
  const { isAuthenticated, logout, navigateToLogin } = useAuth();

  return (
    <button
      onClick={() => (isAuthenticated ? logout() : navigateToLogin())}
      className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 text-sm font-medium border border-slate-700 hover:border-cyan-500/50 rounded-md px-3 py-1.5 transition-colors whitespace-nowrap shrink-0"
    >
      {isAuthenticated ? <><LogOut className="w-4 h-4" /> Sign Out</> : <><LogIn className="w-4 h-4" /> Sign In</>}
    </button>
  );
}