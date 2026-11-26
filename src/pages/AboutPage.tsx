import React from 'react';
import { motion } from 'motion/react';
import { BadgeCheck } from 'lucide-react';
import { ABOUT_INTRO, CREDENTIALS, MARGO_CONTACT, VALUES, VISION, whatsappLink } from '../data/margoData';
import { Accent, Arrow, Container, EASE, H2, ICONS, MoreOnMobile, Reveal, SECTION, SectionHeader, asset, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { ProcessHorizontal } from '../components/Sections';
import { WhatsAppIcon } from '../components/icons';
import { Reviews } from '../components/Reviews';

const LEFT = [
  { title: 'AMFI', text: 'ARN – ' + CREDENTIALS.arn, note: 'Mutual fund distributor' },
  { title: 'NISM', text: 'Series V-A Certified', note: 'Mutual fund distribution' },
];
const RIGHT = [
  { title: 'Life Insurance Corporation of India (LIC)', text: 'Agency Code – ' + CREDENTIALS.licCode, note: 'Life insurance' },
  { title: 'ICICI Lombard', text: 'Agency Code – ' + CREDENTIALS.iciciCode, note: 'Health & general insurance' },
];

/** A registration beside the portrait. */
const Registration: React.FC<{ title: string; text: string; note: string; right?: boolean; center?: boolean; delay: number }> = ({ title, text, note, right, center, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: right ? 16 : -16 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    className={'text-center mx-auto max-w-[300px] ' + (center ? '' : right ? 'lg:text-left lg:mx-0' : 'lg:text-right lg:mr-0 lg:ml-auto')}
  >
    <p className={'flex items-start justify-center gap-1.5 lg:gap-2 font-serif font-medium text-[17px] sm:text-[20px] lg:text-[25px] leading-[1.15] text-ink ' + (center ? '' : right ? 'lg:justify-start' : 'lg:justify-end')}>
      <BadgeCheck className="w-4 h-4 lg:w-5 lg:h-5 mt-0.5 shrink-0 text-accent" aria-hidden /> <span className="text-balance">{title}</span>
    </p>
    <p className="mt-1 lg:mt-1.5 text-[12.5px] sm:text-[13.5px] lg:text-[15px] font-semibold text-ink tabular">{text}</p>
    <p className="mt-0.5 text-[12px] sm:text-[13px] lg:text-[14px] text-ink/60">{note}</p>
  </motion.div>
);

export const AboutPage: React.FC = () => {
  const { open } = useEnquiry();
  const [valuesOpen, setValuesOpen] = React.useState(false);
  return (
    <>
      {/* Founder */}
      <section className="relative overflow-hidden bg-paper pt-30 lg:pt-32 pb-10 lg:pb-14">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[70%] dot-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
        <Container className="relative">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="text-center">
            <h1 className="font-serif font-medium text-ink text-[38px] sm:text-[54px] lg:text-[68px] leading-[1.04]">Marianne Sharon Gomes</h1>
            <p className="mt-1.5 font-serif font-medium text-[24px] sm:text-[28px] lg:text-[34px] leading-snug">
              <Accent>Founder, Margo</Accent>
            </p>
          </motion.div>

          {/* Registrations | portrait | registrations */}
          <div className="mt-6 lg:mt-8 grid gap-6 lg:gap-12 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-6 lg:gap-10">
              {LEFT.map((c, i) => (
                <Registration key={c.title} {...c} delay={0.3 + i * 0.1} />
              ))}
            </div>
            <div className="order-1 lg:order-2 flex flex-col items-center gap-4">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
              className="relative mx-auto w-full max-w-[330px] lg:w-[340px] aspect-[4/4.1] rounded-2xl overflow-hidden bg-brand"
            >
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.22),transparent_60%)]" />
              <img
                src={asset('images/marianne-cutout.webp')}
                alt={'Portrait of ' + MARGO_CONTACT.advisor}
                fetchPriority="high"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[97%] w-auto max-w-none"
              />
            </motion.div>
            {/* Income tax experience, in the same style as the registrations, directly below the photograph */}
            <Registration center title="Income Tax Return Filing" text="7 Years of Experience" note="Individuals, professionals and businesses" delay={0.45} />
            </div>
            <div className="order-3 grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-6 lg:gap-10">
              {RIGHT.map((c, i) => (
                <Registration key={c.title} {...c} right delay={0.35 + i * 0.1} />
              ))}
            </div>
          </div>

          <Reveal className="mt-7 lg:mt-8 mx-auto max-w-3xl text-center">
            <p className="text-[16px] lg:text-[19px] leading-relaxed text-ink/75">{ABOUT_INTRO}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => open({ source: 'About Us' })} className={btn('primary', 'h-12')}>
                Book a Consultation <Arrow />
              </button>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn('secondary', 'h-12')}>
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Vision */}
      <section className={'bg-alt ' + SECTION}>
        <Container>
          <div className="grid gap-5 lg:gap-16 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <H2 className="lg:!text-[56px]">The Vision Behind Margo</H2>
              <p className="mt-2 font-serif font-medium text-[22px] lg:text-[29px] leading-snug">
                <Accent>Building financial confidence across generations.</Accent>
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:border-l lg:border-accent/40 lg:pl-10">
              <MoreOnMobile className="space-y-4 text-[16px] lg:text-[18px] leading-relaxed text-ink/75">
                {VISION.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </MoreOnMobile>
            </Reveal>
          </div>
        </Container>
      </section>

      <ProcessHorizontal />

      {/* Values */}
      <section className={'bg-alt ' + SECTION}>
        <Container>
          <SectionHeader center title="Our Core Values" />
          <div className="mt-8 lg:mt-10 grid gap-2.5 sm:gap-3 grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const I = ICONS[v.icon];
              return (
                <Reveal key={v.title} delay={i * 0.07} className="group rounded-xl bg-card ring-1 ring-ink/8 p-3.5 sm:p-5 lg:p-6 text-center lg:text-left">
                  <I className="mx-auto lg:mx-0 w-6 h-6 lg:w-7 lg:h-7 stroke-[1.5] text-accent transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
                  <p className="mt-3 lg:mt-4 font-serif font-medium text-[16px] sm:text-[22px] lg:text-[24px] leading-[1.15] text-ink">{v.title}</p>
                  <p className={(valuesOpen ? 'block' : 'hidden') + ' lg:block mt-1.5 text-[13.5px] lg:text-[15px] leading-snug lg:leading-relaxed text-ink/65'}>{v.text}</p>
                </Reveal>
              );
            })}
          </div>
          <div className="lg:hidden mt-4 text-center">
            <button type="button" aria-expanded={valuesOpen} onClick={() => setValuesOpen((v) => !v)} className="inline-flex items-center min-h-9 text-[14px] font-semibold text-ink underline decoration-accent/60 underline-offset-4 cursor-pointer">
              {valuesOpen ? 'Show less' : 'Read more'}
            </button>
          </div>
        </Container>
      </section>

      <Reviews />
    </>
  );
};
