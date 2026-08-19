import { whatsappLink } from '../lib/leadStore'
import type { Tab } from './Header'

export function Footer({ tab }: { tab: Tab }) {
  return (
    <footer className="bg-lic-blue text-white/90 border-t-2 border-lic-gold py-16 md:py-20 px-6 md:px-12 text-center md:text-left shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-3">
          <div className="flex flex-col gap-1.5">
            {tab === 'admin' && (
              <p className="text-sm md:text-base text-lic-gold font-sans tracking-widest font-extrabold uppercase text-center md:text-left">
                Margo Advisory
              </p>
            )}
            <div className="flex items-center gap-2.5 justify-center md:justify-start">
              <div className="w-3 h-3 rounded-full bg-lic-gold animate-pulse" />
              <p className="font-display font-extrabold text-base md:text-lg text-white tracking-wider">
                {tab === 'admin' ? 'Trusted Wealth Advisory' : 'Margo Advisory Client Portal'}
              </p>
            </div>
          </div>
          <p className="text-sm md:text-base text-blue-50/90 max-w-xl font-sans leading-relaxed">
            Personalized financial planning and protection solutions, delivered with integrity,
            expertise, and regulatory compliance.
          </p>
        </div>

        <div className="text-center md:text-right space-y-2">
          <p className="text-xs md:text-sm text-lic-gold font-sans tracking-widest font-black uppercase">
            Authorized Advisor
          </p>
          <p className="text-lg md:text-xl font-display font-black text-white">Marianne Gomes</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-emerald-300 hover:text-emerald-100 font-display font-medium tracking-wide transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            WhatsApp: +91 9930074680
          </a>
          <p className="text-xs text-blue-200/80 font-display tracking-wide">
            <a href="mailto:margoadvisory@gmail.com" className="hover:text-white transition-colors">
              margoadvisory@gmail.com
            </a>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-blue-200">
        <div className="hidden md:block" />
        <p className="text-[12px] md:ml-auto">Margo Advisory © {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
