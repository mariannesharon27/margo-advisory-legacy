import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/margoData';
import { Accent, Container, EASE } from '../components/ui';
import { ServiceCard } from '../components/ServiceCard';
import { WhoWeServe, WhyMargo } from '../components/Sections';

/** Shared header for inner pages. */
export const PageHeader: React.FC<{
  title: React.ReactNode;
  /** Accent line under the heading. */
  sub?: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  center?: boolean;
}> = ({ title, sub, lead, children, center }) => (
  <section className="relative overflow-hidden bg-paper pt-32 lg:pt-36 pb-8 lg:pb-10">
    <div aria-hidden className="absolute inset-x-0 top-0 h-full dot-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
    <Container className={`relative ${center ? 'text-center' : ''}`}>
      <div className={`max-w-3xl ${center ? 'mx-auto flex flex-col items-center' : ''}`}>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="font-serif font-medium text-ink text-[38px] sm:text-[50px] lg:text-[62px] leading-[1.04]"
        >
          {title}
        </motion.h1>
        {sub && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="mt-2 font-serif font-medium text-[22px] sm:text-[26px] lg:text-[30px] leading-snug"
          >
            <Accent>{sub}</Accent>
          </motion.p>
        )}
        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
            className="mt-3 text-[15px] lg:text-[17px] leading-relaxed text-ink/65 max-w-2xl"
          >
            {lead}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: EASE }} className="mt-6 max-w-full">
            {children}
          </motion.div>
        )}
      </div>
    </Container>
  </section>
);

export const ServicesPage: React.FC = () => (
  <>
    <PageHeader center title="Our Expertise" lead="Solutions for your ambitions, your security and your future." />
    <section className="bg-paper pb-12 lg:pb-16">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} s={s} index={i} />
          ))}
        </div>
      </Container>
    </section>
    <WhyMargo />
    <WhoWeServe />
  </>
);
