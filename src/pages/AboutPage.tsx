import React from 'react';
import { motion } from 'motion/react';
import { BadgeCheck, Ear, Heart, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { JARGON_TRANSLATIONS, MARGO_CONTACT, PROCESS, STATS, VALUES, showSample, whatsappLink } from '../data/margoData';
import { Accent, Arrow, Container, EASE, Eyebrow, Link, Reveal, SECTION, SectionHeader, asset, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { FaqList } from '../components/Faq';
import { WhatsAppIcon } from '../components/icons';
import { Reviews } from './HomePage';

const VALUE_ICONS = [Sparkles, ShieldCheck, Ear, Heart];

/** A figure beside the portrait: big number, small label. */
const Figure: React.FC<{ value: string; label: string; align?: 'left' | 'right'; delay: number }> = ({ value, label, align = 'left', delay }) => (
  <motion.div
    initial={{ opacity: 0, x: align === 'left' ? -16 : 16 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    className={align === 'right' ? 'lg:text-right' : ''}
  >
    <p className="font-sans font-semibold tracking-[-0.03em] text-[28px] lg:text-[36px] leading-none text-ink tabular">{value}</p>
    <p className="mt-1.5 text-[12px] lg:text-[13px] text-ink/55">{label}</p>
  </motion.div>
);

/**
 * About Me: a big centred introduction, figures either side of the portrait,
 * her story, the work process, values and plain-English examples.
 */
export const AboutPage: React.FC = () => {
  const { open } = useEnquiry();
  const figures = [
    ...STATS.filter(showSample).map((s) => ({ value: s.value, label: s.label })),
    { value: 'LIC', label: 'Agency Code ' + MARGO_CONTACT.licAgencyCode },
    { value: 'Mumbai', label: 'Where she works' },
  ];
  const half = Math.ceil(figures.length / 2);
  const left = figures.slice(0, half);
  const right = figures.slice(half);

  return (
    <>
      {/* Introduction */}
      <section className="relative overflow-hidden bg-paper pt-28 lg:pt-32 pb-14 lg:pb-20">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[70%] dot-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
        <Container className="relative">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="flex justify-center">
            <Eyebrow>About me</Eyebrow>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
            className="mt-5 mx-auto max-w-4xl text-center font-serif font-medium text-ink text-[36px] sm:text-[52px] lg:text-[68px] leading-[1.04]"
          >
            I’m Marianne Gomes. <Accent>Your financial partner.</Accent>
          </motion.h1>

          {/* Figures | portrait | figures */}
          <div className="mt-10 lg:mt-14 grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-12">
              {left.map((f, i) => (
                <Figure key={f.label} {...f} delay={0.3 + i * 0.1} />
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
              className="order-1 lg:order-2 relative mx-auto w-full max-w-[460px] lg:w-[460px] aspect-[4/4.2] rounded-2xl overflow-hidden bg-brand"
            >
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.22),transparent_60%)]" />
              <img
                src={asset('images/marianne-cutout.webp')}
                alt={'Portrait of ' + MARGO_CONTACT.advisor}
                fetchPriority="high"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[94%] w-auto max-w-none"
              />
            </motion.div>
            <div className="order-3 grid grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-12">
              {right.map((f, i) => (
                <Figure key={f.label} {...f} align="right" delay={0.35 + i * 0.1} />
              ))}
            </div>
          </div>

          <Reveal className="mt-12 lg:mt-14 mx-auto max-w-2xl text-center">
            <p className="text-[17px] lg:text-[20px] leading-relaxed text-ink/75">
              I help families and professionals in Mumbai make sense of investments, insurance and tax. I listen first, explain
              every option in plain English, and never push a product you don’t need.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => open({ source: 'About me' })} className={btn('primary', 'h-12')}>
                Book a free call <Arrow />
              </button>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn('secondary', 'h-12')}>
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp
              </a>
            </div>
            <p className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] text-ink/55">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-accent" aria-hidden /> LIC Agency Code {MARGO_CONTACT.licAgencyCode}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-accent" aria-hidden /> {MARGO_CONTACT.location}
              </span>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Story */}
      <section className={'bg-alt ' + SECTION}>
        <Container>
          <div className="grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="zoom group overflow-hidden rounded-2xl">
                <img src={asset('images/consultation.webp')} alt="Marianne talking a client through options" loading="lazy" className="w-full aspect-[4/4.4] object-cover" />
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <SectionHeader eyebrow="My story" title={<>Money talk shouldn’t feel <Accent>like a sales pitch.</Accent></>} />
              <Reveal delay={0.1} className="mt-5 space-y-4 text-[15px] lg:text-[16px] leading-relaxed text-ink/70">
                <p>Most people don’t avoid their finances because they don’t care. They avoid them because the usual conversations feel confusing, rushed and transactional.</p>
                <p>I started Margo Advisory to change that. Whether you’re choosing life cover, filing a return or starting your first SIP, you deserve someone calm who explains the options, shares the trade-offs and lets you decide.</p>
              </Reveal>
              <Reveal delay={0.15}>
                <blockquote className="mt-7 border-l-[3px] border-accent pl-5 font-serif text-[20px] lg:text-[24px] leading-snug text-ink">
                  <span className="hl">“You don’t need to know everything about money. You just need to understand yours.”</span>
                </blockquote>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Work process */}
      <section className={'bg-paper ' + SECTION}>
        <Container>
          <SectionHeader center eyebrow="Work process" title={<>How we’ll <Accent>work together.</Accent></>} lead="Every step is explained before it happens. You stay in control the whole way." />
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07} className="relative rounded-xl bg-alt p-5 lg:p-6">
                <span className="font-serif font-medium text-[34px] leading-none text-accent/40 tabular">0{i + 1}</span>
                <p className="mt-4 font-semibold text-[15px] text-ink">{p.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Values */}
      <section className={'bg-alt ' + SECTION}>
        <Container>
          <SectionHeader center eyebrow="What I stand for" title={<>Values you can <Accent>count on.</Accent></>} />
          <div className="mt-10 grid gap-3 grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const I = VALUE_ICONS[i];
              return (
                <Reveal key={v.title} delay={i * 0.07} className="group rounded-xl bg-card ring-1 ring-ink/6 p-5 lg:p-6 transition-transform duration-300 hover:-translate-y-1">
                  <span className="w-10 h-10 rounded-lg bg-alt text-accent flex items-center justify-center transition-colors group-hover:bg-brand group-hover:text-on-brand">
                    <I className="w-5 h-5" aria-hidden />
                  </span>
                  <p className="mt-4 font-serif font-medium text-[18px] lg:text-[20px] text-ink">{v.title}</p>
                  <p className="mt-1 text-[13px] lg:text-[14px] leading-relaxed text-ink/60">{v.text}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Plain English */}
      <section className={'bg-paper ' + SECTION}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader eyebrow="Plain English, always" title={<>Jargon in, <Accent>sense out.</Accent></>} lead="A taste of how I explain things. Tap a term." />
              <Link to="/services" className={btn('secondary', 'mt-7')}>
                See my services <Arrow />
              </Link>
            </div>
            <Reveal className="lg:col-span-8">
              <FaqList items={JARGON_TRANSLATIONS.map((j) => ({ q: j.term, a: j.margoTranslation + ' ' + j.whyItMatters }))} />
            </Reveal>
          </div>
        </Container>
      </section>

      <Reviews />
    </>
  );
};
