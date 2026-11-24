import React from 'react';
import { motion } from 'motion/react';
import { PROCESS, SERVICES, WHO_WE_SERVE, WHY_MARGO } from '../data/margoData';
import { Arrow, Container, EASE, ICONS, Reveal, SECTION, SectionHeader, btn } from './ui';
import { useEnquiry } from './Enquiry';
import { ServiceCard } from './ServiceCard';

/** The four services: one row on desktop, two by two on phones. */
export const Expertise: React.FC = () => (
  <section id="services" className={'bg-alt ' + SECTION}>
    <Container>
      <SectionHeader center title="Our Expertise" lead="Solutions for your ambitions, your security and your future." />
      <div className="mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.id} s={s} index={i} />
        ))}
      </div>
    </Container>
  </section>
);

/** Six reasons in one ruled grid. */
export const WhyMargo: React.FC = () => (
  <section className={'bg-alt ' + SECTION}>
    <Container>
      <SectionHeader
        center
        title="Why Margo?"
        sub="Every relationship begins with trust."
        lead="Our approach is built around understanding your needs, simplifying your choices and supporting your financial journey."
      />
      <ul className="mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10">
        {WHY_MARGO.map(({ icon, title, text }, i) => {
          const I = ICONS[icon];
          return (
            <li key={title} className="group bg-card p-4 sm:p-6 lg:p-8 transition-colors duration-300 hover:bg-paper">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: EASE }}
              >
                <I className="w-6 h-6 lg:w-7 lg:h-7 stroke-[1.5] text-accent transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
                <p className="mt-3 lg:mt-4 font-serif font-medium text-[18px] sm:text-[22px] lg:text-[24px] leading-[1.12] text-ink">{title}</p>
                <p className="mt-1.5 text-[13px] sm:text-[15px] leading-snug sm:leading-relaxed text-ink/65">{text}</p>
              </motion.div>
            </li>
          );
        })}
      </ul>
    </Container>
  </section>
);

/** Audiences: compact cards, one row on desktop. */
export const WhoWeServe: React.FC<{ className?: string }> = ({ className = 'bg-paper' }) => (
  <section className={className + ' ' + SECTION}>
    <Container>
      <SectionHeader center title="Who We Serve" />
      <ul className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 lg:gap-3">
        {WHO_WE_SERVE.map(({ icon, title, text }, i) => {
          const I = ICONS[icon];
          return (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
              className="group flex lg:block gap-4 rounded-xl ring-1 ring-ink/10 p-4 lg:p-5 transition-colors duration-300 hover:ring-accent/60"
            >
              <span className="w-10 h-10 shrink-0 rounded-lg bg-alt text-accent flex items-center justify-center transition-colors duration-300 group-hover:bg-brand group-hover:text-on-brand">
                <I className="w-5 h-5 stroke-[1.6]" aria-hidden />
              </span>
              <span className="block">
                <span className="block lg:mt-4 font-serif font-medium text-[19px] lg:text-[21px] leading-[1.12] text-ink">{title}</span>
                <span className="mt-1 lg:mt-2 block text-[13.5px] lg:text-[14px] leading-snug lg:leading-relaxed text-ink/65">{text}</span>
              </span>
            </motion.li>
          );
        })}
      </ul>
    </Container>
  </section>
);

const PROCESS_SUB = 'From the first conversation to lasting confidence.';
const PROCESS_LEAD = 'A structured, transparent approach designed around your financial priorities.';

/** Home page: the five steps down a line, heading alongside. */
export const ProcessVertical: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <section className={'bg-alt ' + SECTION}>
      <Container>
        <div className="grid gap-8 lg:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader title="Our Process" sub={PROCESS_SUB} lead={PROCESS_LEAD} />
              <Reveal delay={0.1} className="hidden lg:block">
                <button type="button" onClick={() => open({ source: 'Our Process' })} className={btn('primary', 'mt-6 h-12')}>
                  Begin Your Journey <Arrow />
                </button>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ol className="relative">
              <motion.span
                aria-hidden
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE }}
                className="absolute left-[17px] top-5 bottom-8 w-px origin-top bg-accent/35"
              />
              {PROCESS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06} className="relative flex gap-5 pb-6 last:pb-0">
                  <span className="relative z-10 w-9 h-9 shrink-0 rounded-full bg-paper ring-1 ring-accent/45 text-accent text-[15px] font-semibold tabular flex items-center justify-center">{i + 1}</span>
                  <div className="pt-1">
                    <p className="font-serif font-medium text-[21px] lg:text-[25px] leading-tight text-ink">{p.title}</p>
                    <p className="mt-1 text-[14.5px] lg:text-[16px] leading-relaxed text-ink/65 max-w-lg">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <button type="button" onClick={() => open({ source: 'Our Process' })} className={btn('primary', 'lg:!hidden mt-7 w-full h-12')}>
              Begin Your Journey <Arrow />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

/** About page: the same five steps across. */
export const ProcessHorizontal: React.FC = () => (
  <section className={'bg-paper ' + SECTION}>
    <Container>
      <SectionHeader center title="Our Process" sub={PROCESS_SUB} lead={PROCESS_LEAD} />
      <ol className="mt-8 lg:mt-10 grid gap-2.5 lg:gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.07} className="rounded-xl bg-alt p-5 lg:p-6 last:sm:col-span-2 last:lg:col-span-1">
            <span className="font-serif font-medium text-[34px] leading-none text-accent/60 tabular">0{i + 1}</span>
            <p className="mt-3 font-serif font-medium text-[20px] lg:text-[22px] leading-[1.12] text-ink">{p.title}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-ink/65">{p.text}</p>
          </Reveal>
        ))}
      </ol>
    </Container>
  </section>
);
