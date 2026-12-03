import React, { useEffect } from 'react';
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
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

  const rows = [
    { icon: WhatsAppIcon, title: 'WhatsApp', text: MARGO_CONTACT.formattedPhone, href: whatsappLink(), ext: true },
    { icon: Phone, title: 'Phone', text: MARGO_CONTACT.formattedPhone, href: 'tel:+91' + MARGO_CONTACT.phone },
    { icon: Mail, title: 'Email', text: MARGO_CONTACT.email, href: 'mailto:' + MARGO_CONTACT.email },
  ];

  return (
    <>
      <PageHeader center title="Let’s Connect" sub="Your next chapter begins here." lead="Investments, insurance or taxation, we’re here to help.">
        <button type="button" onClick={() => open({ source: 'Contact page header' })} className={btn('primary', 'cta-grad h-12 px-7')}>
          Book a Consultation <Arrow />
        </button>
      </PageHeader>

      <section className="bg-paper pb-10 lg:pb-14">
        <Container className="!max-w-[640px]">
          <ul className="rounded-xl ring-1 ring-ink/10 divide-y divide-ink/10 overflow-hidden bg-card">
            {rows.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <a
                  href={r.href}
                  {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-3.5 px-4 py-3.5 sm:px-5 transition-colors hover:bg-alt"
                >
                  <span className="w-10 h-10 shrink-0 rounded-lg bg-alt text-accent flex items-center justify-center transition-colors group-hover:bg-brand group-hover:text-on-brand">
                    <r.icon className="w-[18px] h-[18px]" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-grow">
                    <span className="block text-[12.5px] font-semibold uppercase tracking-[0.12em] text-ink/55">{r.title}</span>
                    <span className="block text-[15.5px] sm:text-[16px] font-medium text-ink tabular [overflow-wrap:anywhere]">{r.text}</span>
                  </span>
                  <ChevronRight className="w-5 h-5 shrink-0 text-ink/40 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </a>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.15} className="mt-4 flex justify-center text-[14px] text-ink/65">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent" aria-hidden /> Margo · {MARGO_CONTACT.location}
            </span>
          </Reveal>
        </Container>
      </section>
    </>
  );
};
