import { Sparkles } from 'lucide-react'
import { whatsappLink } from '../../lib/leadStore'

export function AdvisorCard() {
  return (
    <div className="bg-white rounded-3xl p-4 pb-3 shadow-sm border border-slate-200 flex flex-col items-center text-center relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-lic-blue" />

      <div className="w-12 h-12 rounded-full bg-slate-100 mb-2 overflow-hidden border-2 border-lic-blue flex items-center justify-center shadow-inner relative">
        <span className="font-display font-black text-base text-lic-blue">MG</span>
      </div>

      <h3 className="font-display font-bold text-base text-slate-800 leading-tight">Marianne Gomes</h3>

      <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5 font-bold flex items-center gap-1">
        <Sparkles className="w-3 h-3 text-lic-gold" /> Financial Advisor
      </p>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 px-3 py-1 rounded-full font-semibold transition-all my-1.5"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
        WhatsApp: +91 9930074680
      </a>

      <a
        href="mailto:margoadvisory@gmail.com"
        className="text-[11px] font-display text-slate-500 hover:text-lic-blue transition-colors"
      >
        margoadvisory@gmail.com
      </a>

      <div className="w-full h-px bg-slate-100 my-2" />

      <div className="text-xs text-left w-full opacity-95 text-slate-600 font-medium">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Status:</span>
          <span className="px-2 py-0.5 rounded text-[9px] font-bold text-[#3B1F0A] bg-[#FDF6EF] border border-[#eedecf] uppercase tracking-wider">
            Verified Expert
          </span>
        </div>
      </div>
    </div>
  )
}
