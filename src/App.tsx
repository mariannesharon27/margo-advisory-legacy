import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyMargoSection } from './components/WhyMargoSection';
import { ClarityInteractiveSection } from './components/ClarityInteractiveSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GetStartedModal } from './components/GetStartedModal';
import { MARGO_CONTACT } from './data/margoData';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  // True while the hero CTA is on screen; the navbar CTA hides in that window.
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#121824] flex flex-col font-sans selection:bg-[#E2D1A8] selection:text-[#0F141C]">
      {/* Sticky Header */}
      <Navbar
        onOpenGetStarted={() => setIsGetStartedOpen(true)}
        showGetStarted={!heroCtaVisible}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <HeroSection
          onOpenGetStarted={() => setIsGetStartedOpen(true)}
          onCtaVisibilityChange={setHeroCtaVisible}
        />
        <ServicesSection onOpenGetStarted={() => setIsGetStartedOpen(true)} />
        <WhyMargoSection />
        <ClarityInteractiveSection />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Get Started Modal */}
      <GetStartedModal
        isOpen={isGetStartedOpen}
        onClose={() => setIsGetStartedOpen(false)}
      />

      {/* Floating Persistent WhatsApp Quick-Action Button */}
      <a
        href={MARGO_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#121824] hover:bg-[#1A2233] text-[#FAF5EA] p-3.5 sm:px-5 sm:py-3 rounded-full border border-[#C5A059]/50 shadow-xl shadow-[#121824]/20 flex items-center gap-3 group transition-all duration-300 hover:scale-105"
        title="Chat with Margo Advisory on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 text-[#25D366]" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping" />
        </div>
        <span className="hidden sm:inline text-xs font-semibold tracking-wide text-[#FAF5EA]">
          Chat with Margo
        </span>
      </a>
    </div>
  );
}
