import React, { useState } from 'react';
import { X, MessageCircle, Mail, Phone, ArrowRight, Sparkles } from 'lucide-react';
import { MARGO_CONTACT } from '../data/margoData';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose }) => {
  const [selectedTopic, setSelectedTopic] = useState('Financial Advisory');

  if (!isOpen) return null;

  const topics = [
    'Investment Planning',
    'Mutual Funds',
    'Life Insurance / LIC',
    'Health Insurance',
    'Income Tax Filing (ITR)',
    'Overall Financial Roadmap'
  ];

  const whatsappUrl = `https://wa.me/919930074680?text=${encodeURIComponent(
    `Hello Margo Advisory,\n\nI clicked "Get Started" on your website to discuss: ${selectedTopic}.\n\nI would love to arrange a brief introductory chat.`
  )}`;

  const emailUrl = `mailto:${MARGO_CONTACT.email}?subject=${encodeURIComponent(
    `Get Started: ${selectedTopic}`
  )}&body=${encodeURIComponent(
    `Hello Margo Advisory,\n\nI would like to start a conversation regarding ${selectedTopic}.\n\nPlease let me know your availability for a call or discussion.\n\nThank you!`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121824]/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#FDFBF7] max-w-lg w-full rounded-3xl border border-[#C5A059]/40 p-5 sm:p-6 relative shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#FBF8F2] hover:bg-[#FAF5EA] border border-[#C5A059]/30 text-[#121824] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-8">
          <div className="text-[10px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF5EA] border border-[#C5A059]/30 text-[#B89343]">
            <Sparkles className="w-3 h-3" />
            <span>Margo Advisory</span>
          </div>
          <h3 className="font-serif text-3xl text-[#121824] font-normal">
            Get Started with Margo
          </h3>
          <p className="text-xs text-[#121824]/75">
            Choose your preferred channel to start a relaxed, pressure-free conversation.
          </p>
        </div>

        {/* Topic Picker */}
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block">
            What is your primary area of interest?
          </span>
          <div className="grid grid-cols-2 gap-2">
            {topics.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setSelectedTopic(t)}
                className={`p-2.5 rounded-xl text-xs font-medium text-left border transition-all cursor-pointer ${
                  selectedTopic === t
                    ? 'bg-[#121824] text-[#FAF5EA] border-[#C5A059]'
                    : 'bg-[#FBF8F2] text-[#121824]/80 hover:bg-[#FAF5EA] border-[#C5A059]/20'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Contact Channel Options */}
        <div className="space-y-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-2xl bg-[#121824] text-[#FAF5EA] border border-[#C5A059]/40 hover:bg-[#1A2233] transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold">Chat on WhatsApp</p>
                <p className="text-[11px] text-[#C5A059]">{MARGO_CONTACT.formattedPhone}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href={emailUrl}
            className="flex items-center justify-between p-4 rounded-2xl bg-[#FBF8F2] hover:bg-[#FAF5EA] text-[#121824] border border-[#C5A059]/30 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FAF5EA] text-[#B89343] flex items-center justify-center border border-[#C5A059]/30">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold">Send Email Inquiry</p>
                <p className="text-[11px] text-[#8C7A6B]">{MARGO_CONTACT.email}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#8C7A6B] group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href={`tel:${MARGO_CONTACT.phone}`}
            className="flex items-center justify-between p-4 rounded-2xl bg-[#FBF8F2] hover:bg-[#FAF5EA] text-[#121824] border border-[#C5A059]/30 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FAF5EA] text-[#B89343] flex items-center justify-center border border-[#C5A059]/30">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold">Call Directly</p>
                <p className="text-[11px] text-[#8C7A6B]">{MARGO_CONTACT.phone}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#8C7A6B] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Footer info */}
        <div className="pt-2 text-center text-[11px] text-[#8C7A6B]">
          No obligation. We respond promptly during business hours.
        </div>

      </div>
    </div>
  );
};
