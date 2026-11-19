import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { SERVICES } from '../data/margoData';
import { Accent, Container, EASE, Eyebrow } from '../components/ui';
import { ServiceCard } from '../components/ServiceCard';
import { CloseCta } from '../components/Footer';
import { WhyMargo } from './HomePage';

/** Shared header for inner pages. */
export const PageHeader: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  center?: boolean;
}> = ({ eyebrow, title, lead, children, center }) => (
  <section className="relative overflow-hidden bg-paper pt-28 lg:pt-36 pb-10 lg:pb-14">
    <div aria-hidden className="absolute inset-x-0 top-0 h-full dot-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
    <Container className={`relative ${center ? 'text-center' : ''}`}>
      <div className={`max-w-3xl ${center ? 'mx-auto flex flex-col items-center' : ''}`}>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="mt-5 font-serif font-medium text-ink text-[34px] sm:text-[46px] lg:text-[56px] leading-[1.05]"
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            className="mt-4 text-[15px] lg:text-[17px] leading-relaxed text-ink/65 max-w-2xl"
          >
            {lead}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24, ease: EASE }} className="mt-7 max-w-full">
            {children}
          </motion.div>
        )}
      </div>
    </Container>
  </section>
);

const CATEGORIES = ['All', ...Array.from(new Set(SERVICES.map((s) => s.category)))];

export const ServicesPage: React.FC = () => {
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? SERVICES : SERVICES.filter((s) => s.category === cat);
  return (
    <>
      <PageHeader
        center
        eyebrow="Services"
        title={<>Clear advice for <Accent>every part of your money.</Accent></>}
        lead="Investments, protection and tax. Pick the one on your mind, or ask for a full review. Each starts with a free, no-pressure conversation."
      >
        <LayoutGroup>
          <div role="tablist" aria-label="Filter services" className="no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto p-1 rounded-xl bg-alt">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`relative shrink-0 h-9 px-4 rounded-lg text-[13px] font-semibold cursor-pointer transition-colors ${cat === c ? 'text-paper' : 'text-ink/65 hover:text-ink'}`}
              >
                {cat === c && <motion.span layoutId="svc-pill" className="absolute inset-0 rounded-lg bg-ink" transition={{ duration: 0.35, ease: EASE }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </PageHeader>

      <section className="bg-paper pb-16 lg:pb-24">
        <Container>
          <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
            <AnimatePresence mode="popLayout">
              {list.map((s, i) => (
                <ServiceCard key={s.id} s={s} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      <WhyMargo />
      <div className="h-16 lg:h-24 bg-paper" />
      <CloseCta />
    </>
  );
};
