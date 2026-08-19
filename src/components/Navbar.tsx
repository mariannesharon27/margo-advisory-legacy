import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, ArrowUpRight } from 'lucide-react';
import { MARGO_CONTACT } from '../data/margoData';

interface NavbarProps {
  onOpenGetStarted: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenGetStarted }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Margo', href: '#why-margo' },
    { name: 'Clarity Guide', href: '#clarity-guide' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#C5A059]/20 py-3 shadow-xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="group flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#121824] text-[#FAF5EA] flex items-center justify-center font-serif text-xl font-bold tracking-tight border border-[#C5A059]/40 group-hover:border-[#C5A059] transition-colors">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-semibold text-[#121824] tracking-tight leading-none group-hover:text-[#B89343] transition-colors">
                Margo
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7A6B] font-medium mt-0.5">
                Advisory
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#121824]/80 hover:text-[#B89343] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={MARGO_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#121824] hover:text-[#B89343] px-3 py-2 rounded-full border border-[#C5A059]/30 hover:border-[#C5A059] transition-all bg-[#FAF5EA]/50"
              title="Chat with Margo on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onOpenGetStarted}
              className="bg-[#121824] hover:bg-[#1A2233] text-[#FDFBF7] hover:text-[#FAF5EA] px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 shadow-sm hover:shadow border border-[#C5A059]/30 hover:border-[#C5A059] flex items-center gap-2 group cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={MARGO_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-[#C5A059]/30 text-[#121824]"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#121824] hover:bg-[#FAF5EA] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FDFBF7] border-b border-[#C5A059]/30 px-4 pt-4 pb-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-serif font-medium text-[#121824] hover:text-[#B89343] py-2 border-b border-[#8C7A6B]/10"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <a
              href={`tel:${MARGO_CONTACT.phone}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-[#8C7A6B]/30 text-xs font-semibold text-[#121824]"
            >
              <Phone className="w-3.5 h-3.5 text-[#B89343]" />
              <span>Call: {MARGO_CONTACT.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenGetStarted();
              }}
              className="w-full bg-[#121824] text-[#FDFBF7] py-3 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#C5A059]/40 flex items-center justify-center gap-2"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
