import React from 'react';
import { motion } from 'motion/react';
import { BadgeCheck, Check, ChevronRight, Phone, Star } from 'lucide-react';
import { FIRST_STEPS, MARGO_CONTACT, SAMPLE_REVIEWS, SERVICES, SERVICE_EXTRAS, showSample, whatsappLink } from '../data/margoData';
import type { ServiceItem } from '../types';
import { Accent, Arrow, Container, EASE, H2, Link, Reveal, SERVICE_ICONS, asset, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { FaqList } from '../components/Faq';
import { WhatsAppIcon } from '../components/icons';

/** Which review "service" labels belong to each service page. */
const REVIEW_MATCH: Record<string, string[]> = {
  'investment-planning': ['Investment Planning', 'Financial Planning', 'Mutual Funds'],
  'mutual-funds': ['Mutual Funds'],
  'life-insurance': ['Term Insurance', 'LIC Policies', 'Life Insurance'],
  'health-insurance': ['Health Insurance'],
  'itr-services': ['ITR Filing', 'Tax Planning'],
  'financial-planning': ['Financial Planning', 'Full Review', 'Investment Planning'],
};

const shortName = (t: string) => t.replace(' / LIC', '').replace(' (ITR)', '');

/** Supporting photographs for the page: any two that are not this service's own. */
const POOL = ['images/consultation.webp', 'images/family-home.webp', ...SERVICES.map((x) => x.image)];

const Block: React.FC<{ title: React.ReactNode; children: React.ReactNode; className?: string }> = ({ title, children, className = '' }) => (
  <Reveal className={'pt-10 lg:pt-12 ' + className}>
    <H2 className="!text-[24px] sm:!text-[28px] lg:!text-[32px]">{title}</H2>
    <div className="mt-4">{children}</div>
  </Reveal>
);

/**
 * Service detail: a photo banner with the service name, then the content on
 * the right and a sidebar of all services plus a contact card on the left.
 */
export const ServiceDetailPage: React.FC<{ service: ServiceItem }> = ({ service: s }) => {
  const extra = SERVICE_EXTRAS[s.id];
  const { open } = useEnquiry();
  const ask = () => open({ topic: s.topic, source: s.title + ' page' });
  const reviews = SAMPLE_REVIEWS.filter((r) => showSample(r) && (REVIEW_MATCH[s.id] ?? []).includes(r.service)).slice(0, 2);
  const pics = POOL.filter((p) => p !== s.image).slice(0, 2);

  return (
    <>
      {/* Banner */}
      <section className="relative overflow-hidden bg-deep pt-16">
        <img src={asset('images/consultation.webp')} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-deep via-deep/80 to-deep/30" />
        <Container className="relative py-9 lg:py-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-[12px] font-semibold uppercase tracking-[0.16em] text-glow"
          >
            {s.category}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="mt-2 font-serif font-medium text-on-deep text-[30px] sm:text-[40px] lg:text-[48px] leading-[1.05]"
          >
            {s.title}
          </motion.h1>
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            aria-label="Breadcrumb"
            className="mt-4 flex items-center gap-1.5 text-[13px] text-on-deep/65"
          >
            <Link to="/" className="hover:text-on-deep">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden />
            <Link to="/services" className="hover:text-on-deep">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden />
            <span className="text-glow">{shortName(s.title)}</span>
          </motion.nav>
        </Container>
      </section>

      <section className="bg-paper py-12 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:gap-12 lg:grid-cols-12">
            {/* Content */}
            <article className="lg:col-span-8 lg:order-last min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
                className="overflow-hidden rounded-xl bg-alt"
              >
                <img src={asset(s.image)} alt={s.imageAlt} fetchPriority="high" className="w-full aspect-[16/9] object-cover" />
              </motion.div>

              <Block title="Service overview" className="!pt-8">
                <p className="text-[15px] lg:text-[16px] leading-relaxed text-ink/70">{s.description}</p>
                <p className="mt-3 text-[15px] lg:text-[16px] leading-relaxed text-ink/70">
                  <span className="font-semibold text-ink">Who it’s for: </span>
                  {s.whoItIsFor}
                </p>
                {extra?.code && (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent tabular">
                    <BadgeCheck className="w-4 h-4" aria-hidden /> {extra.code}
                  </p>
                )}
              </Block>

              <Block title={<>What’s <Accent>included</Accent></>}>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {s.details.map((d) => (
                    <li key={d} className="flex gap-2.5 text-[15px] text-ink">
                      <span className="w-5 h-5 mt-0.5 shrink-0 rounded-full bg-brand text-on-brand flex items-center justify-center">
                        <Check className="w-3 h-3" aria-hidden />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
                {extra?.outcome && (
                  <blockquote className="mt-7 border-l-[3px] border-accent bg-alt rounded-r-lg px-5 py-4 text-[15px] font-medium leading-relaxed text-ink">
                    You walk away with: {extra.outcome}
                  </blockquote>
                )}
              </Block>

              <Reveal className="pt-10 grid grid-cols-2 gap-3">
                {pics.map((p) => (
                  <div key={p} className="zoom group overflow-hidden rounded-xl bg-alt">
                    <img src={asset(p)} alt="" aria-hidden loading="lazy" className="w-full aspect-[4/3] object-cover" />
                  </div>
                ))}
              </Reveal>

              <Block title={<>Questions we’ll <Accent>answer</Accent></>}>
                <ol className="space-y-2.5">
                  {s.keyQuestions.map((q, i) => (
                    <li key={q} className="flex gap-3 text-[15px] text-ink">
                      <span className="text-[13px] font-semibold text-accent tabular w-6 shrink-0 pt-0.5">0{i + 1}</span>
                      {q}
                    </li>
                  ))}
                </ol>
              </Block>

              <Block title={<>How it <Accent>works</Accent></>}>
                {/* Step by step: numbered circles joined by arrows (across on desktop, down on phones). */}
                <ol className="grid sm:grid-cols-3 gap-0 sm:gap-6">
                  {FIRST_STEPS.map((st, i) => {
                    const last = i === FIRST_STEPS.length - 1;
                    return (
                      <motion.li
                        key={st.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.15, ease: EASE }}
                        className="relative flex sm:flex-col gap-4 sm:gap-0 pb-7 sm:pb-0"
                      >
                        <div className="relative flex sm:items-center shrink-0 flex-col sm:flex-row">
                          <span className="relative z-10 w-12 h-12 shrink-0 rounded-full border-2 border-accent bg-paper text-accent font-semibold text-[16px] flex items-center justify-center tabular transition-colors hover:bg-accent hover:text-paper">
                            {i + 1}
                          </span>
                          {!last && (
                            <>
                              {/* desktop connector */}
                              <span aria-hidden className="hidden sm:flex flex-1 items-center pl-2 pr-1">
                                <motion.span
                                  initial={{ scaleX: 0 }}
                                  whileInView={{ scaleX: 1 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease: EASE }}
                                  className="h-px flex-1 origin-left border-t-2 border-dashed border-accent/40"
                                />
                                <ChevronRight className="w-4 h-4 -ml-1 text-accent" />
                              </span>
                              {/* phone connector */}
                              <span aria-hidden className="sm:hidden absolute left-6 top-12 bottom-[-28px] -translate-x-1/2 border-l-2 border-dashed border-accent/40" />
                            </>
                          )}
                        </div>
                        <div className="sm:mt-4 pt-2 sm:pt-0 sm:pr-4">
                          <p className="font-semibold text-[15px] lg:text-[16px] text-ink">{st.title}</p>
                          <p className="mt-1 text-[13px] lg:text-[14px] leading-relaxed text-ink/60">{st.text}</p>
                        </div>
                      </motion.li>
                    );
                  })}
                </ol>
              </Block>

              {reviews.length > 0 && (
                <Block title={<>What clients <Accent>say</Accent></>}>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {reviews.map((r) => (
                      <figure key={r.name} className="rounded-xl ring-1 ring-ink/8 p-5">
                        <div className="flex gap-0.5 text-[#F5A524]" aria-label="5 out of 5">
                          {Array.from({ length: 5 }).map((_, k) => (
                            <Star key={k} className="w-3.5 h-3.5 fill-current" aria-hidden />
                          ))}
                        </div>
                        <blockquote className="mt-3 text-[14px] leading-relaxed text-ink">“{r.text}”</blockquote>
                        <figcaption className="mt-4 flex items-center gap-2.5">
                          {r.avatar && <img src={asset(r.avatar)} alt="" loading="lazy" className="w-9 h-9 rounded-full object-cover" />}
                          <span>
                            <span className="block text-[13px] font-semibold text-ink">{r.name}</span>
                            <span className="block text-[11px] text-ink/55">{r.city}</span>
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </Block>
              )}

              {extra && (
                <Block title={<>Frequently asked <Accent>questions</Accent></>}>
                  <FaqList items={extra.faqs} />
                </Block>
              )}
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 min-w-0">
              <div className="lg:sticky lg:top-24 space-y-4">
                <nav aria-label="All services" className="rounded-xl bg-alt p-2">
                  {SERVICES.map((x) => {
                    const on = x.id === s.id;
                    const Icon = SERVICE_ICONS[x.iconName];
                    return (
                      <Link
                        key={x.id}
                        to={'/services/' + x.id}
                        aria-current={on ? 'page' : undefined}
                        className={
                          'group flex items-center gap-3 h-12 px-3.5 rounded-lg text-[14px] font-semibold transition-colors ' +
                          (on ? 'bg-brand text-on-brand' : 'text-ink/75 hover:bg-paper hover:text-ink')
                        }
                      >
                        <Icon className={'w-4 h-4 ' + (on ? '' : 'text-accent')} aria-hidden />
                        <span className="flex-grow">{shortName(x.title)}</span>
                        <ChevronRight className="w-4 h-4 opacity-60 transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </Link>
                    );
                  })}
                </nav>

                <div className="relative overflow-hidden rounded-xl bg-deep p-6 text-center">
                  <img src={asset('images/marianne-portrait.webp')} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-20" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-deep/70 to-deep" />
                  <div className="relative">
                    <p className="font-serif font-medium text-[24px] leading-snug text-on-deep">Talk to Marianne about {shortName(s.title).toLowerCase()}</p>
                    <span className="mt-5 mx-auto w-12 h-12 rounded-full bg-glow text-deep flex items-center justify-center">
                      <Phone className="w-5 h-5" aria-hidden />
                    </span>
                    <p className="mt-3 text-[12px] text-on-deep/60">Need help? Talk to her directly</p>
                    <a href={'tel:+91' + MARGO_CONTACT.phone} className="mt-1 block text-[20px] font-semibold text-on-deep tabular">
                      {MARGO_CONTACT.formattedPhone}
                    </a>
                    <div className="mt-5 grid gap-2">
                      <button type="button" onClick={ask} className={btn('light', '!bg-glow !text-deep w-full')}>
                        Book a free call <Arrow />
                      </button>
                      <a href={whatsappLink("Hello Margo, I'd like to ask about " + s.title + '.')} target="_blank" rel="noopener noreferrer" className={btn('outline-light', 'w-full')}>
                        <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
};
