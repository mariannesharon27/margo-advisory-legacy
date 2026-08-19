import React from 'react';
import { Heart, ShieldCheck } from 'lucide-react';
import { SECTION_HEADING } from '../typography';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-12 bg-[#FAF5EA] relative overflow-hidden">
      {/* Subtle graphic background element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Editorial Text Content */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89343] bg-[#FDFBF7] px-3.5 py-1.5 rounded-full border border-[#C5A059]/30">
              About Margo Advisory
            </span>

            <h2 className={`font-serif ${SECTION_HEADING} text-[#121824] leading-[1.12]`}>
              Financial advice shouldn't make people feel{' '}
              <span className="italic text-[#B89343]">confused or intimidated.</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#121824]/80 leading-relaxed font-normal">
              <p>
                Margo was founded on a straightforward realization: most people don't avoid managing their finances because they don't care — they avoid it because conventional financial conversations feel opaque, overwhelming, and transactional.
              </p>
              <p>
                Whether you are evaluating life insurance for your family, filing your tax returns, or starting your first systematic investment plan, you deserve a calm advisor who takes the time to explain options in plain English.
              </p>
              <p className="font-serif text-xl italic text-[#121824] pt-2 border-l-2 border-[#C5A059] pl-4">
                “Margo exists to make conversations about money easier, clearer, and genuinely personal.”
              </p>
            </div>

            {/* Core Values / Promise Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#C5A059]/25 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-2 text-[#B89343]">
                  <Heart className="w-4 h-4" />
                  <span>Human-Centered</span>
                </div>
                <p className="text-xs text-[#121824]/75 leading-relaxed">
                  We start by understanding your real life, family setup, and priorities before discussing numbers.
                </p>
              </div>

              <div className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#C5A059]/25 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-2 text-[#B89343]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Unbiased Guidance</span>
                </div>
                <p className="text-xs text-[#121824]/75 leading-relaxed">
                  Clear explanations of pros, cons, and alternatives without hidden product quotas.
                </p>
              </div>
            </div>

          </div>

          {/* Visual Editorial Poster Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#121824] text-[#FAF5EA] p-6 sm:p-7 rounded-3xl border border-[#C5A059]/40 shadow-2xl space-y-4 relative overflow-hidden">
              
              {/* Subtle gold watermark emblem */}
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#C5A059]/10 blur-xl pointer-events-none" />

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#C5A059] text-[#121824] flex items-center justify-center font-serif text-2xl font-bold">
                  M
                </div>
                <h3 className="font-serif text-3xl font-normal leading-snug">
                  A fresh standard for financial advisory.
                </h3>
              </div>

              <div className="space-y-4 text-xs text-[#FAF5EA]/80 leading-relaxed">
                <div className="p-4 rounded-xl bg-[#1A2233] border border-[#C5A059]/20 space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C5A059] block">
                    Our Commitment
                  </span>
                  <p>
                    Every question is valid. No matter how basic or complex your financial situation feels, we provide non-judgmental, patient answers.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#1A2233] border border-[#C5A059]/20 space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C5A059] block">
                    Our Promise
                  </span>
                  <p>
                    We will never push a financial product you do not fully understand or actually need.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#C5A059]/30 flex items-center justify-between text-xs">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#8C7A6B]">
                  Margo Advisory
                </span>
                <span className="text-[#C5A059] font-serif italic">
                  Mumbai, India
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
