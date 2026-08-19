import { FileSpreadsheet, User } from 'lucide-react'
import { Logo } from './Logo'

export type Tab = 'client' | 'admin'

interface Props {
  tab: Tab
  onTabChange: (tab: Tab) => void
  /** Survey-only mode hides the nav, matching the original's embed mode. */
  surveyOnly: boolean
}

export function Header({ tab, onTabChange, surveyOnly }: Props) {
  return (
    <header className="w-full bg-lic-blue border-b-2 border-lic-gold sticky top-0 z-50 shadow-md py-2.5 px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-4 text-white">
      <div className="flex items-center gap-3">
        <Logo className="w-10 h-10 md:w-11 md:h-11" />
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display font-extrabold text-base text-white tracking-tight">
              Margo Advisory
            </h1>
          </div>
          <p className="text-[11px] text-blue-100 font-sans font-bold tracking-wide">
            Wealth • Protection • Legacy
          </p>
        </div>
      </div>

      {!surveyOnly && (
        <div className="flex items-center gap-3 bg-white/10 p-1 rounded-2xl border border-white/15 w-max md:w-auto">
          <button
            type="button"
            id="tab-client"
            onClick={() => onTabChange('client')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              tab === 'client' ? 'bg-white text-lic-blue shadow-sm' : 'text-blue-100 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" /> Financial Profile
          </button>
          <button
            type="button"
            id="tab-admin"
            onClick={() => onTabChange('admin')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              tab === 'admin' ? 'bg-lic-gold text-slate-900 shadow-sm' : 'text-blue-100 hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" /> Advisor Console
          </button>
        </div>
      )}
    </header>
  )
}
