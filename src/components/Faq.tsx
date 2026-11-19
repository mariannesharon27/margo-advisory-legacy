import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { Faq } from '../types';
import { EASE } from './ui';

/** Animated accordion: one open at a time, numbered, quiet until opened. */
export const FaqList: React.FC<{ items: Faq[]; firstOpen?: boolean }> = ({ items, firstOpen = true }) => {
  const [open, setOpen] = useState<number | null>(firstOpen ? 0 : null);
  const uid = useId();
  return (
    <ul className="border-t border-ink/10">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li
            key={f.q}
            className="border-b border-ink/10"
          >
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${uid}-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="group w-full flex items-center gap-4 text-left py-5 cursor-pointer"
              >
                <span className="text-[12px] font-semibold text-accent tabular w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-grow text-[15px] lg:text-[17px] font-medium text-ink">{f.q}</span>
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
                  <p className="pl-10 pr-12 pb-6 text-[14px] lg:text-[15px] leading-relaxed text-ink/62 max-w-2xl">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
};
