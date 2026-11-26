import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { Phone, X } from 'lucide-react';
import { HERO, MARGO_CONTACT, SERVICES, whatsappLink } from '../data/margoData';
import { lockScroll } from '../lib/scroll';
import { LeadForm } from './LeadForm';
import { WhatsAppIcon } from './icons';
import { ICONS } from './ui';

type Opts = { topic?: string; source?: string };
type Ctx = { open: (o?: Opts) => void; close: () => void };

const EnquiryContext = createContext<Ctx>({ open: () => {}, close: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

/** Desktop or phone layout, read fresh whenever the drawer opens and on resize. */
function useIsDesktop(trigger: unknown) {
  const q = '(min-width: 1024px)';
  const [d, setD] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const on = () => setD(window.matchMedia(q).matches);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, [trigger]);
  return d;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Right-hand panel of the desktop card: plain navy, the headline, the four services, direct contacts. */
const SidePanel: React.FC = () => (
  <div className="rounded-xl bg-deep h-full flex flex-col p-7">
    <p className="font-serif font-medium text-[28px] leading-[1.15] text-on-deep">
      {HERO.line1} <span className="hl-deep">{HERO.line2}</span>
    </p>
    <p className="mt-2.5 text-[14.5px] leading-relaxed text-on-deep/85">Mutual funds, insurance, taxation and wealth creation, designed around your goals.</p>
    <ul className="mt-5 space-y-2.5">
      {SERVICES.map((s) => {
        const I = ICONS[s.iconName];
        return (
          <li key={s.id} className="flex items-center gap-3 text-[14.5px] font-medium text-on-deep">
            <span className="w-8 h-8 shrink-0 rounded-lg bg-on-deep/10 text-glow flex items-center justify-center">
              <I className="w-4 h-4" aria-hidden />
            </span>
            {s.navTitle}
          </li>
        );
      })}
    </ul>
    <div className="mt-auto pt-5 border-t border-on-deep/15 grid grid-cols-2 gap-6 text-[13.5px]">
      <div>
        <p className="font-semibold text-on-deep">Prefer to chat?</p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 text-on-deep/90 hover:text-on-deep underline underline-offset-4 decoration-on-deep/40">
          <WhatsAppIcon className="w-4 h-4" /> WhatsApp Margo
        </a>
      </div>
      <div className="pl-6 border-l border-on-deep/15">
        <p className="font-semibold text-on-deep">Questions?</p>
        <a href={`tel:+91${MARGO_CONTACT.phone}`} className="mt-1.5 inline-flex items-center gap-1.5 text-on-deep/90 hover:text-on-deep tabular">
          <Phone className="w-3.5 h-3.5" aria-hidden /> {MARGO_CONTACT.formattedPhone}
        </a>
      </div>
    </div>
  </div>
);

/**
 * One enquiry form for the whole site. On desktop it drops down under the
 * navbar as a card the width of the page content; on phones it rises as a
 * bottom sheet.
 */
export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<(Opts & { n: number }) | null>(null);
  const desktop = useIsDesktop(state?.n);

  const open = useCallback((o?: Opts) => setState({ ...o, n: Date.now() }), []);
  const close = useCallback(() => setState(null), []);

  useEffect(() => {
    lockScroll(!!state);
    if (!state) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, close]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 120 || info.velocity.y > 600) close();
  };

  const header = (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 id="enquiry-title" className="font-serif font-medium text-[24px] lg:text-[28px] leading-tight text-ink">
          Book a Consultation
        </h2>
        <p className="mt-1 text-[13px] text-ink/55">Share a few details. Our team will get in touch with you.</p>
        {!desktop && (
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 h-9 pl-2 pr-3.5 rounded-full bg-[#25D366]/12 text-[13px] font-semibold text-[#128C4B] dark:text-[#5BE38F]">
            <span className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center">
              <WhatsAppIcon className="w-3.5 h-3.5 [&_path]:fill-white" />
            </span>
            Rather chat on WhatsApp?
          </a>
        )}
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="w-9 h-9 shrink-0 rounded-lg bg-alt hover:bg-ink hover:text-paper text-ink flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <EnquiryContext.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {state && (
          <motion.div key="enquiry" className="fixed inset-0 z-[70]" initial="hidden" animate="shown" exit="hidden">
            <motion.button
              type="button"
              aria-label="Close enquiry form"
              onClick={close}
              className="absolute inset-0 bg-black/50 backdrop-blur-[3px] cursor-default"
              variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
              transition={{ duration: 0.3 }}
            />

            {desktop ? (
              <div className="absolute inset-x-0 top-[88px] px-5 sm:px-8 pointer-events-none">
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="enquiry-title"
                  data-lenis-prevent
                  variants={{ hidden: { opacity: 0, y: -24, clipPath: 'inset(0 0 100% 0 round 14px)' }, shown: { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 14px)' } }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="pointer-events-auto max-w-[1440px] mx-auto max-h-[calc(100vh-104px)] overflow-y-auto rounded-2xl bg-paper shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)] p-3"
                >
                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-7 px-6 py-5">
                      {header}
                      <div className="mt-4">
                        <LeadForm key={state.n} initialTopic={state.topic} source={state.source} autoFocus />
                      </div>
                    </div>
                    <div className="col-span-5">
                      <SidePanel />
                    </div>
                  </div>
                </motion.div>
              </div>
            ) : (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="enquiry-title"
                data-lenis-prevent
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.6 }}
                onDragEnd={onDragEnd}
                variants={{ hidden: { y: '100%' }, shown: { y: 0 } }}
                transition={{ duration: 0.5, ease: EASE }}
                className="absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto bg-paper rounded-t-2xl shadow-2xl pb-[env(safe-area-inset-bottom)]"
              >
                <div className="sticky top-0 z-10 bg-paper pt-2.5 pb-1 flex justify-center">
                  <span className="w-10 h-1 rounded-full bg-ink/20" />
                </div>
                <div className="px-5 pt-1 pb-6">
                  {header}
                  <div className="mt-4">
                    <LeadForm key={state.n} initialTopic={state.topic} source={state.source} />
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </EnquiryContext.Provider>
  );
};

/** A button that opens the enquiry form. */
export const EnquireButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { topic?: string; source?: string }> = ({
  topic,
  source,
  onClick,
  children,
  ...rest
}) => {
  const { open } = useEnquiry();
  return (
    <button
      type="button"
      onClick={(e) => {
        onClick?.(e);
        open({ topic, source });
      }}
      {...rest}
    >
      {children}
    </button>
  );
};
