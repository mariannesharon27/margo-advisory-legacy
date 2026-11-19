import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export type Theme = 'classic' | 'green';
export type Mode = 'light' | 'dark';

const root = () => document.documentElement;
const readTheme = (): Theme => (root().dataset.theme === 'green' ? 'green' : 'classic');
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

function useThemeState() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [mode, setMode] = useState<Mode>(readMode);
  useEffect(() => {
    const on = () => {
      setTheme(readTheme());
      setMode(readMode());
    };
    window.addEventListener('margo-theme', on);
    return () => window.removeEventListener('margo-theme', on);
  }, []);
  return { theme, mode };
}

const SWATCH: Record<Theme, [string, string]> = {
  classic: ['#121824', '#C5A059'],
  green: ['#1D5A3E', '#B8EC70'],
};

/** Theme (Classic / Green) and light/dark mode, in one compact control. */
export const ThemeToggle: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const { theme, mode } = useThemeState();

  const setTheme = (t: Theme) => {
    root().dataset.theme = t;
    save('margo-theme', t);
    sync();
  };
  const toggleMode = () => {
    const m: Mode = mode === 'dark' ? 'light' : 'dark';
    root().dataset.mode = m;
    save('margo-mode', m);
    sync();
  };

  return (
    <div className="flex items-center gap-1.5">
      <div role="group" aria-label="Colour theme" className="flex items-center gap-0.5">
        {(['classic', 'green'] as Theme[]).map((t) => {
          const on = theme === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              aria-label={`${t === 'classic' ? 'Classic' : 'Green'} theme`}
              title={`${t === 'classic' ? 'Classic' : 'Green'} theme`}
              onClick={() => setTheme(t)}
              className={`flex items-center gap-1.5 h-8 px-1.5 cursor-pointer transition-opacity ${on ? 'opacity-100 text-ink' : 'opacity-45 hover:opacity-80 text-ink'}`}
            >
              <span aria-hidden className={'flex -space-x-1 rounded-full p-0.5 ' + (on ? 'ring-[1.5px] ring-accent' : '')}>
                <span className="w-3.5 h-3.5 rounded-full" style={{ background: SWATCH[t][0] }} />
                <span className="w-3.5 h-3.5 rounded-full" style={{ background: SWATCH[t][1] }} />
              </span>
              {!compact && <span className="text-[12px] font-semibold">{t === 'classic' ? 'Classic' : 'Green'}</span>}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={toggleMode}
        aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={mode === 'dark' ? 'Light mode' : 'Dark mode'}
        className="w-9 h-9 flex items-center justify-center text-ink/60 hover:text-ink cursor-pointer transition-colors"
      >
        {mode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
    </div>
  );
};
