import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'motion/react';
import { BadgeCheck, BriefcaseBusiness, CalendarCheck, Check, Ear, HandHeart, HeartHandshake, IndianRupee, MessageSquareText, X } from 'lucide-react';
import { FAQS, MARGO_CONTACT, PROCESS, SAMPLE_REVIEWS, SERVICES, STATS, visibleStats, WHY_MARGO_COMPARISON, showSample } from '../data/margoData';
import { Accent, Arrow, Container, EASE, Eyebrow, Link, Reveal, SECTION, SectionHeader, asset, btn, textLink } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { ServiceCard } from '../components/ServiceCard';
import { FaqList } from '../components/Faq';
import { Reviews } from '../components/Reviews';

export { Reviews };

export const HomePage: React.FC = () => (
  <>
    <Hero />
    <AboutStatement />
    <Advantage />
    <Process />
    <Reviews />
    <FaqSection />
  </>
);

/* ------------------------------------------------------------------ Hero */

const up = (d: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease: EASE },
});

/** Big dark word, a light panel with the advisor over its edge, figures, then the services inside the same panel. */
const Hero: React.FC = () => {
  const { open } = useEnquiry();
  const faces = SAMPLE_REVIEWS.filter((r) => r.avatar && showSample(r)).slice(0, 3);
  const stats = visibleStats();

  return (
    <section className="bg-paper pt-[72px] lg:pt-20 pb-4" aria-labelledby="hero-title">
      <div className="max-w-[1440px] mx-auto px-2 sm:px-8">
        <motion.p
          aria-hidden
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE }}
          style={{ fontFamily: "'Instrument Serif', 'Cormorant Garamond', Georgia, serif" }}
          className="select-none text-center font-normal uppercase leading-[0.86] tracking-[-0.06em] sm:tracking-[-0.035em] whitespace-nowrap text-[13vw] sm:text-[12.4vw] lg:text-[12.1vw] 2xl:text-[178px] word-grad"
        >
          Finance Advisor
        </motion.p>

        <div className="relative mt-2 sm:mt-3 rounded-2xl lg:rounded-3xl bg-alt ring-1 ring-ink/5">
          {/* Hero row */}
          {/* Phones: this row fills the first screen down to the buttons; the figures start just below it. */}
          <div className="flex flex-col min-h-[calc(100svh-128px)] lg:grid lg:grid-cols-12 lg:min-h-[420px] xl:min-h-[440px]">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-0 lg:col-span-5">
              <div aria-hidden className="absolute left-1/2 lg:left-[48%] bottom-0 -translate-x-1/2 w-[78%] max-w-[380px] lg:max-w-none aspect-square rounded-full bg-brand/90" />
              <motion.img
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
                src={asset('images/marianne-cutout.webp')}
                alt={MARGO_CONTACT.advisor + ', founder of Margo Advisory'}
                fetchPriority="high"
                className="absolute bottom-0 left-1/2 lg:left-[48%] -translate-x-1/2 h-[96%] sm:h-[104%] lg:h-[118%] max-h-[460px] lg:max-h-none w-auto max-w-none"
              />
            </div>

            <div className="lg:col-span-7 px-5 sm:px-10 lg:pl-4 lg:pr-16 pt-6 pb-8 lg:py-14 flex flex-col justify-center">
              {faces.length > 0 && (
                <motion.div {...up(0.15)} className="hidden sm:flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {faces.map((r) => (
                      <img key={r.name} src={asset(r.avatar!)} alt="" className="w-9 h-9 rounded-full ring-2 ring-alt object-cover" />
                    ))}
                  </div>
                  <span className="h-8 px-3 rounded-full bg-paper text-[12px] font-medium text-ink/75 flex items-center">Trusted by 500+ clients</span>
                </motion.div>
              )}
              <motion.h1 {...up(0.25)} id="hero-title" className="sm:mt-5 font-serif font-medium text-ink text-[32px] sm:text-[44px] lg:text-[52px] xl:text-[56px] leading-[1.04]">
                Financial decisions, <Accent>made clearer.</Accent>
              </motion.h1>
              <motion.p {...up(0.35)} className="mt-4 max-w-md text-[14px] sm:text-[16px] leading-relaxed text-ink/65">
                Honest advice on investments, insurance and tax from {MARGO_CONTACT.advisor}, explained in plain English so you understand every option before you decide.
              </motion.p>
              <motion.div {...up(0.45)} className="mt-7 grid grid-cols-2 gap-2.5 sm:flex">
                <button type="button" onClick={() => open({ source: 'Hero' })} className={btn('primary', 'cta-grad w-full sm:w-auto h-12 px-3 sm:px-5')}>
                  Book a free call <Arrow />
                </button>
                <Link to="/services" className={btn('secondary', 'w-full sm:w-auto h-12 px-3 sm:px-5 bg-paper')}>
                  View services
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Figures */}
          <ul className={'grid grid-cols-2 bg-deep ' + (stats.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
            {stats.map((s, i) => (
              <StatCell
                key={s.label}
                s={s}
                i={i}
                deep
                className={[
                  'px-4 sm:px-10 py-5 lg:py-6 border-on-deep/10',
                  i % 2 ? 'border-l' : '',
                  i > 1 ? 'border-t lg:border-t-0' : '',
                  i > 0 ? 'lg:border-l' : '',
                ].join(' ')}
              />
            ))}
          </ul>

          {/* Services inside the panel */}
          <div id="services" className="px-1 sm:px-8 lg:px-12 pt-12 lg:pt-16 pb-5 sm:pb-8 lg:pb-10">
            <SectionHeader
              center
              eyebrow="Services"
              title={<>Advice for every part <Accent>of your money.</Accent></>}
              lead="From your first SIP to your family’s cover and your tax return, start with one or ask for a complete review. It always begins with a free conversation."
              className="px-3"
            />
            <div className="mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-3">
              {SERVICES.map((s, i) => (
                <ServiceCard key={s.id} s={s} index={i} />
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Link to="/services" className={btn('secondary', 'bg-paper')}>
                See all services <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------- About statement */

const STAT_ICONS = [HeartHandshake, CalendarCheck, BriefcaseBusiness, IndianRupee];

/** Counts up from zero the first time it scrolls into view: "500+" → 0…500, then "+". */
const CountUp: React.FC<{ value: string; deep?: boolean }> = ({ value, deep }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const target = m ? Number(m[2]) : 0;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !m) return;
    const c = animate(0, target, { duration: 1.6, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref} className="tabular">
      {m[1]}
      {n}
      <span className={deep ? 'text-glow' : 'text-accent'}>{m[3]}</span>
    </span>
  );
};

/** One figure: icon, counting number, label. */
const StatCell: React.FC<{ s: (typeof STATS)[number]; i: number; className?: string; deep?: boolean }> = ({ s, i, className = '', deep }) => {
  const Icon = STAT_ICONS[i % STAT_ICONS.length];
  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
      className={'group flex flex-col justify-between gap-2.5 h-full ' + className}
    >
      {/* Icon and number on top; the label sits at the foot so every cell in a row lines up. */}
      <span className="flex items-center gap-2.5 sm:gap-3">
        <Icon className={'w-5 h-5 sm:w-6 sm:h-6 shrink-0 stroke-[1.6] transition-transform duration-300 group-hover:-translate-y-0.5 ' + (deep ? 'text-glow' : 'text-accent')} aria-hidden />
        <span className={'font-sans font-semibold tracking-[-0.03em] text-[26px] sm:text-[30px] lg:text-[34px] leading-none ' + (deep ? 'text-on-deep' : 'text-ink')}>
          <CountUp value={s.value} deep={deep} />
        </span>
      </span>
      <span className={'block text-[12px] sm:text-[13px] leading-snug ' + (deep ? 'text-on-deep/60' : 'text-ink/55')}>{s.label}</span>
    </motion.li>
  );
};

export const Stats: React.FC<{ className?: string }> = ({ className = '' }) => {
  const stats = visibleStats();
  return (
    <ul className={`grid grid-cols-2 lg:grid-cols-4 gap-y-2 ${className}`}>
      {stats.map((s, i) => (
        <StatCell key={s.label} s={s} i={i} className={`py-4 lg:px-6 ${i === 0 ? 'lg:pl-0' : 'lg:border-l border-ink/10'}`} />
      ))}
    </ul>
  );
};

const ABOUT_POINTS = [
  { icon: Ear, title: 'Listens first', text: 'Your story before any product.' },
  { icon: MessageSquareText, title: 'Plain English', text: 'No jargon, ever.' },
  { icon: HandHeart, title: 'No pressure', text: 'You decide, at your pace.' },
];

const AboutStatement: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <section className={`bg-paper ${SECTION}`}>
      <Container>
        <div className="grid gap-10 lg:gap-14 lg:grid-cols-12 lg:items-center">
          {/* Portrait, sized to the text beside it */}
          <Reveal className="lg:col-span-4 relative">
            <div className="zoom group overflow-hidden rounded-2xl bg-alt max-w-[420px] mx-auto lg:mx-0">
              <img src={asset('images/marianne-portrait.webp')} alt={'Portrait of ' + MARGO_CONTACT.advisor} loading="lazy" className="w-full aspect-[4/4.3] object-cover object-top" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
              className="absolute left-3 bottom-3 h-8 px-3 rounded-lg bg-paper/90 backdrop-blur text-[12px] font-semibold text-ink flex items-center gap-1.5 shadow-sm"
            >
              <BadgeCheck className="w-3.5 h-3.5 text-accent" aria-hidden /> LIC Agency Code {MARGO_CONTACT.licAgencyCode}
            </motion.div>
          </Reveal>

          {/* Words */}
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>About Margo</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 font-serif font-medium text-[24px] sm:text-[30px] lg:text-[36px] leading-[1.22] text-ink">
                Hi, I’m Marianne. I help Mumbai families and professionals feel confident about their money.{' '}
                <span className="text-ink/35">No sales targets and no jargon, just your numbers, honest options and a plan you understand before you sign anything.</span>
              </p>
            </Reveal>
            <ul className="mt-8 grid sm:grid-cols-3 border-y border-ink/10">
              {ABOUT_POINTS.map(({ icon: I, title, text }, i) => (
                <Reveal key={title} delay={0.12 + i * 0.08} className={'flex gap-3 py-5 sm:px-5 ' + (i === 0 ? 'sm:pl-0' : 'border-t sm:border-t-0 sm:border-l border-ink/10')}>
                  <I className="w-5 h-5 shrink-0 text-accent mt-0.5" aria-hidden />
                  <span>
                    <span className="block text-[14px] font-semibold text-ink">{title}</span>
                    <span className="block mt-0.5 text-[13px] text-ink/55">{text}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to="/about" className={btn('primary')}>
                Meet Marianne <Arrow />
              </Link>
              <button type="button" onClick={() => open({ source: 'About section' })} className={textLink + ' cursor-pointer'}>
                Book a free call <Arrow />
              </button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};

/* --------------------------------------------------------------- Advantage */

const Advantage: React.FC = () => (
  <section className={'bg-alt ' + SECTION}>
    <Container>
      <SectionHeader center eyebrow="Why Margo" title={<>The difference is in <Accent>how we work.</Accent></>} lead="Good advice starts with listening. Here’s what changes when your advisor is truly on your side." />
      {/* Side by side: the usual way against the Margo way, one row per moment. */}
      <Reveal delay={0.1} className="mt-10 lg:mt-12 max-w-5xl mx-auto">
        <div className="hidden md:grid grid-cols-[180px_1fr_1fr] gap-4 px-6 pb-3 text-[12px] font-semibold uppercase tracking-[0.14em]">
          <span />
          <span className="text-ink/40">The usual way</span>
          <span className="text-accent">The Margo way</span>
        </div>
        <ul className="rounded-2xl bg-paper ring-1 ring-ink/6 divide-y divide-ink/8 overflow-hidden">
          {WHY_MARGO_COMPARISON.map((row, i) => (
            <motion.li
              key={row.topic}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
              className="group grid md:grid-cols-[180px_1fr_1fr] gap-2 md:gap-4 px-5 md:px-6 py-5 md:items-center transition-colors hover:bg-alt/50"
            >
              <p className="text-[14px] font-semibold text-ink">{row.topic}</p>
              <p className="flex items-start gap-2.5 text-[14px] leading-snug text-ink/50">
                <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-ink/6 text-ink/40 flex items-center justify-center">
                  <X className="w-3 h-3" aria-hidden />
                </span>
                {row.traditional}
              </p>
              <p className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-ink">
                <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-brand text-on-brand flex items-center justify-center">
                  <Check className="w-3 h-3" aria-hidden />
                </span>
                {row.margo}
              </p>
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </Container>
  </section>
);

/* ---------------------------------------------------------------- Process */

const Process: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <section className={`bg-paper ${SECTION}`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="How it works"
                title={<>A clear process, <Accent>from hello to plan.</Accent></>}
                lead="Simple, transparent and at your pace. Every step is explained before it happens, so you stay in control."
              />
              <Reveal delay={0.1}>
                <button type="button" onClick={() => open({ source: 'Process' })} className={btn('primary', 'mt-7')}>
                  Start with step one <Arrow />
                </button>
              </Reveal>
            </div>
          </div>
          <ol className="lg:col-span-7 relative">
            <span aria-hidden className="absolute left-[15px] top-4 bottom-4 w-px bg-ink/12" />
            {PROCESS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="relative flex gap-5 pb-8 last:pb-0">
                <span className="relative z-10 w-8 h-8 shrink-0 rounded-full bg-brand text-on-brand flex items-center justify-center">
                  <Check className="w-4 h-4" aria-hidden />
                </span>
                <div className="relative pt-0.5 flex-grow">
                  <span aria-hidden className="absolute -top-3 right-0 font-serif font-semibold text-[56px] leading-none text-ink/[0.05] tabular">
                    0{i + 1}
                  </span>
                  <p className="font-semibold text-[16px] text-ink">{p.title}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink/62 max-w-md">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

/* ------------------------------------------------------------------ FAQ */

export const FaqSection: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <section id="faq" className={`bg-alt ${SECTION}`} aria-labelledby="faq-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="faq-title" eyebrow="FAQ" title={<>Questions, <Accent>answered.</Accent></>} />
            <Reveal delay={0.1} className="mt-6 space-y-3">
              <p className="text-[14px] text-ink/60">Can’t find what you’re looking for?</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => open({ source: 'FAQ' })} className={btn('primary', 'h-10 text-[13px]')}>
                  Ask Marianne <Arrow />
                </button>
                <Link to="/faq" className={btn('secondary', 'h-10 text-[13px]')}>
                  All FAQs
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.05} className="lg:col-span-8">
            <FaqList items={FAQS} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

/* Reused by the services page. */
export const WhyMargo = Advantage;
