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
      <SectionHeader center title="Our Expertise" lead="Four areas of expertise. One financial vision." />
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
        wide
        title="Why Margo?"
        sub="Every relationship begins with trust."
        lead="Our approach is built around understanding your needs, simplifying your choices and supporting your financial journey."
      />
      <ul className="mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10">
        {WHY_MARGO.map(({ icon, title, text }, i) => {
          const I = ICONS[icon];
          return (
            <li key={title} className="group bg-card px-3 py-4 sm:p-6 lg:p-8 text-center sm:text-left transition-colors duration-300 hover:bg-paper">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: EASE }}
              >
                <I className="mx-auto sm:mx-0 w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 stroke-[1.5] text-accent transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
                <p className="mt-2 sm:mt-3 lg:mt-4 font-serif font-medium text-[16px] sm:text-[22px] lg:text-[24px] leading-[1.15] text-ink">{title}</p>
                <p className="hidden sm:block mt-1.5 text-[15px] leading-relaxed text-ink/65">{text}</p>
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
      <ul className="mt-6 lg:mt-10 grid grid-cols-2 lg:grid-cols-5 gap-2 lg:gap-3">
        {WHO_WE_SERVE.map(({ icon, title, text }, i) => {
          const I = ICONS[icon];
          return (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
              className="group flex lg:block items-center gap-2.5 sm:gap-4 rounded-xl ring-1 ring-ink/10 p-3 sm:p-4 lg:p-5 transition-colors duration-300 hover:ring-accent/60 last:col-span-2 lg:last:col-span-1"
            >
              <span className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-lg bg-alt text-accent flex items-center justify-center transition-colors duration-300 group-hover:bg-brand group-hover:text-on-brand">
                <I className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.6]" aria-hidden />
              </span>
              <span className="block">
                <span className="block lg:mt-4 font-serif font-medium text-[15.5px] sm:text-[19px] lg:text-[21px] leading-[1.12] text-ink">{title}</span>
                <span className="hidden sm:block mt-1 lg:mt-2 text-[13.5px] lg:text-[14px] leading-snug lg:leading-relaxed text-ink/65">{text}</span>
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
              <SectionHeader title="Our Process" sub={PROCESS_SUB} lead={<span className="hidden sm:inline">{PROCESS_LEAD}</span>} />
              <Reveal delay={0.1} className="hidden lg:block">
                <button type="button" onClick={() => open({ source: 'Our Process' })} className={btn('primary', 'mt-6 h-12')}>
                  Begin Your Journey <Arrow />
                </button>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ol>
              {PROCESS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06} className="relative flex items-start gap-4 sm:gap-5 pb-4 sm:pb-6 last:pb-0">
                  {i < PROCESS.length - 1 && (
                    <span aria-hidden className="absolute left-[15px] sm:left-[17px] top-[34px] sm:top-[38px] bottom-0.5 border-l-2 border-dotted border-accent/55" />
                  )}
                  <span className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full bg-paper ring-1 ring-accent/45 text-accent text-[14px] sm:text-[15px] font-semibold tabular flex items-center justify-center">{i + 1}</span>
                  <div className="pt-0.5 sm:pt-1">
                    <p className="font-serif font-medium text-[19px] sm:text-[21px] lg:text-[25px] leading-tight text-ink">{p.title}</p>
                    <p className="hidden sm:block mt-1 text-[14.5px] lg:text-[16px] leading-relaxed text-ink/65 max-w-lg">{p.text}</p>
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

/** About page: the five steps across on desktop; a dotted list of headings on phones. */
export const ProcessHorizontal: React.FC = () => (
  <section className={'bg-paper ' + SECTION}>
    <Container>
      <SectionHeader center title="Our Process" sub={PROCESS_SUB} lead={<span className="hidden sm:inline">{PROCESS_LEAD}</span>} />
      <ol className="hidden sm:grid mt-8 lg:mt-10 gap-2.5 lg:gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.07} className="rounded-xl bg-alt p-5 lg:p-6 last:sm:col-span-2 last:lg:col-span-1">
            <span className="font-serif font-medium text-[34px] leading-none text-accent/60 tabular">0{i + 1}</span>
            <p className="mt-3 font-serif font-medium text-[20px] lg:text-[22px] leading-[1.12] text-ink">{p.title}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-ink/65">{p.text}</p>
          </Reveal>
        ))}
      </ol>
      <ol className="sm:hidden mt-6 mx-auto max-w-[300px]">
        {PROCESS.map((p, i) => (
          <li key={p.title} className="relative flex items-center gap-3.5 pb-3.5 last:pb-0">
            {i < PROCESS.length - 1 && <span aria-hidden className="absolute left-[15px] top-8 bottom-0.5 border-l-2 border-dotted border-accent/55" />}
            <span className="relative z-10 w-8 h-8 shrink-0 rounded-full bg-paper ring-1 ring-accent/45 text-accent text-[14px] font-semibold tabular flex items-center justify-center">{i + 1}</span>
            <span className="font-serif font-medium text-[19px] leading-tight text-ink">{p.title}</span>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);
