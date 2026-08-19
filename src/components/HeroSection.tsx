import React from 'react';
import { ArrowDown, ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { MARGO_CONTACT } from '../data/margoData';

interface HeroSectionProps {
  onOpenGetStarted: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenGetStarted }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 bg-editorial-grain overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#FAF5EA] via-[#F5EEDC] to-transparent rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute top-12 right-10 w-72 h-72 bg-[#C5A059]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Tag / Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF5EA] border border-[#C5A059]/30 text-[#8C7A6B]">
              <Sparkles className="w-3.5 h-3.5 text-[#B89343]" />
              <span className="text-xs font-semibold tracking-wider uppercase text-[#121824]">
                Personal Financial Advisory
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-[#121824] leading-[1.08] tracking-tight">
              Financial decisions, <br className="hidden sm:inline" />
              <span className="italic font-light text-[#B89343]">made clearer.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-lg sm:text-xl text-[#121824]/75 font-normal max-w-2xl leading-relaxed">
              Margo helps you make thoughtful, informed decisions about protecting, investing, and managing your money — with absolute clarity and zero sales pressure.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenGetStarted}
                className="bg-[#121824] hover:bg-[#1A2233] text-[#FAF5EA] px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 shadow-md hover:shadow-lg border border-[#C5A059]/40 flex items-center justify-center gap-3 group cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <a
                href="#services"
                className="bg-[#FBF8F2] hover:bg-[#FAF5EA] text-[#121824] px-7 py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 border border-[#C5A059]/30 hover:border-[#C5A059] flex items-center justify-center gap-2 text-center group"
              >
                <span>Explore Services</span>
                <ArrowDown className="w-4 h-4 text-[#8C7A6B] group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Value Highlights */}
            <div className="pt-6 border-t border-[#C5A059]/20 grid grid-cols-3 gap-4 max-w-lg">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B89343]">Pillar 1</span>
                <p className="text-xs text-[#121824]/80 font-medium leading-snug">Jargon-Free Advice</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B89343]">Pillar 2</span>
                <p className="text-xs text-[#121824]/80 font-medium leading-snug">Your Side of Table</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B89343]">Pillar 3</span>
                <p className="text-xs text-[#121824]/80 font-medium leading-snug">Holistic Guidance</p>
              </div>
            </div>

          </div>

          {/* Hero Visual Card / Editorial Feature */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none bg-[#FBF8F2] p-8 sm:p-10 rounded-3xl border border-[#C5A059]/30 shadow-xl shadow-[#121824]/5 space-y-6">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-4 border-b border-[#C5A059]/20">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059]" />
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#8C7A6B]">
                    The Margo Standard
                  </span>
                </div>
                <span className="text-xs text-[#8C7A6B] font-serif italic">Conversational Clarity</span>
              </div>

              {/* Quote Block */}
              <div className="space-y-3">
                <p className="font-serif text-2xl sm:text-3xl text-[#121824] italic leading-snug">
                  “You don’t need to know everything about money. You just need to understand yours.”
                </p>
                <p className="text-xs text-[#8C7A6B] uppercase tracking-wider font-semibold">
                  — The Margo Philosophy
                </p>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-2">
                {[
                  'Clear answers to "Where is my money going?"',
                  'Protection plans without hidden sub-limits',
                  'Tax filing made seamless and error-free',
                  'Investment strategies tailored to your milestones'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-[#121824]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#B89343] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Direct Quick Action */}
              <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#121824]">Ready to talk?</p>
                  <p className="text-xs text-[#8C7A6B]">WhatsApp: {MARGO_CONTACT.formattedPhone}</p>
                </div>
                <a
                  href={MARGO_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#121824] bg-[#FAF5EA] hover:bg-[#EFE8DA] px-3.5 py-2 rounded-full border border-[#C5A059]/40 transition-colors"
                >
                  <span>Chat Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B89343]" />
                </a>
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
