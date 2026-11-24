import React, { useEffect } from 'react';
import { FileText, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../components/icons';
import { MARGO_CONTACT, whatsappLink } from '../data/margoData';
import { Arrow, Container, Reveal, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { PageHeader } from './ServicesPage';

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
    { icon: FileText, title: 'Enquiry', text: 'Our team will get in touch with you.', cta: 'Open the form', onClick: () => open({ source: 'Contact page: enquiry' }), primary: true },
    { icon: WhatsAppIcon, title: 'WhatsApp', text: MARGO_CONTACT.formattedPhone, cta: 'Start a chat', href: whatsappLink(), ext: true },
    { icon: Phone, title: 'Phone', text: MARGO_CONTACT.formattedPhone, cta: 'Call now', href: 'tel:+91' + MARGO_CONTACT.phone },
    { icon: Mail, title: 'Email', text: MARGO_CONTACT.email, cta: 'Write an email', href: 'mailto:' + MARGO_CONTACT.email },
  ];

  return (
    <>
      <PageHeader
        center
        title="Let’s Connect"
        sub="Your next chapter begins here."
        lead="Whether you’re beginning your investment journey, exploring insurance solutions or seeking taxation support, we’re here to help."
      >
        <button type="button" onClick={() => open({ source: 'Contact page header' })} className={btn('primary', 'cta-grad h-12 px-7')}>
          Book a Consultation <Arrow />
        </button>
      </PageHeader>

      <section className="bg-paper pb-10 lg:pb-14">
        <Container className="!max-w-[1180px]">
          <div className="grid gap-2.5 grid-cols-2 lg:grid-cols-4">
            {methods.map((m, i) => {
              const inner = (
                <>
                  <span className="flex items-center gap-2.5">
                    <m.icon className={'w-5 h-5 shrink-0 ' + (m.primary ? 'text-glow' : 'text-accent')} aria-hidden />
                    <span className={'font-serif font-medium text-[20px] lg:text-[22px] leading-none ' + (m.primary ? 'text-on-deep' : 'text-ink')}>{m.title}</span>
                  </span>
                  <span className={'mt-2.5 block text-[13.5px] lg:text-[14.5px] leading-snug [overflow-wrap:anywhere] tabular ' + (m.primary ? 'text-on-deep/75' : 'text-ink/70')}>{m.text}</span>
                  <span className={'mt-auto pt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold ' + (m.primary ? 'text-glow' : 'text-ink')}>
                    {m.cta} <Arrow />
                  </span>
                </>
              );
              const cls = 'group h-full w-full flex flex-col text-left rounded-xl p-4 lg:p-5 transition-transform duration-300 hover:-translate-y-1 cursor-pointer ' + (m.primary ? 'bg-deep' : 'bg-alt');
              return (
                <Reveal key={m.title} delay={i * 0.06}>
                  {m.href ? (
                    <a href={m.href} {...(m.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <button type="button" onClick={m.onClick} className={cls}>
                      {inner}
                    </button>
                  )}
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.15} className="mt-5 flex justify-center text-[14.5px] text-ink/65">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent" aria-hidden /> Margo · {MARGO_CONTACT.location}
            </span>
          </Reveal>
        </Container>
      </section>
    </>
  );
};
