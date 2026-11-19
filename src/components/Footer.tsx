import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { WhatsAppIcon } from './icons';
import { MARGO_CONTACT, SERVICES, whatsappLink } from '../data/margoData';
import type { Route } from '../routing';
import { scrollToTarget } from '../lib/scroll';
import { Accent, Arrow, Container, Link, Reveal, asset, btn } from './ui';
import { Logo } from './Navbar';
import { useEnquiry } from './Enquiry';

/** The closing ask now lives inside the footer; pages still mount this, so it renders nothing. */
export const CloseCta: React.FC = () => null;

/** Footer over a Mumbai night photograph: closing ask, links, legal. */
export const Footer: React.FC = () => {
  const { open } = useEnquiry();
  return (
    <footer className="relative isolate overflow-hidden bg-deep text-white pb-24 lg:pb-8">
      <img src={asset('images/mumbai-night.webp')} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 w-full h-full object-cover opacity-45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-deep/75 via-deep/90 to-deep" />

      <Container className="pt-20 lg:pt-28">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end pb-14 lg:pb-20 border-b border-white/12">
          <div className="lg:col-span-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-glow">First conversation is free</p>
            <h2 className="mt-4 font-serif font-medium text-[34px] sm:text-[46px] lg:text-[60px] leading-[1.04] text-white">
              Let’s make your money <Accent deep>make sense.</Accent>
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5 lg:items-end lg:justify-end">
            <button type="button" onClick={() => open({ source: 'Footer' })} className={btn('light', '!bg-glow !text-deep h-12')}>
              Book a free call <Arrow />
            </button>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-lg text-[14px] font-semibold text-white ring-1 ring-inset ring-white/30 hover:ring-white/70 transition-shadow">
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </Reveal>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 pt-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" aria-label="Margo Advisory, home" className="inline-flex items-center gap-2">
              <Logo deep />
            </Link>
            <p className="mt-4 text-[14px] leading-relaxed text-white/60 max-w-xs">
              Plain-English advice on investments, insurance and tax from {MARGO_CONTACT.advisor}, Mumbai.
            </p>
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-3">Services</h3>
            <ul className="space-y-0.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={'/services/' + s.id} className="inline-flex min-h-9 items-center text-[14px] text-white/75 hover:text-white transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-3">Margo</h3>
            <ul className="space-y-0.5">
              {[
                ['Home', '/'],
                ['About me', '/about'],
                ['All services', '/services'],
                ['FAQ', '/faq'],
                ['Contact', '/contact'],
              ].map(([n, to]) => (
                <li key={n}>
                  <Link to={to} className="inline-flex min-h-9 items-center text-[14px] text-white/75 hover:text-white transition-colors">
                    {n}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40 mb-3">Contact</h3>
            <ul className="space-y-0.5 text-[14px] text-white/75">
              <li>
                <a href={'tel:+91' + MARGO_CONTACT.phone} className="inline-flex min-h-9 items-center gap-2 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-glow" aria-hidden /> {MARGO_CONTACT.formattedPhone}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 hover:text-white">
                  <WhatsAppIcon className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </li>
              <li>
                <button type="button" onClick={() => open({ source: 'Footer: email' })} className="inline-flex min-h-9 items-center gap-2 hover:text-white break-all text-left cursor-pointer">
                  <Mail className="w-3.5 h-3.5 text-glow shrink-0" aria-hidden /> {MARGO_CONTACT.email}
                </button>
              </li>
              <li className="min-h-9 flex items-center text-white/50">{MARGO_CONTACT.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 text-[12px] leading-relaxed text-white/45">
          <div>
            <p>© {new Date().getFullYear()} Margo Advisory · {MARGO_CONTACT.advisor} · LIC Agency Code {MARGO_CONTACT.licAgencyCode}</p>
            <p>Photography: Unsplash</p>
          </div>
          <p className="lg:max-w-md lg:text-right">
            Mutual fund investments are subject to market risks; read all scheme-related documents carefully. Insurance is the subject matter of solicitation.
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
  const [show, setShow] = useState(route.page !== 'home');

  useEffect(() => {
    if (route.page !== 'home') {
      setShow(true);
      return;
    }
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
          className="action-bar lg:hidden fixed inset-x-3 bottom-3 z-40 rounded-xl bg-deep/95 backdrop-blur-md shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] mb-[env(safe-area-inset-bottom)]"
        >
          <div className="grid grid-cols-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 h-14 text-on-deep text-[14px] font-semibold border-r border-on-deep/10"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" /> WhatsApp
            </a>
            <button type="button" onClick={() => open({ source: 'Phone action bar' })} className="flex items-center justify-center gap-2 h-14 text-on-deep text-[14px] font-semibold cursor-pointer">
              <Mail className="w-4 h-4 text-glow" aria-hidden /> Send enquiry
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
