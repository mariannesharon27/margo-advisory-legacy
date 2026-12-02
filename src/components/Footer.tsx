import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { WhatsAppIcon } from './icons';
import { CREDENTIALS, MARGO_CONTACT, SERVICES, whatsappLink } from '../data/margoData';
import type { Route } from '../routing';
import { scrollToTarget } from '../lib/scroll';
import { Accent, Arrow, Container, Link, Reveal, asset, btn } from './ui';
import { Logo } from './Navbar';
import { useEnquiry } from './Enquiry';

/** Footer over a Mumbai night photograph: closing ask, links, legal. */
export const Footer: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <footer className="relative isolate overflow-hidden bg-deep text-white pb-6 lg:pb-5">
      <img src={asset('images/mumbai-night.webp')} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 w-full h-full object-cover opacity-45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-deep/75 via-deep/90 to-deep" />

      <Container className="pt-12 lg:pt-14">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-center pb-9 lg:pb-10 border-b border-white/12">
          <div className="lg:col-span-8">
            <h2 className="font-serif font-medium text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.06] text-white">
              Build your wealth. <Accent deep>Secure your future.</Accent>
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5 lg:items-end lg:justify-end">
            <button type="button" onClick={() => open({ source: 'Footer' })} className={btn('light', '!bg-glow !text-deep h-12')}>
              Schedule a Consultation <Arrow />
            </button>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-lg text-[14px] font-semibold text-white ring-1 ring-inset ring-white/30 hover:ring-white/70 transition-shadow">
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </Reveal>

        <div className="grid gap-x-10 gap-y-7 grid-cols-2 lg:grid-cols-12 pt-9">
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" aria-label="Margo Finserv, home" className="inline-flex items-center gap-2">
              <Logo deep />
            </Link>
            <p className="mt-3 text-[14px] leading-relaxed text-white/65 max-w-sm">
              Comprehensive financial solutions across mutual funds, insurance, taxation and wealth creation, designed around your goals.
            </p>
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-2">Services</h3>
            <ul className="space-y-0.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={'/services/' + s.id} className="inline-flex min-h-8 items-center text-[14px] text-white/75 hover:text-white transition-colors">
                    {s.navTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Quick links" className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-2">Quick Links</h3>
            <ul className="space-y-0.5">
              {[
                ['Home', '/'],
                ['About Us', '/about'],
                ['Services', '/services'],
                ['FAQ', '/faq'],
                ['Contact Us', '/contact'],
              ].map(([n, to]) => (
                <li key={n}>
                  <Link to={to} className="inline-flex min-h-8 items-center text-[14px] text-white/75 hover:text-white transition-colors">
                    {n}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-2">Contact</h3>
            <ul className="space-y-0.5 text-[14px] text-white/75">
              <li>
                <a href={'tel:+91' + MARGO_CONTACT.phone} className="inline-flex min-h-8 items-center gap-2 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-glow" aria-hidden /> {MARGO_CONTACT.formattedPhone}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center gap-2 hover:text-white">
                  <WhatsAppIcon className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={'mailto:' + MARGO_CONTACT.email} className="inline-flex min-h-8 items-center gap-2 hover:text-white break-all">
                  <Mail className="w-3.5 h-3.5 text-glow shrink-0" aria-hidden /> {MARGO_CONTACT.email}
                </a>
              </li>
              <li className="min-h-8 flex items-center text-white/55">{MARGO_CONTACT.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-5 lg:pr-20 border-t border-white/12 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 text-[12px] leading-relaxed text-white/50">
          <div>
            <p className="text-white/70">© {new Date().getFullYear()} Margo Finserv</p>
            <ul className="mt-1 flex flex-col lg:flex-row lg:flex-wrap lg:gap-x-2 tabular">
              <li>AMFI ARN – {CREDENTIALS.arn}</li>
              <li><span aria-hidden className="hidden lg:inline mr-2">·</span>IRDAI Agency Code, Life Insurance Corporation of India – {CREDENTIALS.licCode}</li>
              <li><span aria-hidden className="hidden lg:inline mr-2">·</span>IRDAI Agency Code, ICICI Lombard – {CREDENTIALS.iciciCode}</li>
            </ul>
            <p className="mt-1">Photography: Unsplash</p>
          </div>
          <p className="lg:max-w-md lg:text-right">
            Mutual Fund investments are subject to market risks, read all scheme related documents carefully. Insurance is the subject matter of solicitation.
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget('top')}
            aria-label="Back to top"
            className="hidden lg:flex w-10 h-10 shrink-0 rounded-lg ring-1 ring-white/20 items-center justify-center text-white/60 hover:text-white hover:ring-white/50 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </Container>
    </footer>
  );
};

/** Phones only: WhatsApp and Send enquiry. On home it appears after the first screen. */
export const MobileActionBar: React.FC<{ route: Route }> = ({ route }) => {
  const { open } = useEnquiry();
  const [show, setShow] = useState(route.page !== 'home' && route.page !== 'contact');

  useEffect(() => {
    // Never on Contact; never once the footer comes into view; on home only after the first screen.
    if (route.page === 'contact') {
      setShow(false);
      return;
    }
    const onScroll = () => {
      const footer = document.querySelector('footer');
      const footerIn = !!footer && footer.getBoundingClientRect().top < window.innerHeight - 8;
      const pastHero = route.page !== 'home' || window.scrollY > window.innerHeight * 0.6;
      setShow(pastHero && !footerIn);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Quick actions"
          initial={{ y: '130%' }}
          animate={{ y: 0 }}
          exit={{ y: '130%' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="action-bar lg:hidden fixed inset-x-3 bottom-2.5 z-40 overflow-hidden rounded-xl bg-deep border-2 border-glow shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] mb-[env(safe-area-inset-bottom)]"
        >
          <div className="grid grid-cols-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 h-10 text-on-deep text-[13px] font-semibold border-r-2 border-glow"
            >
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp
            </a>
            <button type="button" onClick={() => open({ source: 'Phone action bar' })} className="flex items-center justify-center gap-2 h-10 text-on-deep text-[13px] font-semibold cursor-pointer">
              <Mail className="w-[15px] h-[15px] text-glow" aria-hidden /> Send enquiry
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
