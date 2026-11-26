import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronDown, ChevronRight, Info, Phone } from 'lucide-react';
import { MARGO_CONTACT, SERVICES, whatsappLink } from '../data/margoData';
import { SERVICE_FAQS } from '../data/faqs';
import type { OfferGroup, ServiceItem } from '../types';
import { Arrow, Container, Credential, EASE, H2, ICONS, Link, Reveal, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { FaqList } from '../components/Faq';
import { FaqGroups } from '../components/FaqGroups';
import { TaxUpdates } from '../components/TaxUpdates';
import { WhatsAppIcon } from '../components/icons';

/* Sized to the client's "90% zoom" reference at a normal 100% zoom. */
const H = '!text-[26px] sm:!text-[30px] lg:!text-[34px]';
const BODY = 'text-[15px] lg:text-[16px] leading-relaxed text-ink/72';

const Block: React.FC<{ title: React.ReactNode; children: React.ReactNode; className?: string }> = ({ title, children, className = '' }) => (
  <Reveal className={'pt-8 lg:pt-10 ' + className}>
    <H2 className={H}>{title}</H2>
    <div className="mt-3.5 lg:mt-4">{children}</div>
  </Reveal>
);

const CheckList: React.FC<{ items: string[]; className?: string }> = ({ items, className = '' }) => (
  <ul className={'space-y-2 ' + className}>
    {items.map((d) => (
      <li key={d} className="flex gap-2.5 text-[14.5px] lg:text-[15px] leading-snug text-ink">
        <span className="w-[18px] h-[18px] mt-px shrink-0 rounded-full bg-brand text-on-brand flex items-center justify-center">
          <Check className="w-2.5 h-2.5" aria-hidden />
        </span>
        {d}
      </li>
    ))}
  </ul>
);

/** One offering card; a long list waits behind "View all services". */
const OfferCard: React.FC<{ o: OfferGroup }> = ({ o }) => {
  const [all, setAll] = useState(false);
  const I = ICONS[o.iconName];
  return (
    <div className="flex flex-col rounded-xl ring-1 ring-ink/12 p-4 lg:p-5 transition-shadow hover:ring-accent/50">
      <div className="flex items-center gap-3">
        <I className="w-6 h-6 shrink-0 stroke-[1.5] text-accent" aria-hidden />
        <h3 className="font-serif font-medium text-[22px] lg:text-[24px] leading-tight text-ink">{o.title}</h3>
      </div>
      {o.note && <p className="mt-1 text-[13.5px] text-ink/60">{o.note}</p>}
      <div className="my-3.5 h-px bg-ink/10" />
      <CheckList items={all && o.allItems ? o.allItems : o.items} />
      {o.allItems && (
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll((v) => !v)}
          className="mt-3.5 self-start inline-flex items-center gap-1 min-h-9 text-[13.5px] font-semibold text-ink underline decoration-accent/60 underline-offset-4 hover:decoration-ink cursor-pointer"
        >
          {all ? 'Show fewer' : 'View all services'}
          <ChevronDown className={'w-4 h-4 transition-transform ' + (all ? 'rotate-180' : '')} aria-hidden />
        </button>
      )}
      {o.credential && (
        <p className="mt-auto pt-4">
          <Credential>{o.credential}</Credential>
        </p>
      )}
    </div>
  );
};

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
      {/* Banner: about 100px, under the fixed header */}
      <div className="bg-paper pt-24">
        <section className="bg-deep">
          <Container className="min-h-[92px] lg:h-[100px] py-3.5 flex items-center">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="flex items-center gap-3.5 w-full min-w-0">
              <span className="w-11 h-11 lg:w-12 lg:h-12 shrink-0 rounded-xl ring-1 ring-glow/40 text-glow flex items-center justify-center">
                <Icon className="w-5 h-5 lg:w-6 lg:h-6 stroke-[1.5]" aria-hidden />
              </span>
              <div className="min-w-0">
                <h1 className="font-serif font-medium text-on-deep text-[25px] sm:text-[30px] lg:text-[36px] leading-[1.05]">{s.title}</h1>
                <nav aria-label="Breadcrumb" className="mt-1 flex items-center gap-1.5 text-[12.5px] text-on-deep/65 whitespace-nowrap min-w-0">
                  <Link to="/" className="hover:text-on-deep">
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden />
                  <Link to="/services" className="hover:text-on-deep">
                    Services
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden />
                  <span className="text-glow truncate">{s.title}</span>
                </nav>
              </div>
            </motion.div>
          </Container>
        </section>
      </div>

      <section className="bg-paper py-7 lg:py-10">
        <Container>
          <div className="grid gap-8 lg:gap-10 lg:grid-cols-12">
            {/* Content */}
            <article className="lg:col-span-8 xl:col-span-9 lg:order-last min-w-0">
              <Reveal>
                <H2 className={H}>Service Overview</H2>
                <div className={'mt-3 space-y-3 ' + BODY}>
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
                  <div className="mt-4 flex flex-wrap gap-2">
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
                        <li key={d} className={'flex items-center gap-3.5 bg-paper px-4 py-3 ' + (single.items.length % 2 ? 'last:sm:col-span-2' : '')}>
                          <span className="w-9 h-9 shrink-0 rounded-lg bg-alt text-accent flex items-center justify-center">
                            <I className="w-[18px] h-[18px] stroke-[1.6]" aria-hidden />
                          </span>
                          <span className="text-[14.5px] lg:text-[15px] leading-snug text-ink">{d}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {s.offers.map((o) => (
                      <OfferCard key={o.title} o={o} />
                    ))}
                  </div>
                )}
                {s.supportNote && <p className={'mt-4 ' + BODY}>{s.supportNote}</p>}
                {s.disclaimer && (
                  <p className="mt-4 flex gap-2.5 rounded-xl bg-alt px-4 py-3 text-[14px] lg:text-[15px] font-medium leading-relaxed text-ink">
                    <Info className="w-[18px] h-[18px] mt-0.5 shrink-0 text-accent" aria-hidden />
                    {s.disclaimer}
                  </p>
                )}
              </Block>

              {s.taxUpdates && (
                <Reveal className="pt-6 lg:pt-8">
                  <TaxUpdates />
                </Reveal>
              )}

              {s.questions && (
                <Block title="Questions We’ll Answer">
                  <ol className="border-t border-ink/10">
                    {s.questions.map((q, i) => (
                      <li key={q} className="flex gap-4 border-b border-ink/10 py-3 text-[15px] lg:text-[16px] leading-snug text-ink">
                        <span className="w-6 shrink-0 text-[12.5px] font-semibold text-accent tabular pt-0.5">0{i + 1}</span>
                        {q}
                      </li>
                    ))}
                  </ol>
                </Block>
              )}

              {s.steps && (
                <Block title="How It Works">
                  <ol className="grid sm:grid-cols-3 gap-5 lg:gap-7">
                    {s.steps.map((st, i) => (
                      <motion.li
                        key={st.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                        className="border-t-2 border-accent pt-3.5"
                      >
                        <span className="font-serif font-medium text-[26px] leading-none text-accent tabular">0{i + 1}</span>
                        <p className="mt-2 text-[16px] font-semibold leading-snug text-ink">{st.title}</p>
                        <p className="mt-1 text-[14px] lg:text-[15px] leading-relaxed text-ink/68">{st.text}</p>
                      </motion.li>
                    ))}
                  </ol>
                </Block>
              )}

              {faqs && (
                <Block title="Frequently Asked Questions">
                  {faqs.length > 1 ? <FaqGroups groups={faqs} /> : <FaqList items={faqs[0].items} />}
                </Block>
              )}

              {/* Closing ask (desktop; on phones the footer carries it) */}
              <Reveal className="hidden lg:flex mt-10 rounded-xl bg-alt p-6 items-center justify-between gap-5">
                <div>
                  <p className="font-serif font-medium text-[26px] leading-tight text-ink">Connect With Margo</p>
                  <p className="mt-1 text-[15px] text-ink/65">Let’s discuss your requirements and explore your options.</p>
                </div>
                <button type="button" onClick={() => ask('closing')} className={btn('primary', 'cta-grad h-12 px-6 shrink-0')}>
                  {s.cta} <Arrow />
                </button>
              </Reveal>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3 min-w-0">
              <div className="lg:sticky lg:top-[80px] space-y-3">
                <nav aria-label="All services" className="rounded-xl bg-card ring-1 ring-ink/10 p-1.5">
                  {menu.map((x, i) => {
                    const on = x.id === s.id;
                    const I = ICONS[x.iconName];
                    return (
                      <motion.div key={x.id} initial={{ opacity: 0, y: on ? 14 : -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}>
                        <Link
                          to={'/services/' + x.id}
                          aria-current={on ? 'page' : undefined}
                          className={
                            'group flex items-center gap-2.5 h-11 px-3 rounded-lg text-[14px] font-semibold transition-colors ' +
                            (on ? 'bg-brand text-on-brand' : 'text-ink/75 hover:bg-alt hover:text-ink')
                          }
                        >
                          <I className={'w-[17px] h-[17px] shrink-0 ' + (on ? '' : 'text-accent')} aria-hidden />
                          <span className="flex-grow leading-tight">{x.navTitle}</span>
                          <ChevronRight className="w-4 h-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" aria-hidden />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Contact box: desktop only; phones have the footer and the action bar */}
                <div className="hidden lg:block rounded-xl bg-deep border-2 border-glow/80 p-5 text-center">
                  <p className="font-serif font-medium text-[23px] leading-tight text-on-deep">Connect With Margo</p>
                  <p className="mt-1.5 mx-auto max-w-[250px] text-[13.5px] leading-relaxed text-on-deep/75">Let’s discuss your requirements and explore your options.</p>
                  <a href={'tel:+91' + MARGO_CONTACT.phone} className="mt-3 inline-flex flex-col items-center gap-1 text-[18px] font-semibold text-on-deep tabular">
                    <Phone className="w-[18px] h-[18px] text-glow" aria-hidden />
                    {MARGO_CONTACT.formattedPhone}
                  </a>
                  <div className="mt-3.5 grid gap-2">
                    <button type="button" onClick={() => ask('sidebar')} className={btn('light', '!bg-glow !text-deep dark:!text-[#0C111A] w-full h-11 !px-3 text-[13.5px]')}>
                      Schedule a Consultation <Arrow />
                    </button>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className={btn('outline-light', 'w-full h-11 !ring-glow/45 hover:!ring-glow')}>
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
