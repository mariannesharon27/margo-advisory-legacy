import React, { useState } from 'react';
import { SERVICES } from '../data/margoData';
import { ServiceItem } from '../types';
import { Compass, Layers, ShieldCheck, HeartPulse, FileText, Sparkles, X, HelpCircle, CheckCircle2, ChevronRight } from 'lucide-react';

interface ServicesSectionProps {
  onOpenGetStarted: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenGetStarted }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Wealth Growth', 'Protection', 'Compliance', 'Holistic Guidance'];

  const filteredServices = activeCategory === 'All'
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-6 h-6 text-[#B89343]" />;
      case 'Layers': return <Layers className="w-6 h-6 text-[#B89343]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#B89343]" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6 text-[#B89343]" />;
      case 'FileText': return <FileText className="w-6 h-6 text-[#B89343]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#B89343]" />;
      default: return <Compass className="w-6 h-6 text-[#B89343]" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#FDFBF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 pb-8 border-b border-[#C5A059]/20">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89343]">
              Services & Expertise
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#121824] leading-tight font-normal">
              Clear, practical advice across <br className="hidden sm:inline" />
              <span className="italic text-[#B89343]">every aspect of your money.</span>
            </h2>
          </div>
          <p className="text-base text-[#121824]/70 max-w-md font-normal leading-relaxed">
            We don't push financial products or generic plans. Each service is designed to help you understand your options and make informed, confident choices.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#121824] text-[#FAF5EA] border border-[#C5A059]/50 shadow-sm'
                  : 'bg-[#FBF8F2] text-[#121824]/70 hover:text-[#121824] hover:bg-[#FAF5EA] border border-[#C5A059]/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Asymmetric Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => {
            const isFeatured = idx === 0 || idx === 5;
            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`group relative bg-[#FBF8F2] hover:bg-[#FAF5EA] p-8 rounded-3xl border border-[#C5A059]/25 hover:border-[#C5A059] transition-all duration-300 cursor-pointer flex flex-col justify-between hover:shadow-lg hover:shadow-[#121824]/5 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF5EA] border border-[#C5A059]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#8C7A6B] bg-[#FDFBF7] px-3 py-1 rounded-full border border-[#C5A059]/20">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-serif text-2xl text-[#121824] font-medium mb-2 group-hover:text-[#B89343] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-medium text-[#8C7A6B] mb-4 italic">
                    {service.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-[#121824]/75 leading-relaxed mb-6">
                    {service.tagline}
                  </p>
                </div>

                {/* Card Footer Link */}
                <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#121824] group-hover:text-[#B89343] transition-colors">
                    Read Approach
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#121824] text-[#FAF5EA] flex items-center justify-center group-hover:bg-[#B89343] transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner inside Services */}
        <div className="mt-16 bg-[#121824] text-[#FAF5EA] p-8 sm:p-12 rounded-3xl border border-[#C5A059]/40 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
              Unsure where to start?
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal">
              We look at your complete financial picture together.
            </h3>
            <p className="text-sm text-[#FAF5EA]/70 max-w-xl">
              No pressure, no product selling. Just an open conversation to understand what you need.
            </p>
          </div>
          <button
            onClick={onOpenGetStarted}
            className="bg-[#C5A059] hover:bg-[#B89343] text-[#121824] px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
          >
            Schedule a Conversation
          </button>
        </div>

      </div>

      {/* Detail Modal / Drawer */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121824]/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="bg-[#FDFBF7] max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-[#C5A059]/40 p-6 sm:p-10 relative shadow-2xl space-y-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#FBF8F2] hover:bg-[#FAF5EA] border border-[#C5A059]/30 text-[#121824] transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-3 pr-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FAF5EA] border border-[#C5A059]/30 flex items-center justify-center">
                  {getIcon(selectedService.iconName)}
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B89343]">
                  {selectedService.category}
                </span>
              </div>
              <h3 className="font-serif text-3xl text-[#121824] font-normal">
                {selectedService.title}
              </h3>
              <p className="text-sm italic font-serif text-[#8C7A6B]">
                {selectedService.subtitle}
              </p>
            </div>

            {/* Overview */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#121824]">
                The Margo Approach
              </h4>
              <p className="text-sm text-[#121824]/80 leading-relaxed">
                {selectedService.description}
              </p>
            </div>

            {/* Key Deliverables */}
            <div className="space-y-3 bg-[#FBF8F2] p-5 rounded-2xl border border-[#C5A059]/20">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#121824]">
                What We Help You Clarify:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedService.details.map((detail, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#121824]/85">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#B89343] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Questions Answered */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#B89343]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#121824]">
                  Questions We Often Solve Together:
                </h4>
              </div>
              <ul className="space-y-2 pl-4 list-disc text-xs text-[#121824]/80 italic">
                {selectedService.keyQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>

            {/* Who it's for */}
            <div className="p-4 rounded-xl bg-[#FAF5EA] border border-[#C5A059]/30 text-xs text-[#121824]">
              <span className="font-bold text-[#121824]">Who this is ideal for: </span>
              <span className="text-[#121824]/80">{selectedService.whoItIsFor}</span>
            </div>

            {/* Action */}
            <div className="pt-4 border-t border-[#C5A059]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => {
                  setSelectedService(null);
                  onOpenGetStarted();
                }}
                className="w-full sm:w-auto bg-[#121824] hover:bg-[#1A2233] text-[#FAF5EA] px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#C5A059]/40 transition-colors"
              >
                Discuss {selectedService.title}
              </button>
              <button
                onClick={() => setSelectedService(null)}
                className="text-xs font-semibold text-[#8C7A6B] hover:text-[#121824] underline cursor-pointer"
              >
                Close details
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
