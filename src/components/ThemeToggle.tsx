import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function ThemeToggle({ isDark, toggleTheme }: ThemeToggleProps) {
  return (
    <button 
      onClick={toggleTheme}
      title="Toggle theme"
      className="fixed top-6 right-6 z-50 p-3 bg-white/30 dark:bg-slate-800/50 backdrop-blur-md rounded-full shadow-lg border border-white/40 dark:border-slate-700/50 text-slate-800 dark:text-slate-100 hover:bg-white/50 dark:hover:bg-slate-700/60 transition-all hover:scale-110 active:scale-95"
    >
      {isDark ? <Sun size={22} className="text-amber-300" /> : <Moon size={22} className="text-slate-800" />}
    </button>
  );
}
