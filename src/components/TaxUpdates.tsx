import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { TAX_YEARS } from '../data/margoData';
import { EASE } from './ui';

const Slabs: React.FC<{ title: string; rows: [string, string][] }> = ({ title, rows }) => (
  <div>
    <p className="text-[15px] font-semibold text-ink">{title}</p>
    <table className="mt-2 w-full text-[14px] tabular">
      <thead className="sr-only">
        <tr>
          <th>Taxable income</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([band, rate]) => (
          <tr key={band} className="border-t border-ink/10">
            <td className="py-1.5 text-ink/70">{band}</td>
            <td className="py-1.5 text-right font-semibold text-ink">{rate}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Tax Slabs & Budget Updates: collapsed by default, one tab per financial year inside. */
export const TaxUpdates: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const y = TAX_YEARS[i];
  return (
    <div className="rounded-xl ring-1 ring-ink/12 overflow-hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="tax-updates"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-4 lg:px-5 py-4 text-left bg-card hover:bg-alt transition-colors cursor-pointer"
      >
        <span>
          <span className="block font-serif font-medium text-[21px] lg:text-[24px] leading-tight text-ink">Tax Slabs & Budget Updates</span>
          <span className="block mt-0.5 text-[13px] text-ink/60">Financial year-wise slabs, rebates and key Budget changes</span>
        </span>
        <ChevronDown className={'w-5 h-5 shrink-0 text-accent transition-transform duration-300 ' + (open ? 'rotate-180' : '')} aria-hidden />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="tax-updates"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden border-t border-ink/10"
          >
            <div role="tablist" aria-label="Financial year" className="flex border-b border-ink/10 bg-alt">
              {TAX_YEARS.map((t, k) => (
                <button
                  key={t.label}
                  role="tab"
                  id={'tax-tab-' + k}
                  aria-selected={k === i}
                  aria-controls="tax-panel"
                  onClick={() => setI(k)}
                  className={'relative h-11 px-5 text-[14px] font-semibold tabular cursor-pointer transition-colors ' + (k === i ? 'text-ink' : 'text-ink/55 hover:text-ink')}
                >
                  {t.label}
                  {k === i && <motion.span layoutId="tax-year" className="absolute inset-x-5 bottom-0 h-0.5 bg-accent" transition={{ duration: 0.35, ease: EASE }} />}
                </button>
              ))}
            </div>
            <div id="tax-panel" role="tabpanel" aria-labelledby={'tax-tab-' + i} className="p-4 lg:p-6">
              <div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
                <Slabs title="New tax regime" rows={y.newSlabs} />
                <Slabs title="Old tax regime (below 60 years)" rows={y.oldSlabs} />
              </div>
              <dl className="mt-6 pt-5 border-t border-ink/10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {y.points.map((p) => (
                  <div key={p.title}>
                    <dt className="text-[15px] font-semibold text-ink">{p.title}</dt>
                    <dd className="mt-1 text-[14px] leading-relaxed text-ink/68">{p.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[12.5px] leading-relaxed text-ink/55">
                For general information only. Surcharge and cess are additional, and special rates apply to some income. Please confirm the position that applies to you before filing.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
