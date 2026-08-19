const INPUT_BASE =
  'w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-lic-blue focus:bg-white transition-all text-sm'

/** Shared text-input styling; switches to the error ring when a message is present. */
export function inputClass(hasError?: string) {
  return `${INPUT_BASE} ${hasError ? 'border-red-400 focus:ring-red-400' : 'border-slate-200'}`
}
