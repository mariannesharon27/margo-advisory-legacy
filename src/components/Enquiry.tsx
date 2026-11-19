import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { Phone, X } from 'lucide-react';
import { MARGO_CONTACT, whatsappLink } from '../data/margoData';
import { lockScroll } from '../lib/scroll';
import { LeadForm } from './LeadForm';
import { WhatsAppIcon } from './icons';
import { asset } from './ui';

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

/** Right-hand panel of the desktop card: a finance photograph under the brand colour, with direct contacts. */
const SidePanel: React.FC = () => (
  <div className="relative overflow-hidden rounded-xl bg-deep h-full flex flex-col justify-between p-7">
    <img src={asset('images/consultation.webp')} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity" />
    <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-deep/70 via-deep/30 to-deep/95" />
    <div className="relative">
      <p className="font-serif font-medium text-[28px] leading-[1.15] text-on-deep">
        Financial decisions, <span className="hl-deep">made clearer.</span>
      </p>
      <p className="mt-3 text-[14px] leading-relaxed text-on-deep/70 max-w-xs">
        A free first conversation about your investments, insurance or tax. No obligation, no pressure.
      </p>
    </div>
    <div className="relative grid grid-cols-2 gap-6 pt-6 border-t border-on-deep/15 text-[13px]">
      <div>
        <p className="font-semibold text-on-deep">Prefer to chat?</p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 text-on-deep/75 hover:text-on-deep underline underline-offset-4 decoration-on-deep/30">
          <WhatsAppIcon className="w-4 h-4" /> WhatsApp Marianne
        </a>
      </div>
      <div className="pl-6 border-l border-on-deep/15">
        <p className="font-semibold text-on-deep">Questions?</p>
        <a href={`tel:+91${MARGO_CONTACT.phone}`} className="mt-1.5 inline-flex items-center gap-1.5 text-on-deep/75 hover:text-on-deep">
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
          Book a free call
        </h2>
        <p className="mt-1 text-[13px] text-ink/55">Share a few details and Marianne will get back to you.</p>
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
              <div className="absolute inset-x-0 top-[72px] px-5 sm:px-8 pointer-events-none">
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="enquiry-title"
                  data-lenis-prevent
                  variants={{ hidden: { opacity: 0, y: -24, clipPath: 'inset(0 0 100% 0 round 14px)' }, shown: { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 14px)' } }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="pointer-events-auto max-w-[1440px] mx-auto max-h-[calc(100vh-96px)] overflow-y-auto rounded-2xl bg-paper shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)] p-3"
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
