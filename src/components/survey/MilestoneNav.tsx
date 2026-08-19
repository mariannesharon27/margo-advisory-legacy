import { CircleQuestionMark, TrendingUp, User } from 'lucide-react'
import type { SurveyData } from '../../types'
import { calculateProgress, isSectionOneComplete, isSectionTwoComplete } from '../../lib/validation'

interface Props {
  data: SurveyData
  activeSection: number
  onJump: (step: number) => void
}

export function MilestoneNav({ data, activeSection, onJump }: Props) {
  const unlocked = isSectionOneComplete(data)
  const progress = calculateProgress(data)

  const steps = [
    { step: 1, label: 'Personal Information', icon: User, locked: false, done: unlocked },
    { step: 2, label: 'Income & Investment Plan', icon: TrendingUp, locked: !unlocked, done: isSectionTwoComplete(data) },
    { step: 3, label: 'Services & Goals', icon: CircleQuestionMark, locked: !unlocked, done: data.margoHelp.length > 0 },
  ]

  return (
    <nav className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 space-y-5">
      <div className="flex items-center gap-2 text-xs md:text-sm text-slate-700 bg-slate-50 p-2.5 rounded-2xl border border-slate-200 font-sans">
        <span className="text-lic-gold text-sm">🔒</span>
        <span className="font-semibold text-[#3B1F0A]">
          Your information is encrypted and kept confidential
        </span>
      </div>

      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block px-1">
        Enquiry Milestones
      </span>

      <div className="space-y-1">
        {steps.map((s) => {
          const active = activeSection === s.step
          return (
            <button
              key={s.step}
              type="button"
              disabled={s.locked}
              onClick={() => onJump(s.step)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-all text-left group ${
                s.locked
                  ? 'opacity-40 cursor-not-allowed select-none bg-transparent'
                  : active
                    ? 'bg-blue-50/80 text-lic-blue font-bold border-l-4 border-lic-blue shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/80 cursor-pointer'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-5 h-5 rounded-full font-mono text-[9px] flex items-center justify-center font-bold ${
                    s.locked
                      ? 'bg-slate-100 text-slate-400'
                      : active
                        ? 'bg-lic-blue text-white'
                        : s.done
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                  }`}
                >
                  {String(s.step).padStart(2, '0')}
                </span>
                <span className="text-xs transition-colors font-sans">{s.label}</span>
              </div>
              {!s.locked && <span className="text-[10px]">{s.done ? '✓' : active ? '●' : ''}</span>}
            </button>
          )
        })}
      </div>

      <div className="pt-4 px-1 border-t border-slate-100 space-y-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-400 font-sans uppercase font-bold tracking-wider text-[10px]">
              Progress
            </span>
            <span className="font-mono font-bold text-[#3B1F0A]">{progress}% Complete</span>
          </div>

          <div className="relative flex items-center h-4 w-full select-none pt-1">
            <div className="absolute inset-y-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2" />
            <div
              className="absolute inset-y-1/2 left-0 h-0.5 bg-[#3B1F0A] -translate-y-1/2 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
            <div
              className="absolute w-3.5 h-3.5 rounded-full border-2 border-[#3B1F0A] bg-white flex items-center justify-center -translate-x-1/2 transition-all duration-500 ease-out"
              style={{ left: `${progress}%` }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-lic-gold" />
            </div>
          </div>
        </div>

        {/* ASCII monogram, reproduced from the original */}
        <div className="flex flex-col items-center justify-center pt-2">
          <div className="flex flex-col items-center font-mono select-none">
            <span className="text-lic-gold text-xs leading-none tracking-tight">╭──────╮</span>
            <span className="text-[#3B1F0A] text-xs leading-none font-extrabold py-1 px-4 border-x border-lic-gold flex items-center justify-center bg-slate-50/50">
              M
            </span>
            <span className="text-lic-gold text-xs leading-none tracking-tight">╰──────╯</span>
          </div>
          <span className="text-[11px] uppercase tracking-widest font-bold text-slate-500 mt-1.5 font-display">
            Margo Advisory
          </span>
        </div>
      </div>
    </nav>
  )
}
