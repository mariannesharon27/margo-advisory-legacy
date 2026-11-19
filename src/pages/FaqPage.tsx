import React from 'react';
import { FAQS, SERVICES, SERVICE_EXTRAS, whatsappLink } from '../data/margoData';
import { Accent, Arrow, Container, Reveal, btn } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { FaqList } from '../components/Faq';
import { WhatsAppIcon } from '../components/icons';
import { PageHeader } from './ServicesPage';

/** Every question on one page, in one list: the general ones first, then each service's. */
const ALL = [...FAQS, ...SERVICES.flatMap((s) => SERVICE_EXTRAS[s.id]?.faqs ?? [])];

export const FaqPage: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title={<>Questions people ask <Accent>before they call.</Accent></>}
        lead="Honest answers about how Margo works, what each service covers and what to expect."
      />
      <section className="bg-paper pb-14 lg:pb-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8 min-w-0">
              <FaqList items={ALL} />
            </Reveal>
            <aside className="lg:col-span-4 min-w-0">
              <div className="lg:sticky lg:top-28 lg:pl-8 lg:border-l border-ink/10">
                <p className="font-serif font-medium text-[22px] leading-snug text-ink">Didn’t find your answer?</p>
                <p className="mt-2 text-[14px] text-ink/60">Ask Marianne directly. There’s no such thing as a silly question.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button type="button" onClick={() => open({ source: 'FAQ page' })} className={btn('primary', 'h-10 text-[13px]')}>
                    Ask a question <Arrow />
                  </button>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn('secondary', 'h-10 text-[13px]')}>
                    <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
};
