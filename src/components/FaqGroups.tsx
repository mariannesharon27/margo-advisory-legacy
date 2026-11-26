import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { FaqGroup } from '../types';
import { EASE } from './ui';
import { FaqList } from './Faq';

/**
 * Two-level FAQ: categories closed by default, one open at a time,
 * each holding its own expandable questions.
 */
export const FaqGroups: React.FC<{ groups: FaqGroup[] }> = ({ groups }) => {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="rounded-xl ring-1 ring-ink/12 divide-y divide-ink/10 overflow-hidden">
      {groups.map((g) => {
        const on = open === g.title;
        const id = 'faq-group-' + g.title.toLowerCase().replace(/[^a-z]+/g, '-');
        return (
          <div key={g.title}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={id}
                onClick={() => setOpen(on ? null : g.title)}
                className={'w-full flex items-center justify-between gap-4 px-4 lg:px-5 py-4 text-left transition-colors cursor-pointer ' + (on ? 'bg-alt' : 'bg-card hover:bg-alt')}
              >
                <span className="text-[16px] lg:text-[17px] font-semibold text-ink">
                  {g.title}
                  <span className="ml-2 text-[13px] font-medium text-ink/45 tabular">{g.items.length}</span>
                </span>
                <ChevronDown className={'w-5 h-5 shrink-0 text-accent transition-transform duration-300 ' + (on ? 'rotate-180' : '')} aria-hidden />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={id}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="px-4 lg:px-5 pb-2 [&>ul]:border-t-0">
                    <FaqList items={g.items} firstOpen={false} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
