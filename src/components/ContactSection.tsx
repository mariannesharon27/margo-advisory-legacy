import React, { useState } from 'react';
import { MARGO_CONTACT } from '../data/margoData';
import { Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState('General Advisory');
  const [userName, setUserName] = useState('');
  const [userNote, setUserNote] = useState('');

  const servicesList = [
    'General Advisory',
    'Investment Planning',
    'Mutual Funds',
    'Life Insurance / LIC',
    'Health Insurance',
    'Income Tax Return (ITR) Services',
    'Financial Planning & Guidance'
  ];

  const getCustomWhatsAppUrl = () => {
    let msg = `Hello Margo Advisory,\n\nMy name is ${userName || 'a website visitor'}.\nI would like to inquire about: ${selectedService}.`;
    if (userNote.trim()) {
      msg += `\n\nAdditional Note: ${userNote.trim()}`;
    }
    return `https://wa.me/919930074680?text=${encodeURIComponent(msg)}`;
  };

  const getCustomEmailUrl = () => {
    const subject = `Financial Inquiry: ${selectedService} - ${userName || 'Website Visitor'}`;
    let body = `Hello Margo Advisory team,\n\nMy name is ${userName || 'a website visitor'}.\nI am reaching out to discuss ${selectedService}.`;
    if (userNote.trim()) {
      body += `\n\nDetails / Notes:\n${userNote.trim()}`;
    }
    body += `\n\nPlease let me know when we can connect.\n\nThank you!`;
    return `mailto:${MARGO_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-24 bg-[#FDFBF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89343] bg-[#FAF5EA] px-3.5 py-1.5 rounded-full border border-[#C5A059]/30">
            Contact Margo Advisory
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#121824] font-normal leading-tight">
            Start a conversation <br />
            <span className="italic text-[#B89343]">about your money.</span>
          </h2>
          <p className="text-base text-[#121824]/75">
            No forms to submit, no waiting for automated tickets. Reach out directly via phone, WhatsApp, or email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Card */}
            <a
              href={MARGO_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#FBF8F2] hover:bg-[#FAF5EA] p-6 rounded-3xl border border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-300 block space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center border border-[#25D366]/30">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#25D366] uppercase tracking-wider bg-[#25D366]/10 px-3 py-1 rounded-full">
                  Instant Response
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B]">
                  WhatsApp Chat
                </span>
                <h3 className="font-serif text-2xl text-[#121824] font-medium group-hover:text-[#B89343] transition-colors">
                  {MARGO_CONTACT.formattedPhone}
                </h3>
                <p className="text-xs text-[#121824]/70 mt-1">
                  Send us a message anytime for quick questions or setting up a call.
                </p>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs font-bold text-[#121824] group-hover:text-[#B89343]">
                <span>Open WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>

            {/* Phone Card */}
            <a
              href={`tel:${MARGO_CONTACT.phone}`}
              className="group bg-[#FBF8F2] hover:bg-[#FAF5EA] p-6 rounded-3xl border border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-300 block space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF5EA] text-[#B89343] flex items-center justify-center border border-[#C5A059]/30">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#B89343] uppercase tracking-wider bg-[#FAF5EA] px-3 py-1 rounded-full border border-[#C5A059]/30">
                  Click to Call
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B]">
                  Direct Phone
                </span>
                <h3 className="font-serif text-2xl text-[#121824] font-medium group-hover:text-[#B89343] transition-colors">
                  {MARGO_CONTACT.phone}
                </h3>
                <p className="text-xs text-[#121824]/70 mt-1">
                  Tap to call on mobile or dial directly from your desk.
                </p>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs font-bold text-[#121824] group-hover:text-[#B89343]">
                <span>Call Margo Advisory</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${MARGO_CONTACT.email}`}
              className="group bg-[#FBF8F2] hover:bg-[#FAF5EA] p-6 rounded-3xl border border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-300 block space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF5EA] text-[#B89343] flex items-center justify-center border border-[#C5A059]/30">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#8C7A6B] uppercase tracking-wider bg-[#FAF5EA] px-3 py-1 rounded-full border border-[#C5A059]/20">
                  Email Us
                </span>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B]">
                  Email Address
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#121824] font-medium group-hover:text-[#B89343] transition-colors break-all">
                  {MARGO_CONTACT.email}
                </h3>
                <p className="text-xs text-[#121824]/70 mt-1">
                  Ideal for detailed policy reviews, tax documents, or questions.
                </p>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs font-bold text-[#121824] group-hover:text-[#B89343]">
                <span>Send Email</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>

          </div>

          {/* Quick Message Builder */}
          <div className="lg:col-span-7 bg-[#FBF8F2] p-8 sm:p-10 rounded-3xl border border-[#C5A059]/35 shadow-lg space-y-6">
            <div className="space-y-2 border-b border-[#C5A059]/20 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B89343]">
                Custom Inquiry Helper
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#121824]">
                Prepare your message
              </h3>
              <p className="text-xs text-[#121824]/70">
                Select what you want to discuss to launch WhatsApp or Email pre-filled with your topic.
              </p>
            </div>

            {/* Service Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#121824] block">
                What topic would you like to discuss?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {servicesList.map((svc) => (
                  <button
                    type="button"
                    key={svc}
                    onClick={() => setSelectedService(svc)}
                    className={`p-3 rounded-xl text-xs font-medium text-left border transition-all cursor-pointer ${
                      selectedService === svc
                        ? 'bg-[#121824] text-[#FAF5EA] border-[#C5A059]'
                        : 'bg-[#FDFBF7] text-[#121824]/80 hover:bg-[#FAF5EA] border-[#C5A059]/20'
                    }`}
                  >
                    {svc}
                  </button>
                ))}
              </div>
            </div>

            {/* Name Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#121824] block">
                Your Name (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-[#FDFBF7] border border-[#C5A059]/30 rounded-xl p-3 text-xs text-[#121824] focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            {/* Optional Note */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#121824] block">
                Brief Note or Specific Question (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="e.g. I want to review my existing term plan sum assured..."
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
                className="w-full bg-[#FDFBF7] border border-[#C5A059]/30 rounded-xl p-3 text-xs text-[#121824] focus:outline-none focus:border-[#C5A059] resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-[#C5A059]/20 flex flex-col sm:flex-row items-center gap-3">
              <a
                href={getCustomWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-1/2 bg-[#121824] hover:bg-[#1A2233] text-[#FAF5EA] py-3.5 px-6 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#C5A059]/40 flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Send via WhatsApp</span>
              </a>

              <a
                href={getCustomEmailUrl()}
                className="w-full sm:w-1/2 bg-[#FAF5EA] hover:bg-[#EFE8DA] text-[#121824] py-3.5 px-6 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#C5A059]/30 flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B89343]" />
                <span>Send via Email</span>
              </a>
            </div>

          </div>

        </div>

        {/* Closing Warm Banner */}
        <div className="mt-20 text-center space-y-4 max-w-2xl mx-auto p-8 rounded-3xl bg-[#FAF5EA] border border-[#C5A059]/30">
          <h3 className="font-serif text-2xl text-[#121824]">
            No pressure. Just clarity.
          </h3>
          <p className="text-xs text-[#121824]/75 leading-relaxed">
            Reach out to Margo Advisory whenever you are ready. We look forward to helping you make your financial decisions clearer.
          </p>
        </div>

      </div>
    </section>
  );
};
