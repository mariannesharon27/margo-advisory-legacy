import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  FileText,
  HeartPulse,
  Layers,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { BASE, href, navigate } from '../routing';

/*
 * One system for the whole site, every theme and mode (tokens in index.css):
 *   type    h1 36→60 · h2 28→40 · card title 18–20 · body 15 · label 12–13
 *   radius  buttons 8 · cards 16 · photo frames 16–22
 *   space   sections 64→96px
 */

export const asset = (p: string) => BASE + p.replace(/^\/+/, '');

export const SERVICE_ICONS: Record<string, LucideIcon> = { Compass, Layers, ShieldCheck, HeartPulse, FileText, Sparkles };

export const EASE = [0.22, 1, 0.36, 1] as const;

/** In-app link: a real href, upgraded to a client-side transition on a plain click. */
export const Link: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; onNavigate?: () => void }> = ({
  to,
  onNavigate,
  onClick,
  children,
  ...rest
}) => (
  <a
    href={href(to)}
    onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      onNavigate?.();
      navigate(to);
    }}
    {...rest}
  >
    {children}
  </a>
);

type Variant = 'primary' | 'secondary' | 'light' | 'outline-light' | 'brand';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:bg-ink-2',
  secondary: 'bg-transparent text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink/60',
  brand: 'bg-brand text-on-brand hover:brightness-110',
  light: 'bg-on-deep text-deep hover:brightness-95',
  'outline-light': 'bg-transparent text-on-deep ring-1 ring-inset ring-on-deep/30 hover:ring-on-deep/70',
};

export const btn = (variant: Variant = 'primary', extra = '') =>
  `btn group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg text-[14px] font-semibold whitespace-nowrap transition-[background-color,box-shadow,color,transform,filter] duration-200 cursor-pointer ${VARIANTS[variant]} ${extra}`;

export const Arrow: React.FC<{ className?: string; up?: boolean }> = ({ className = '', up }) =>
  up ? (
    <ArrowUpRight aria-hidden className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`} />
  ) : (
    <ArrowRight aria-hidden className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 ${className}`} />
  );

/** Fades and lifts its content into place the first time it scrolls into view. */
export const Reveal: React.FC<HTMLMotionProps<'div'> & { delay?: number; y?: number }> = ({ delay = 0, y = 18, children, ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    {...rest}
  >
    {children}
  </motion.div>
);

/** Small pill label above a heading. */
export const Eyebrow: React.FC<{ children: React.ReactNode; deep?: boolean; className?: string }> = ({ children, deep, className = '' }) => (
  <p
    className={`inline-flex items-center gap-2 h-7 px-3 rounded-full text-[12px] font-semibold ${
      deep ? 'bg-on-deep/10 text-glow' : 'bg-alt text-accent'
    } ${className}`}
  >
    <span aria-hidden className={`w-1.5 h-1.5 rounded-full ${deep ? 'bg-glow' : 'bg-accent'}`} />
    {children}
  </p>
);

export const H2: React.FC<{ children: React.ReactNode; deep?: boolean; id?: string; className?: string }> = ({ children, deep, id, className = '' }) => (
  <h2 id={id} className={`font-serif font-medium text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] ${deep ? 'text-on-deep' : 'text-ink'} ${className}`}>
    {children}
  </h2>
);

export const SectionHeader: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  deep?: boolean;
  id?: string;
  center?: boolean;
  className?: string;
}> = ({ eyebrow, title, lead, deep, id, center, className = '' }) => (
  <Reveal className={`${center ? 'mx-auto text-center flex flex-col items-center' : ''} max-w-2xl ${className}`}>
    <Eyebrow deep={deep}>{eyebrow}</Eyebrow>
    <H2 deep={deep} id={id} className="mt-4">
      {title}
    </H2>
    {lead && <p className={`mt-3 text-[15px] lg:text-[16px] leading-relaxed max-w-xl ${deep ? 'text-on-deep/70' : 'text-ink/65'}`}>{lead}</p>}
  </Reveal>
);

export const Container: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`max-w-[1440px] mx-auto px-4 sm:px-8 ${className}`}>{children}</div>
);

/** Accent words in a heading (italic gold in Classic, plain colour in Green). */
export const Accent: React.FC<{ children: React.ReactNode; deep?: boolean }> = ({ children, deep }) => (
  <em className={deep ? 'hl-deep' : 'hl'}>{children}</em>
);

export const textLink =
  'group inline-flex items-center gap-1.5 min-h-10 text-[14px] font-semibold text-ink underline decoration-accent/60 decoration-1 underline-offset-[6px] hover:decoration-ink transition-colors';

/** Section padding: tighter than before. */
export const SECTION = 'py-14 lg:py-20';
