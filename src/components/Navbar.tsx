import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './icons';
import { SERVICES, whatsappLink } from '../data/margoData';
import type { Route } from '../routing';
import { lockScroll } from '../lib/scroll';
import { Arrow, EASE, Link, ICONS, btn } from './ui';
import { ThemeToggle } from './ThemeToggle';
import { TopBar } from './TopBar';
import { useEnquiry } from './Enquiry';

/** Wordmark only: "Margo" with a small "Advisory" beneath. */
export const Logo: React.FC<{ deep?: boolean }> = ({ deep }) => (
  <span className="flex flex-col leading-none">
    <span className={'font-serif font-semibold text-[24px] tracking-tight ' + (deep ? 'text-on-deep' : 'text-ink')}>Margo</span>
    <span className={'mt-0.5 text-[9px] font-semibold uppercase tracking-[0.32em] ' + (deep ? 'text-glow' : 'text-accent')}>Advisory</span>
  </span>
);

const LINKS = [
  { name: 'Home', to: '/', match: ['home'] },
  { name: 'About Us', to: '/about', match: ['about'] },
  { name: 'FAQ', to: '/faq', match: ['faq'] },
  { name: 'Contact', to: '/contact', match: ['contact'] },
];

export const Navbar: React.FC<{ route: Route }> = ({ route }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const { open: openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [route]);

  useEffect(() => {
    lockScroll(open);
    document.documentElement.toggleAttribute('data-menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
      document.documentElement.removeAttribute('data-menu-open');
    };
  }, [open]);

  const active = (m: string[]) => m.includes(route.page);
  const link = (on: boolean) =>
    'relative px-3 py-2 text-[14px] font-medium transition-colors after:absolute after:left-3 after:right-3 after:bottom-0.5 after:h-[2px] after:rounded-full after:bg-accent after:origin-left after:transition-transform after:duration-300 ' +
    (on ? 'text-ink after:scale-x-100' : 'text-ink/60 hover:text-ink after:scale-x-0 hover:after:scale-x-100');

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color,translate] duration-300 border-b ${
          /* The top bar slides away on scroll and while the phone menu is open. */
          scrolled || open ? '-translate-y-8' : ''
        } ${
          scrolled || open || route.page === 'service' ? 'bg-paper/90 backdrop-blur-xl border-ink/8 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.25)]' : 'bg-paper/0 border-transparent'
        }`}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-lg">
          Skip to content
        </a>
        <TopBar />
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/" aria-label="Margo Advisory, home" className="shrink-0">
              <Logo />
            </Link>
          </div>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1 absolute left-[43.5%] xl:left-1/2 -translate-x-1/2">
            <Link to="/" className={link(active(['home']))}>
              Home
            </Link>
            <div
              className="relative"
              onMouseEnter={() => {
                window.clearTimeout(closeTimer.current);
                setSvcOpen(true);
              }}
              onMouseLeave={() => {
                closeTimer.current = window.setTimeout(() => setSvcOpen(false), 160);
              }}
            >
              <span className="flex items-center">
                <Link to="/services" className={`${link(['services', 'service'].includes(route.page))} pr-1.5`}>
                  Services
                </Link>
                <button
                  type="button"
                  aria-label="Show all services"
                  aria-expanded={svcOpen}
                  onClick={() => setSvcOpen((v) => !v)}
                  className="w-6 h-8 -ml-1 flex items-center justify-center text-ink/50 hover:text-ink cursor-pointer"
                >
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${svcOpen ? 'rotate-180' : ''}`} />
                </button>
              </span>
              <AnimatePresence>
                {svcOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[720px] origin-top"
                  >
                    <div className="grid grid-cols-2 gap-1 p-2 rounded-2xl bg-card ring-1 ring-ink/8 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.4)]">
                      {SERVICES.map((s) => {
                        const Icon = ICONS[s.iconName];
                        return (
                          <Link key={s.id} to={`/services/${s.id}`} className="flex gap-3 p-3 rounded-xl hover:bg-alt transition-colors">
                            <span className="w-9 h-9 shrink-0 rounded-lg bg-alt text-accent flex items-center justify-center">
                              <Icon className="w-4 h-4" aria-hidden />
                            </span>
                            <span>
                              <span className="block text-[14px] font-semibold text-ink">
                                {s.navTitle}
                                {s.navNote && <span className="font-normal text-ink/55"> – {s.navNote}</span>}
                              </span>
                              <span className="block text-[12px] leading-snug text-ink/55 mt-0.5">{s.short}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {LINKS.slice(1).map((l) => (
              <Link key={l.name} to={l.to} className={link(active(l.match))}>
                {l.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => openEnquiry({ source: 'Navbar' })}
              className={btn('primary', 'cta-grad h-10 px-4 xl:pr-1.5 gap-3 text-[13px]')}
            >
              Book a Consultation
              <span className="w-7 h-7 rounded-md bg-white/20 hidden xl:flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                <Arrow className="w-3.5 h-3.5 !translate-x-0" />
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="lg:hidden w-11 h-11 -mr-2 rounded-lg flex items-center justify-center text-ink cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-paper overflow-y-auto"
          >
            <nav aria-label="Mobile" className="px-5 sm:px-8 pt-1 pb-5 flex flex-col min-h-full">
              <ul>
                {[LINKS[0], { name: 'Services', to: '/services', match: ['services'] }, ...LINKS.slice(1)].map((l, i) => (
                  <motion.li
                    key={l.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.05, duration: 0.35, ease: EASE }}
                    className="border-b border-ink/8"
                  >
                    <Link
                      to={l.to}
                      onNavigate={() => setOpen(false)}
                      className={`group flex items-center justify-between py-2.5 font-serif font-medium text-[20px] ${active(l.match) ? 'text-accent' : 'text-ink'}`}
                    >
                      {l.name}
                      <Arrow className="text-ink/30" />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <p className="mt-4 mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Services</p>
              <div className="grid grid-cols-2 gap-x-4">
                {SERVICES.map((s) => (
                  <Link key={s.id} to={`/services/${s.id}`} onNavigate={() => setOpen(false)} className="flex min-h-9 items-center text-[13.5px] text-ink/75">
                    {s.navTitle}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-ink/60">Theme</span>
                  <ThemeToggle />
                </div>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn('secondary', 'w-full h-11')}>
                  <WhatsAppIcon className="w-[18px] h-[18px]" /> Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openEnquiry({ source: 'Mobile menu' });
                  }}
                  className={btn('primary', 'cta-grad w-full h-11')}
                >
                  Book a Consultation <Arrow />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
