import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { lockScroll } from '../lib/scroll';

const KEY = 'margo-loaded';

/** First visit per session: the mark, the name and a thin progress line, then the page slides in. */
export const Loader: React.FC = () => {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem(KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return;
    lockScroll(true);
    const t = window.setTimeout(() => {
      setShow(false);
      lockScroll(false);
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* ignore */
      }
    }, 1500);
    return () => window.clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] bg-deep flex items-center justify-center"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center">
            <motion.span
              initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-14 h-14 rounded-2xl bg-glow text-deep font-serif font-semibold text-[30px] flex items-center justify-center"
            >
              M
            </motion.span>
            <div className="mt-5 overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif font-medium text-[26px] text-on-deep"
              >
                Margo <span className="hl-deep">Advisory</span>
              </motion.p>
            </div>
            <div className="mt-5 w-40 h-px bg-on-deep/15 overflow-hidden">
              <motion.div
                className="h-full bg-glow origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
