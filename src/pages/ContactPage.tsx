import React, { useEffect } from 'react';
import { Clock, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../components/icons';
import { MARGO_CONTACT, whatsappLink } from '../data/margoData';
import { Accent, Arrow, Container, Reveal, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { PageHeader } from './ServicesPage';
import { FaqSection } from './HomePage';

export const ContactPage: React.FC = () => {
  const { open } = useEnquiry();

  // Links like /contact?topic=Mutual%20Funds open the form, topic filled in.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get('topic') || p.get('enquire')) {
      const t = window.setTimeout(() => open({ topic: p.get('topic') ?? undefined, source: p.get('source') ?? 'Contact link' }), 450);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const methods = [
    {
      icon: FileText,
      title: 'Send an enquiry',
      text: 'A short form. Marianne replies on WhatsApp, a call or email.',
      cta: 'Open the form',
      onClick: () => open({ source: 'Contact page: enquiry' }),
      primary: true,
    },
    {
      icon: WhatsAppIcon,
      title: 'WhatsApp',
      text: MARGO_CONTACT.formattedPhone,
      cta: 'Start a chat',
      href: whatsappLink(),
      ext: true,
    },
    {
      icon: Phone,
      title: 'Call',
      text: MARGO_CONTACT.formattedPhone,
      cta: 'Call now',
      href: `tel:+91${MARGO_CONTACT.phone}`,
    },
    {
      icon: Mail,
      title: 'Email',
      text: MARGO_CONTACT.email,
      cta: 'Write via the form',
      onClick: () => open({ topic: undefined, source: 'Contact page: email' }),
    },
  ];

  return (
    <>
      <PageHeader
        center
        eyebrow="Contact"
        title={<>Start a conversation <Accent>about your money.</Accent></>}
        lead="The first conversation is free, with no obligation. Choose whatever is easiest for you."
      >
        <div className="flex flex-wrap justify-center gap-2.5">
          <button type="button" onClick={() => open({ source: 'Contact page header' })} className={btn('primary', 'h-12')}>
            Send an enquiry <Arrow />
          </button>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn('secondary', 'h-12')}>
            <WhatsAppIcon className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </PageHeader>

      <section className="bg-paper pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {methods.map((m, i) => {
              const inner = (
                <>
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                      m.primary ? 'bg-on-deep/10 text-glow' : 'bg-paper text-accent group-hover:bg-brand group-hover:text-on-brand'
                    }`}
                  >
                    <m.icon className="w-5 h-5" aria-hidden />
                  </span>
                  <span className={`mt-6 block font-serif font-medium text-[22px] ${m.primary ? 'text-on-deep' : 'text-ink'}`}>{m.title}</span>
                  <span className={`mt-1 block text-[14px] break-all ${m.primary ? 'text-on-deep/70' : 'text-ink/60'}`}>{m.text}</span>
                  <span className={`mt-auto pt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold ${m.primary ? 'text-glow' : 'text-ink'}`}>
                    {m.cta} <Arrow />
                  </span>
                </>
              );
              const cls = `group h-full flex flex-col text-left rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 cursor-pointer ${
                m.primary ? 'bg-deep' : 'bg-alt'
              }`;
              return (
                <Reveal key={m.title} delay={i * 0.07}>
                  {m.href ? (
                    <a href={m.href} {...(m.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <button type="button" onClick={m.onClick} className={`${cls} w-full`}>
                      {inner}
                    </button>
                  )}
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2} className="mt-6 flex flex-col sm:flex-row gap-x-8 gap-y-2 text-[14px] text-ink/60">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent" aria-hidden /> {MARGO_CONTACT.advisor} · {MARGO_CONTACT.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" aria-hidden /> Replies on WhatsApp, a call or email, whichever you prefer
            </span>
          </Reveal>
        </Container>
      </section>

      <div className="bg-alt">
        <FaqSection />
      </div>
    </>
  );
};
