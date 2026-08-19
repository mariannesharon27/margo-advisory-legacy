import { Check, CircleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

export function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
      <CircleAlert className="w-3 h-3" /> {message}
    </p>
  )
}

export function Label({ children, optional }: { children: ReactNode; optional?: boolean }) {
  return (
    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
      {children}{' '}
      {optional ? (
        <span className="text-slate-400 font-normal italic">(Optional)</span>
      ) : (
        <span className="text-red-500">*</span>
      )}
    </label>
  )
}

/** Radio-style pill used for income range and investment mode. */
export function ChoicePill({
  label,
  selected,
  onClick,
  showCheck = true,
}: {
  label: string
  selected: boolean
  onClick: () => void
  showCheck?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`p-3 rounded-xl border text-xs font-medium transition-all text-left flex items-center justify-between cursor-pointer ${
        selected
          ? 'bg-blue-50/80 border-lic-blue text-lic-blue ring-1 ring-lic-blue font-bold shadow-sm'
          : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
      }`}
    >
      <span>{label}</span>
      {showCheck && selected && <Check className="w-4 h-4 text-lic-blue shrink-0" />}
    </button>
  )
}

/** Checkbox-style tile used for the multi-select services grid. */
export function ChoiceTile({
  label,
  selected,
  onClick,
}: {
  label: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`p-3 rounded-xl border text-left text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
        selected
          ? 'bg-blue-50/80 border-lic-blue text-lic-blue ring-1 ring-lic-blue font-bold shadow-sm'
          : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
      }`}
    >
      <span>{label}</span>
      <span
        className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-all ${
          selected ? 'bg-lic-blue border-lic-blue text-white' : 'border-slate-300 bg-white'
        }`}
      >
        {selected && <Check className="w-3.5 h-3.5" />}
      </span>
    </button>
  )
}

/** Smaller chip used for the optional budget sub-grids. */
export function BudgetChip({
  label,
  selected,
  onClick,
}: {
  label: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-2 rounded-lg border text-xs text-left transition-all cursor-pointer ${
        selected
          ? 'bg-white border-lic-blue text-lic-blue font-bold'
          : 'bg-white/80 border-slate-200 text-slate-700 hover:border-slate-300'
      }`}
    >
      {label}
    </button>
  )
}

export function LockedNotice() {
  return (
    <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-500 italic">
      Please complete Section 1 (Name, Phone, Email, and Date of Birth) to unlock this section.
    </div>
  )
}
