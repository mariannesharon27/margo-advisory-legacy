import React from 'react';
import { motion } from 'motion/react';
import { MARGO_CONTACT, MEET_MARIANNE, TRUST_BAR } from '../data/margoData';
import { Accent, Arrow, Container, EASE, H2, ICONS, Link, Reveal, SECTION, asset, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { Reviews } from '../components/Reviews';
import { Expertise, ProcessVertical, WhoWeServe, WhyMargo } from '../components/Sections';

export const HomePage: React.FC = () => (
  <>
    <Hero />
    <TrustBar />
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

/** Rising lines behind the headline, drawn once as the page opens. */
const CURVES = [
  'M-40 570 C 480 590, 900 560, 1130 400 S 1370 150, 1500 40',
  'M-40 596 C 500 612, 940 590, 1170 470 S 1390 270, 1500 180',
  'M-40 620 C 520 632, 980 616, 1210 534 S 1410 390, 1500 320',
];

/** One line of the headline, each word rising out of its own mask. */
const Words: React.FC<{ text: string; delay: number }> = ({ text, delay }) => (
  <>
    {text.split(' ').map((w, i) => (
      <React.Fragment key={w}>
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

/** Full-width, centred type: a sans line, a serif italic line, rising lines behind. */
const Hero: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <section className="relative overflow-hidden bg-paper pt-24" aria-labelledby="hero-title">
      <div aria-hidden className="hero-wash absolute inset-0" />
      <svg aria-hidden viewBox="0 0 1440 640" preserveAspectRatio="none" className="absolute inset-0 w-full h-full text-accent opacity-55 sm:opacity-100">
        <defs>
          <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.2" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={CURVES[0] + ' L 1500 700 L -40 700 Z'}
          fill="url(#hero-area)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 1, ease: EASE }}
        />
        {CURVES.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={i === 0 ? 1.8 : 1.1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.45 - i * 0.14 }}
            transition={{ duration: 2.2, delay: 0.25 + i * 0.18, ease: EASE }}
          />
        ))}
      </svg>

      <Container className="relative">
        <div className="mx-auto max-w-6xl lg:min-h-[min(590px,calc(100svh-236px))] flex flex-col items-center justify-center text-center py-12 lg:py-14">
          <h1 id="hero-title" className="text-ink whitespace-nowrap text-[9.9vw] sm:text-[62px] md:text-[72px] lg:text-[92px] xl:text-[100px]">
            <span className="hero-sans">
              <Words text="Dream beyond today." delay={0.1} />
            </span>{' '}
            <span className="hero-serif relative w-fit mx-auto">
              <Words text="Build beyond tomorrow." delay={0.4} />
              <svg aria-hidden viewBox="0 0 600 24" preserveAspectRatio="none" className="absolute right-0 -bottom-[0.13em] w-[46%] h-[0.16em]">
                <motion.path
                  d="M4 18 C 150 4, 380 2, 596 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.75 }}
                  transition={{ duration: 0.9, delay: 1.15, ease: EASE }}
                />
              </svg>
            </span>
          </h1>
          <motion.p {...up(0.65)} className="mt-5 lg:mt-7 max-w-[330px] sm:max-w-[600px] text-[13.5px] sm:text-[15px] lg:text-[16px] leading-relaxed text-ink/75">
            Bringing together investments, insurance and taxation to help individuals, families and businesses build wealth, protect what matters and embrace the future with confidence.
          </motion.p>
          <motion.div {...up(0.8)} className="mt-7 lg:mt-9 grid grid-cols-2 gap-2 sm:gap-3 w-full sm:w-auto">
            <button type="button" onClick={() => open({ source: 'Hero' })} className={btn('primary', 'cta-grad !h-11 !px-2 !text-[13px] sm:!h-14 sm:!px-8 sm:!text-[16px] !font-bold sm:min-w-[250px]')}>
              Book a Consultation <Arrow className="hidden sm:block" />
            </button>
            <Link to="/services" className={btn('secondary', '!h-11 !px-2 !text-[13px] sm:!h-14 sm:!px-8 sm:!text-[16px] !font-bold sm:min-w-[250px] !bg-card ring-[1.5px] sm:ring-2 !ring-ink/80 hover:!bg-ink hover:!text-paper')}>
              Explore Our Services
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

/** Registrations in place of statistics. */
const TrustBar: React.FC = () => (
  <section aria-label="Credentials" className="relative bg-deep text-on-deep">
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
                'flex flex-col items-center text-center px-3 py-5 lg:py-6 border-on-deep/10 ' +
                (i % 2 ? 'border-l ' : '') +
                (i > 1 ? 'border-t lg:border-t-0 ' : '') +
                (i > 0 ? 'lg:border-l' : '')
              }
            >
              <I className="w-6 h-6 stroke-[1.5] text-glow" aria-hidden />
              <span className="mt-2.5 text-[16px] lg:text-[18px] font-semibold leading-tight">{title}</span>
              <span className="mt-1 text-[13px] lg:text-[14px] text-on-deep/70 tabular">{text}</span>
            </motion.li>
          );
        })}
      </ul>
    </Container>
  </section>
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
