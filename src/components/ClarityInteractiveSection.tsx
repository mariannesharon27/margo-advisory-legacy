import React, { useState, useRef } from 'react';
import { CLARITY_PATHS, MARGO_CONTACT } from '../data/margoData';
import { ClarityPath } from '../types';
import { ArrowRight, MessageCircle, Mail, Copy, Check } from 'lucide-react';
import { SECTION_HEADING, SECTION_LEAD } from '../typography';

export const ClarityInteractiveSection: React.FC = () => {
  const [selectedPath, setSelectedPath] = useState<ClarityPath>(CLARITY_PATHS[0]);
  const [copied, setCopied] = useState(false);
  const guidanceRef = useRef<HTMLDivElement>(null);

  const handleSelectPath = (path: ClarityPath) => {
    setSelectedPath(path);

    // Mobile & Tablet interaction fix: Smoothly scroll to guidance section on screens < 1024px (mobile & tablet)
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setTimeout(() => {
        if (guidanceRef.current) {
          const headerOffset = 80; // Account for sticky header height (~60px) + 20px padding
          const elementPosition = guidanceRef.current.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          });
        }
      }, 50);
    }
  };

  const generateWhatsAppLink = () => {
    const text = `Hello Margo Advisory,\n\nI was reviewing your website and am currently focusing on this scenario:\n"${selectedPath.question}"\n\nI would love to have a brief conversation about how Margo can help me with this.`;
    return `https://wa.me/919930074680?text=${encodeURIComponent(text)}`;
  };

  const generateEmailLink = () => {
    const subject = `Financial Inquiry regarding: ${selectedPath.question.substring(0, 40)}...`;
    const body = `Hello Margo Advisory team,\n\nI am reaching out regarding:\n"${selectedPath.question}"\n\nPlease let me know a good time for a brief introductory conversation.\n\nThank you!`;
    return `mailto:${MARGO_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopySummary = () => {
    const summary = `Margo Inquiry:\nTopic: ${selectedPath.question}\nRecommended Focus: ${selectedPath.recommendedServices.join(', ')}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="clarity-guide" className="py-12 bg-[#FDFBF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89343] bg-[#FAF5EA] px-3.5 py-1.5 rounded-full border border-[#C5A059]/30">
            Self-Reflection & Guidance
          </span>
          <h2 className={`font-serif ${SECTION_HEADING} text-[#121824] leading-[1.12]`}>
            What's on your mind <span className="italic text-[#B89343]">today?</span>
          </h2>
          <p className={SECTION_LEAD}>
            Select the situation closest to where you are right now to see how Margo breaks it down step-by-step.
          </p>
        </div>

        {/* Path Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {CLARITY_PATHS.map((path, idx) => {
            const isSelected = selectedPath.id === path.id;
            return (
              <button
                key={path.id}
                onClick={() => handleSelectPath(path)}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 w-full ${
                  isSelected
                    ? 'bg-[#121824] text-[#FAF5EA] border-[#C5A059] shadow-md scale-[1.02]'
                    : 'bg-[#FBF8F2] text-[#121824] hover:bg-[#FAF5EA] border-[#C5A059]/20'
                }`}
              >
                <div className="space-y-2">
                  <span className={`text-[10px] font-semibold uppercase tracking-widest ${isSelected ? 'text-[#C5A059]' : 'text-[#8C7A6B]'}`}>
                    Scenario 0{idx + 1}
                  </span>
                  <p className="text-xs font-serif font-medium leading-snug">
                    “{path.question}”
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-semibold pt-3 border-t border-current/10 w-full active:opacity-80">
                  <span className={isSelected ? 'text-[#C5A059]' : 'text-[#8C7A6B]'}>
                    View Guidance
                  </span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-[#C5A059]' : 'text-[#8C7A6B]'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Guidance Breakdown Box */}
        <div
          ref={guidanceRef}
          className="bg-[#FBF8F2] p-6 sm:p-8 rounded-3xl border border-[#C5A059]/35 space-y-4 relative overflow-hidden transition-all duration-300 scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-3 border-b border-[#C5A059]/20">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B89343] bg-[#FAF5EA] px-2.5 py-1 rounded border border-[#C5A059]/30">
                Selected Question
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#121824]">
                “{selectedPath.question}”
              </h3>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF5EA] hover:bg-[#EFE8DA] text-[#121824] text-xs font-semibold border border-[#C5A059]/30 transition-colors cursor-pointer"
                title="Copy Summary"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5 text-[#8C7A6B]" />}
                <span>{copied ? 'Copied' : 'Copy Summary'}</span>
              </button>
            </div>
          </div>

          {/* Perspective & Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B89343]">
                The Margo Perspective
              </h4>
              <p className="text-base text-[#121824]/85 leading-relaxed font-serif italic bg-[#FDFBF7] p-5 rounded-2xl border border-[#C5A059]/20">
                “{selectedPath.margoPerspective}”
              </p>

              <div className="pt-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#121824] block mb-2">
                  Relevant Services
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedPath.recommendedServices.map((service, i) => (
                    <span key={i} className="text-xs bg-[#FAF5EA] text-[#121824] px-3 py-1 rounded-full border border-[#C5A059]/30 font-medium">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#121824]">
                Practical First Steps
              </h4>
              <div className="space-y-3">
                {selectedPath.actionSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-[#FDFBF7] p-4 rounded-xl border border-[#C5A059]/20 text-xs text-[#121824]">
                    <div className="w-5 h-5 rounded-full bg-[#121824] text-[#FAF5EA] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Immediate Action Buttons */}
          <div className="pt-3 border-t border-[#C5A059]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#8C7A6B] font-medium">
              Want to talk through this exact scenario with Margo?
            </p>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#121824] text-[#FAF5EA] text-xs font-semibold border border-[#C5A059]/40 hover:bg-[#1A2233] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Discuss on WhatsApp</span>
              </a>
              <a
                href={generateEmailLink()}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF5EA] hover:bg-[#EFE8DA] text-[#121824] text-xs font-semibold border border-[#C5A059]/30 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#B89343]" />
                <span>Email Inquiry</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
