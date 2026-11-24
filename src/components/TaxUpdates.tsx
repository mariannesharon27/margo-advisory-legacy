import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TAX_UPDATE_TOPICS, TAX_YEARS } from '../data/margoData';
import { EASE } from './ui';

const Slabs: React.FC<{ title: string; rows: [string, string][] }> = ({ title, rows }) => (
  <div>
    <p className="text-[16px] font-semibold text-ink">{title}</p>
    <table className="mt-2 w-full text-[15px] tabular">
      <thead className="sr-only">
        <tr>
          <th>Taxable income</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([band, rate]) => (
          <tr key={band} className="border-t border-ink/10">
            <td className="py-2 text-ink/70">{band}</td>
            <td className="py-2 text-right font-semibold text-ink">{rate}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Budget & Tax Updates, one tab per financial year. */
export const TaxUpdates: React.FC = () => {
  const [i, setI] = useState(0);
  const y = TAX_YEARS[i];
  return (
    <>
      <ul className="grid sm:grid-cols-2 gap-x-8">
        {TAX_UPDATE_TOPICS.map((t) => (
          <li key={t} className="flex gap-3 py-2 text-[16px] lg:text-[17px] leading-snug text-ink">
            <span aria-hidden className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-accent" />
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-xl ring-1 ring-ink/10 overflow-hidden">
        <div role="tablist" aria-label="Financial year" className="flex border-b border-ink/10 bg-alt">
          {TAX_YEARS.map((t, k) => (
            <button
              key={t.label}
              role="tab"
              id={'tax-tab-' + k}
              aria-selected={k === i}
              aria-controls="tax-panel"
              onClick={() => setI(k)}
              className={'relative h-12 px-5 text-[15px] font-semibold tabular cursor-pointer transition-colors ' + (k === i ? 'text-ink' : 'text-ink/55 hover:text-ink')}
            >
              {t.label}
              {k === i && <motion.span layoutId="tax-year" className="absolute inset-x-5 bottom-0 h-0.5 bg-accent" transition={{ duration: 0.35, ease: EASE }} />}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={y.label}
            id="tax-panel"
            role="tabpanel"
            aria-labelledby={'tax-tab-' + i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="p-5 lg:p-7"
          >
            <div className="grid gap-7 sm:grid-cols-2 sm:gap-10">
              <Slabs title="New tax regime" rows={y.newSlabs} />
              <Slabs title="Old tax regime (below 60 years)" rows={y.oldSlabs} />
            </div>
            <dl className="mt-7 pt-6 border-t border-ink/10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {y.points.map((p) => (
                <div key={p.title}>
                  <dt className="text-[16px] font-semibold text-ink">{p.title}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-ink/68">{p.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[13px] leading-relaxed text-ink/55">
              For general information only. Surcharge and cess are additional, and special rates apply to some income. Please confirm the position that applies to you before filing.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
};
