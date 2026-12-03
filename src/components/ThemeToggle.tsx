import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export type Mode = 'light' | 'dark';

const root = () => document.documentElement;
const readMode = (): Mode => (root().dataset.mode === 'dark' ? 'dark' : 'light');

function save(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    /* private mode */
  }
}

function sync() {
  const colour = getComputedStyle(root()).getPropertyValue('--t-paper').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colour || '#FDFBF7');
  window.dispatchEvent(new Event('margo-theme'));
}

/** Light / dark mode. The site has one colour theme (navy and gold). */
export const ThemeToggle: React.FC<{ label?: boolean }> = ({ label }) => {
  const [mode, setMode] = useState<Mode>(readMode);
  useEffect(() => {
    const on = () => setMode(readMode());
    window.addEventListener('margo-theme', on);
    return () => window.removeEventListener('margo-theme', on);
  }, []);

  const toggle = () => {
    const m: Mode = mode === 'dark' ? 'light' : 'dark';
    root().dataset.mode = m;
    save('margo-mode', m);
    sync();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={mode === 'dark' ? 'Light mode' : 'Dark mode'}
      className="h-9 min-w-9 px-2 inline-flex items-center justify-center gap-2 rounded-lg text-ink/70 hover:text-ink cursor-pointer transition-colors"
    >
      {mode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      {label && <span className="text-[13px] font-semibold">{mode === 'dark' ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  );
};
