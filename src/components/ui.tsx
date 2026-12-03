import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownUp,
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  CalendarSync,
  ChartNoAxesColumnIncreasing,
  ChartNoAxesCombined,
  ChartPie,
  Coins,
  Compass,
  FileText,
  GraduationCap,
  Handshake,
  Headset,
  HeartPulse,
  House,
  Layers,
  Percent,
  PiggyBank,
  ReceiptIndianRupee,
  Rocket,
  ShieldCheck,
  ShieldPlus,
  Sprout,
  Target,
  TrendingUp,
  Umbrella,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { BASE, href, navigate } from '../routing';

/*
 * One system for the whole site, every theme and mode (tokens in index.css):
 *   type    h1 36→72 · h2 32→48 · card title 18–20 · body 15 · label 12–13
 *   radius  buttons 8 · cards 16 · photo frames 16–22
 *   space   sections 64→96px
 */

export const asset = (p: string) => BASE + p.replace(/^\/+/, '');

/** Icons named in the site data. */
export const ICONS: Record<string, LucideIcon> = {
  ArrowDownUp,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CalendarSync,
  ChartNoAxesColumnIncreasing,
  ChartNoAxesCombined,
  ChartPie,
  Coins,
  Compass,
  FileText,
  GraduationCap,
  Handshake,
  Headset,
  HeartPulse,
  House,
  Layers,
  Percent,
  PiggyBank,
  ReceiptIndianRupee,
  Rocket,
  ShieldCheck,
  ShieldPlus,
  Sprout,
  Target,
  TrendingUp,
  Umbrella,
  Users,
};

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
    viewport={{ once: true, margin: '0px 0px -3% 0px' }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    {...rest}
  >
    {children}
  </motion.div>
);

export const H2: React.FC<{ children: React.ReactNode; deep?: boolean; id?: string; className?: string }> = ({ children, deep, id, className = '' }) => (
  <h2 id={id} className={`font-serif font-medium text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.06] ${deep ? 'text-on-deep' : 'text-ink'} ${className}`}>
    {children}
  </h2>
);

export const SectionHeader: React.FC<{
  title: React.ReactNode;
  /** Accent line under the heading. */
  sub?: React.ReactNode;
  lead?: React.ReactNode;
  deep?: boolean;
  id?: string;
  center?: boolean;
  /** Let the lead run wide (one line on large screens). */
  wide?: boolean;
  className?: string;
}> = ({ title, sub, lead, deep, id, center, wide, className = '' }) => (
  <Reveal className={`${center ? 'mx-auto text-center flex flex-col items-center' : ''} ${wide ? 'max-w-6xl' : 'max-w-2xl'} ${className}`}>
    <H2 deep={deep} id={id}>
      {title}
    </H2>
    {sub && (
      <p className="mt-2 font-serif font-medium text-[21px] sm:text-[24px] lg:text-[27px] leading-snug">
        <Accent deep={deep}>{sub}</Accent>
      </p>
    )}
    {lead && <p className={`mt-3 text-[15px] lg:text-[17px] leading-relaxed ${wide ? 'max-w-xl xl:max-w-none' : 'max-w-xl'} ${deep ? 'text-on-deep/70' : 'text-ink/65'}`}>{lead}</p>}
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

/** Registration or certification: small label with a verification tick. */
export const Credential: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={'inline-flex items-center gap-1.5 min-h-8 px-3 py-1 rounded-md ring-1 ring-inset ring-accent/35 bg-accent/6 text-[12.5px] lg:text-[13px] font-semibold text-ink tabular ' + className}>
    <BadgeCheck className="w-4 h-4 shrink-0 text-accent" aria-hidden />
    {children}
  </span>
);

/** Phones: content folded under "Read more", closed by default. Desktop: always open. */
export const MoreOnMobile: React.FC<{ children: React.ReactNode; label?: string; className?: string; center?: boolean }> = ({ children, label = 'Read more', className = '', center }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <div className={(open ? 'block ' : 'hidden ') + 'lg:block ' + className}>{children}</div>
      <div className={'lg:hidden mt-3 ' + (center ? 'text-center' : '')}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1 min-h-9 text-[14px] font-semibold text-ink underline decoration-accent/60 underline-offset-4 cursor-pointer"
        >
          {open ? 'Show less' : label}
          <ArrowRight aria-hidden className={'w-4 h-4 transition-transform ' + (open ? '-rotate-90' : 'rotate-90')} />
        </button>
      </div>
    </>
  );
};

/** Section padding. */
export const SECTION = 'py-10 lg:py-16';
