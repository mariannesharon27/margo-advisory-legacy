import React from 'react';
import { motion } from 'motion/react';
import { Check, ChevronRight, Info, Phone } from 'lucide-react';
import { MARGO_CONTACT, SERVICES, whatsappLink } from '../data/margoData';
import { SERVICE_FAQS } from '../data/faqs';
import type { ServiceItem } from '../types';
import { Accent, Arrow, Container, Credential, EASE, H2, ICONS, Link, Reveal, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { FaqList } from '../components/Faq';
import { TaxUpdates } from '../components/TaxUpdates';
import { WhatsAppIcon } from '../components/icons';

const Block: React.FC<{ title: React.ReactNode; children: React.ReactNode; className?: string }> = ({ title, children, className = '' }) => (
  <Reveal className={'pt-10 lg:pt-12 ' + className}>
    <H2 className="!text-[29px] sm:!text-[34px] lg:!text-[40px]">{title}</H2>
    <div className="mt-4 lg:mt-5">{children}</div>
  </Reveal>
);

const CheckList: React.FC<{ items: string[]; className?: string }> = ({ items, className = '' }) => (
  <ul className={'space-y-2.5 ' + className}>
    {items.map((d) => (
      <li key={d} className="flex gap-3 text-[16px] lg:text-[17px] leading-snug text-ink">
        <span className="w-5 h-5 mt-0.5 shrink-0 rounded-full bg-brand text-on-brand flex items-center justify-center">
          <Check className="w-3 h-3" aria-hidden />
        </span>
        {d}
      </li>
    ))}
  </ul>
);

/**
 * Service page: a slim dark title banner, then the content beside a sticky
 * sidebar (the open service first, the rest in their usual order, contact box).
 */
export const ServiceDetailPage: React.FC<{ service: ServiceItem }> = ({ service: s }) => {
  const { open } = useEnquiry();
  const ask = (where: string) => open({ topic: s.topic, source: s.title + ' page: ' + where });
  const Icon = ICONS[s.iconName];
  const menu = [s, ...SERVICES.filter((x) => x.id !== s.id)];
  const faqs = SERVICE_FAQS[s.id];
  const single = s.offers.length === 1 ? s.offers[0] : null;
  const wa = whatsappLink('Hello Margo, I would like to know more about ' + s.title + '.');

  return (
    <>
      {/* Banner: about 110px, under the fixed header */}
      <div className="bg-paper pt-24">
        <section className="bg-deep">
          <Container className="min-h-[104px] lg:h-[112px] py-4 flex items-center">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="flex items-center gap-4 w-full">
              <span className="w-12 h-12 lg:w-14 lg:h-14 shrink-0 rounded-xl ring-1 ring-glow/40 text-glow flex items-center justify-center">
                <Icon className="w-6 h-6 lg:w-7 lg:h-7 stroke-[1.5]" aria-hidden />
              </span>
              <div className="min-w-0">
                <h1 className="font-serif font-medium text-on-deep text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.05]">{s.title}</h1>
                <nav aria-label="Breadcrumb" className="mt-1 flex items-center gap-1.5 text-[13px] text-on-deep/65 whitespace-nowrap">
                  <Link to="/" className="hover:text-on-deep">
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden />
                  <Link to="/services" className="hover:text-on-deep">
                    Services
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden />
                  <span className="text-glow truncate">{s.title}</span>
                </nav>
              </div>
            </motion.div>
          </Container>
        </section>
      </div>

      <section className="bg-paper py-8 lg:py-12">
        <Container>
          <div className="grid gap-10 lg:gap-12 lg:grid-cols-12">
            {/* Content */}
            <article className="lg:col-span-8 lg:order-last min-w-0">
              <Reveal>
                {s.tagline && (
                  <p className="mb-5 font-serif font-medium text-[24px] lg:text-[30px] leading-snug">
                    <Accent>{s.tagline}</Accent>
                  </p>
                )}
                <H2 className="!text-[29px] sm:!text-[34px] lg:!text-[40px]">Service Overview</H2>
                <div className="mt-4 space-y-3.5 text-[16px] lg:text-[18px] leading-relaxed text-ink/72">
                  {s.overview.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.whoItIsFor && (
                    <p>
                      <span className="font-semibold text-ink">Who it’s for: </span>
                      {s.whoItIsFor}
                    </p>
                  )}
                </div>
                {s.credentials.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.credentials.map((c) => (
                      <Credential key={c}>{c}</Credential>
                    ))}
                  </div>
                )}
              </Reveal>

              {/* Offerings */}
              <Block title={s.offerTitle}>
                {single ? (
                  <ul className="grid sm:grid-cols-2 gap-px overflow-hidden rounded-xl bg-ink/10 ring-1 ring-ink/10">
                    {single.items.map((d, i) => {
                      const I = ICONS[s.itemIcons?.[i] ?? s.iconName];
                      return (
                        <li key={d} className={'flex items-center gap-4 bg-paper px-4 lg:px-5 py-4 ' + (single.items.length % 2 ? 'last:sm:col-span-2' : '')}>
                          <span className="w-10 h-10 shrink-0 rounded-lg bg-alt text-accent flex items-center justify-center">
                            <I className="w-5 h-5 stroke-[1.6]" aria-hidden />
                          </span>
                          <span className="text-[16px] lg:text-[17px] leading-snug text-ink">{d}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-3 lg:gap-4">
                    {s.offers.map((o) => {
                      const I = ICONS[o.iconName];
                      return (
                        <div key={o.title} className="flex flex-col rounded-xl ring-1 ring-ink/12 p-5 lg:p-6 transition-shadow hover:ring-accent/50">
                          <I className="w-7 h-7 stroke-[1.5] text-accent" aria-hidden />
                          <h3 className="mt-3 font-serif font-medium text-[25px] lg:text-[28px] leading-tight text-ink">{o.title}</h3>
                          {o.note && <p className="mt-1 text-[14.5px] text-ink/60">{o.note}</p>}
                          <CheckList items={o.items} className="mt-4 lg:text-[16px]" />
                          {o.credential && (
                            <p className="mt-auto pt-5">
                              <Credential>{o.credential}</Credential>
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                {s.disclaimer && (
                  <p className="mt-5 flex gap-3 rounded-xl bg-alt px-4 py-3.5 text-[15px] lg:text-[16px] font-medium leading-relaxed text-ink">
                    <Info className="w-5 h-5 mt-0.5 shrink-0 text-accent" aria-hidden />
                    {s.disclaimer}
                  </p>
                )}
              </Block>

              {s.support && (
                <Block title="How We Support You">
                  <CheckList items={s.support} />
                </Block>
              )}

              {s.taxUpdates && (
                <Block title="Budget & Tax Updates">
                  <TaxUpdates />
                </Block>
              )}

              {s.questions && (
                <Block title="Questions We’ll Answer">
                  <ol className="border-t border-ink/10">
                    {s.questions.map((q, i) => (
                      <li key={q} className="flex gap-4 border-b border-ink/10 py-4 text-[16px] lg:text-[18px] leading-snug text-ink">
                        <span className="w-6 shrink-0 text-[13px] font-semibold text-accent tabular pt-0.5">0{i + 1}</span>
                        {q}
                      </li>
                    ))}
                  </ol>
                </Block>
              )}

              {s.steps && (
                <Block title="How It Works">
                  <ol className="grid sm:grid-cols-3 gap-6 lg:gap-8">
                    {s.steps.map((st, i) => (
                      <motion.li
                        key={st.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                        className="border-t-2 border-accent pt-4"
                      >
                        <span className="font-serif font-medium text-[30px] leading-none text-accent tabular">0{i + 1}</span>
                        <p className="mt-2 text-[17px] lg:text-[18px] font-semibold leading-snug text-ink">{st.title}</p>
                        <p className="mt-1.5 text-[15px] lg:text-[16px] leading-relaxed text-ink/68">{st.text}</p>
                      </motion.li>
                    ))}
                  </ol>
                </Block>
              )}

              {faqs && (
                <Block title="Frequently Asked Questions">
                  {faqs.map((g, i) => (
                    <div key={g.title} className={i ? 'mt-9' : ''}>
                      {g.title && <h3 className="mb-3 font-serif font-medium text-[24px] lg:text-[28px] leading-tight text-ink">{g.title}</h3>}
                      <FaqList items={g.items} firstOpen={i === 0} />
                    </div>
                  ))}
                </Block>
              )}

              {/* Closing ask */}
              <Reveal className="mt-10 lg:mt-12 rounded-xl bg-alt p-5 lg:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <p className="font-serif font-medium text-[25px] lg:text-[30px] leading-tight text-ink">Connect With Margo</p>
                  <p className="mt-1 text-[15px] lg:text-[16px] text-ink/65">Let’s discuss your requirements and explore your options.</p>
                </div>
                <button type="button" onClick={() => ask('closing')} className={btn('primary', 'cta-grad h-12 px-6 shrink-0')}>
                  {s.cta} <Arrow />
                </button>
              </Reveal>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 min-w-0">
              <div className="lg:sticky lg:top-[84px] space-y-3">
                <nav aria-label="All services" className="rounded-xl bg-card ring-1 ring-ink/10 p-2">
                  {menu.map((x, i) => {
                    const on = x.id === s.id;
                    const I = ICONS[x.iconName];
                    return (
                      <motion.div key={x.id} initial={{ opacity: 0, y: on ? 14 : -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}>
                        <Link
                          to={'/services/' + x.id}
                          aria-current={on ? 'page' : undefined}
                          className={
                            'group flex items-center gap-3 h-12 px-3.5 rounded-lg text-[15px] font-semibold transition-colors ' +
                            (on ? 'bg-brand text-on-brand' : 'text-ink/75 hover:bg-alt hover:text-ink')
                          }
                        >
                          <I className={'w-[18px] h-[18px] ' + (on ? '' : 'text-accent')} aria-hidden />
                          <span className="flex-grow">{x.navTitle}</span>
                          <ChevronRight className="w-4 h-4 opacity-60 transition-transform group-hover:translate-x-0.5" aria-hidden />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                <div className="rounded-xl bg-deep border-2 border-glow/80 p-5 lg:p-6 text-center">
                  <p className="font-serif font-medium text-[26px] leading-tight text-on-deep">Connect With Margo</p>
                  <p className="mt-2 mx-auto max-w-[270px] text-[14.5px] leading-relaxed text-on-deep/70">Let’s discuss your requirements and explore your options.</p>
                  <a href={'tel:+91' + MARGO_CONTACT.phone} className="mt-4 inline-flex flex-col items-center gap-1.5 text-[20px] font-semibold text-on-deep tabular">
                    <Phone className="w-5 h-5 text-glow" aria-hidden />
                    {MARGO_CONTACT.formattedPhone}
                  </a>
                  <div className="mt-4 grid gap-2">
                    <button type="button" onClick={() => ask('sidebar')} className={btn('light', '!bg-glow !text-deep dark:!text-[#0C111A] w-full h-12')}>
                      Schedule a Consultation <Arrow />
                    </button>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className={btn('outline-light', 'w-full h-12 !ring-glow/45 hover:!ring-glow')}>
                      <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                    </a>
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
