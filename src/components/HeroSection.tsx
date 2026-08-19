import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { HERO_HEADING, HERO_LEAD } from '../typography';

interface HeroSectionProps {
  onOpenGetStarted: () => void;
  /** Fires as the hero's Get Started button enters/leaves the viewport. */
  onCtaVisibilityChange?: (visible: boolean) => void;
}

/*
 * Type system for this section, deliberately small:
 *   display  text-5xl/6xl/7xl serif   — headline only
 *   quote    text-2xl serif italic    — pull quote only
 *   lead     text-lg                  — opening paragraph only
 *   body     text-sm                  — everything readable
 *   micro    text-[10px] uppercase    — every label
 * Weights: normal, plus semibold for labels and buttons. Nothing else.
 * Colours: #121824 ink, #121824/70 body, #B89343 gold accent,
 *          #8C7A6B micro-label. #C5A059 is structural (borders, dot) only.
 */
const MICRO = 'text-[10px] font-semibold uppercase tracking-widest';

const PILLARS = [
  { label: 'Pillar 1', value: 'Jargon-Free Advice' },
  { label: 'Pillar 2', value: 'Your Side of Table' },
  { label: 'Pillar 3', value: 'Holistic Guidance' },
];

const PROMISES = [
  'Clear answers to "Where is my money going?"',
  'Protection plans without hidden sub-limits',
  'Tax filing made seamless and error-free',
  'Investment strategies tailored to your milestones',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenGetStarted,
  onCtaVisibilityChange,
}) => {
  const ctaRef = useRef<HTMLButtonElement>(null);

  // The navbar hides its own Get Started while this one is on screen, so that
  // only one primary CTA is ever competing for attention.
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || !onCtaVisibilityChange) return;

    // No IntersectionObserver (very old browsers): leave the navbar CTA showing.
    if (typeof IntersectionObserver === 'undefined') {
      onCtaVisibilityChange(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => onCtaVisibilityChange(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onCtaVisibilityChange]);

  return (
    <section className="relative pt-20 pb-12 md:pt-28 md:pb-20 bg-editorial-grain overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#FAF5EA] via-[#F5EEDC] to-transparent rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute top-12 right-10 w-72 h-72 bg-[#C5A059]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-5 text-left">

            <h1 className={`font-serif ${HERO_HEADING} text-[#121824] leading-[1.12] tracking-tight`}>
              Financial decisions,{' '}
              <span className="italic text-[#B89343]">made clearer.</span>
            </h1>

            <p className={`${HERO_LEAD} text-[#121824]/70 max-w-2xl`}>
              Margo helps you make thoughtful, informed decisions about protecting, investing, and
              managing your money — with absolute clarity and zero sales pressure.
            </p>

            {/* Pillars — the proof, before the ask */}
            <div className="pt-3 border-t border-[#C5A059]/20 grid grid-cols-3 gap-4">
              {PILLARS.map((p) => (
                <div key={p.label} className="space-y-1">
                  <span className={`${MICRO} text-[#B89343] block`}>{p.label}</span>
                  <p className="text-sm text-[#121824]/70 leading-snug">{p.value}</p>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch gap-3 pt-1 w-full">
              <button
                ref={ctaRef}
                onClick={onOpenGetStarted}
                className="flex-1 bg-[#121824] hover:bg-[#1A2233] text-[#FAF5EA] px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 shadow-md hover:shadow-lg border border-[#C5A059]/40 flex items-center justify-center gap-3 group cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4 text-[#B89343] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <a
                href="#services"
                className="flex-1 bg-[#FBF8F2] hover:bg-[#FAF5EA] text-[#121824] px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 border border-[#C5A059]/30 hover:border-[#C5A059] flex items-center justify-center gap-2 text-center group"
              >
                <span>Explore Services</span>
                <ArrowDown className="w-4 h-4 text-[#B89343] group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>

          </div>

          {/* Hero Visual Card / Editorial Feature */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none bg-[#FBF8F2] p-6 sm:p-7 rounded-3xl border border-[#C5A059]/30 shadow-xl shadow-[#121824]/5 space-y-4">

              <div className="flex items-center justify-between pb-3 border-b border-[#C5A059]/20">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059]" />
                  <span className={`${MICRO} text-[#8C7A6B]`}>The Margo Standard</span>
                </div>
                <span className={`${MICRO} text-[#8C7A6B]`}>Conversational Clarity</span>
              </div>

              <div className="space-y-3">
                <p className="font-serif text-2xl text-[#121824] italic leading-snug">
                  “You don’t need to know everything about money. You just need to understand yours.”
                </p>
                <p className={`${MICRO} text-[#8C7A6B]`}>— The Margo Philosophy</p>
              </div>

              <div className="space-y-3 pt-2">
                {PROMISES.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-[#121824]/70">
                    <CheckCircle2 className="w-4 h-4 text-[#B89343] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Subtle background card offset */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-b from-[#C5A059]/10 to-transparent -z-10 blur-xl opacity-70 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
};
