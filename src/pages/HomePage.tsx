import React from 'react';
import { motion } from 'motion/react';
import { HERO, MARGO_CONTACT, MEET_MARIANNE, TRUST_BAR } from '../data/margoData';
import { Accent, Arrow, Container, EASE, H2, ICONS, Link, Reveal, SECTION, asset, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { Reviews } from '../components/Reviews';
import { Expertise, ProcessVertical, WhoWeServe, WhyMargo } from '../components/Sections';

export const HomePage: React.FC = () => (
  <>
    <Hero />
    <Expertise />
    <MeetMarianne />
    <WhyMargo />
    <WhoWeServe />
    <ProcessVertical />
    <Reviews />
  </>
);

/* ------------------------------------------------------------------ Hero */

const up = (d: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease: EASE },
});

/** One line of the headline, each word rising out of its own mask. */
const Words: React.FC<{ text: string; delay: number }> = ({ text, delay }) => (
  <>
    {text.split(' ').map((w, i) => (
      <React.Fragment key={w + i}>
        {i > 0 && ' '}
        <span className="inline-block overflow-hidden align-bottom px-[0.06em] -mx-[0.06em] pb-[0.16em] -mb-[0.16em]">
          <motion.span className="inline-block" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: delay + i * 0.09, ease: EASE }}>
            {w}
          </motion.span>
        </span>
      </React.Fragment>
    ))}
  </>
);

/** Navy, full width and centred: the line of services, the headline, the intro, two buttons, then the credentials. */
const Hero: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <section className="relative overflow-hidden bg-deep text-on-deep pt-24" aria-labelledby="hero-title">
      {/* A fine grid, fading out towards the edges. Nothing else behind the type. */}
      <div aria-hidden className="hero-grid absolute inset-0" />
      <Container className="relative">
        <div className="mx-auto max-w-5xl lg:min-h-[min(470px,calc(100svh-300px))] flex flex-col items-center justify-center text-center pt-10 pb-9 lg:py-14">
          <motion.p {...up(0)} className="flex items-center gap-3 whitespace-nowrap text-[min(2.45vw,12px)] sm:text-[12px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.22em] text-glow">
            <span aria-hidden className="hidden sm:block w-8 h-px bg-glow/60" />
            {HERO.eyebrow}
            <span aria-hidden className="hidden sm:block w-8 h-px bg-glow/60" />
          </motion.p>
          <h1 id="hero-title" className="mt-4 lg:mt-5 whitespace-nowrap text-[9.4vw] sm:text-[52px] md:text-[60px] lg:text-[72px] xl:text-[78px]">
            <span className="hero-sans">
              <Words text={HERO.line1} delay={0.1} />
            </span>{' '}
            <span className="hero-serif">
              <Words text={HERO.line2} delay={0.35} />
            </span>
          </h1>
          <motion.p {...up(0.6)} className="mt-4 lg:mt-6 max-w-[330px] sm:max-w-[620px] text-[13.5px] sm:text-[15px] lg:text-[16.5px] leading-relaxed text-on-deep/80">
            Bringing together investments, insurance and taxation to help individuals, families and businesses build wealth, protect what matters and embrace the future with confidence.
          </motion.p>
          <motion.div {...up(0.75)} className="mt-6 lg:mt-8 grid grid-cols-2 gap-2 sm:gap-3 w-full sm:w-auto">
            <button type="button" onClick={() => open({ source: 'Hero' })} className={btn('light', '!bg-glow !text-deep dark:!text-[#0C111A] !h-11 !px-2 !text-[13px] sm:!h-[52px] sm:!px-7 sm:!text-[15px] !font-bold sm:min-w-[230px]')}>
              Book a Consultation <Arrow className="hidden sm:block" />
            </button>
            <Link to="/services" className={btn('outline-light', '!h-11 !px-2 !text-[13px] sm:!h-[52px] sm:!px-7 sm:!text-[15px] !font-bold sm:min-w-[230px] !ring-on-deep/45 hover:!bg-on-deep hover:!text-deep')}>
              Explore Our Services
            </Link>
          </motion.div>
        </div>
      </Container>
      <TrustBar />
    </section>
  );
};

/** Registrations in place of statistics: one style for all four. */
const TrustBar: React.FC = () => (
  <div aria-label="Credentials" role="region" className="relative border-t border-on-deep/12">
    <Container>
      <ul className="grid grid-cols-2 lg:grid-cols-4">
        {TRUST_BAR.map(({ icon, title, text }, i) => {
          const I = ICONS[icon];
          return (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: EASE }}
              className={
                'flex flex-col items-center justify-center text-center px-2.5 py-3.5 lg:py-5 border-on-deep/12 ' +
                (i % 2 ? 'border-l ' : '') +
                (i > 1 ? 'border-t lg:border-t-0 ' : '') +
                (i > 0 ? 'lg:border-l' : '')
              }
            >
              <I className="w-5 h-5 stroke-[1.5] text-glow" aria-hidden />
              <span className="mt-1.5 text-[13px] lg:text-[15px] font-semibold leading-snug text-balance">{title}</span>
              <span className="mt-0.5 text-[12px] lg:text-[13px] text-on-deep/70 tabular">{text}</span>
            </motion.li>
          );
        })}
      </ul>
    </Container>
  </div>
);

/* --------------------------------------------------------- Meet Marianne */

const MeetMarianne: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <section className={'bg-paper ' + SECTION}>
      <Container>
        <div className="grid gap-8 lg:gap-16 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="zoom group overflow-hidden rounded-2xl bg-alt max-w-[460px] lg:max-w-none mx-auto">
              <img src={asset('images/marianne-portrait.webp')} alt={'Portrait of ' + MARGO_CONTACT.advisor} loading="lazy" className="w-full aspect-[4/4.4] lg:aspect-[4/4.2] object-cover object-top" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <H2>Meet Marianne Sharon Gomes</H2>
              <p className="mt-2 font-serif font-medium text-[21px] sm:text-[24px] lg:text-[27px] leading-snug">
                <Accent>Founder, Margo</Accent>
              </p>
            </Reveal>
            <Reveal delay={0.08} className="mt-5 space-y-3.5 text-[15px] lg:text-[16.5px] leading-relaxed text-ink/70 max-w-2xl">
              {MEET_MARIANNE.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={0.14} className="mt-7 flex flex-wrap gap-2.5">
              <Link to="/about" className={btn('primary', 'h-12')}>
                About Us <Arrow />
              </Link>
              <button type="button" onClick={() => open({ source: 'Meet Marianne' })} className={btn('secondary', 'h-12')}>
                Book a Consultation
              </button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};
