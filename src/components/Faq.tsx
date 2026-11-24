import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { Faq } from '../types';
import { EASE } from './ui';

/** Animated accordion: one open at a time, numbered (from `start`), quiet until opened. */
export const FaqList: React.FC<{ items: (Faq & { n?: number })[]; firstOpen?: boolean; start?: number }> = ({ items, firstOpen = true, start = 1 }) => {
  const [open, setOpen] = useState<string | null>(firstOpen ? (items[0]?.q ?? null) : null);
  const uid = useId();
  return (
    <ul className="border-t border-ink/10">
      {items.map((f, i) => {
        const on = open === f.q;
        return (
          <li key={f.q} className="border-b border-ink/10">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${uid}-${i}`}
                onClick={() => setOpen(on ? null : f.q)}
                className="group w-full flex items-center gap-4 text-left py-4 lg:py-5 cursor-pointer"
              >
                <span className="text-[13px] font-semibold text-accent tabular w-6 shrink-0">{String(f.n ?? start + i).padStart(2, '0')}</span>
                <span className="flex-grow text-[16px] lg:text-[18px] font-medium leading-snug text-ink">{f.q}</span>
                <motion.span
                  animate={{ rotate: on ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center transition-colors ${on ? 'bg-ink text-paper' : 'ring-1 ring-ink/15 text-ink group-hover:ring-ink/40'}`}
                >
                  <Plus className="w-4 h-4" aria-hidden />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`${uid}-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="pl-10 pr-4 lg:pr-12 pb-5 text-[15px] lg:text-[16px] leading-relaxed text-ink/68 max-w-3xl">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
};
