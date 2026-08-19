import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CircleAlert, CircleQuestionMark, ShieldCheck, Sparkles, TrendingUp, User } from 'lucide-react'

import { EMPTY_SURVEY, type Lead, type SurveyData, type SurveyErrors } from '../../types'
import { calculateAge, isSectionOneComplete, validateSurvey } from '../../lib/validation'
import { leadStore } from '../../lib/leadStore'
import {
  INVESTMENT_MODES,
  LUMPSUM_BUDGETS,
  MARGO_SERVICES,
  MONTHLY_BUDGETS,
  SALARY_RANGES,
} from '../../lib/options'
import { AdvisorCard } from './AdvisorCard'
import { MilestoneNav } from './MilestoneNav'
import { inputClass } from '../../lib/styles'
import { BudgetChip, ChoicePill, ChoiceTile, FieldError, Label, LockedNotice } from './ui'

export function SurveyForm() {
  const [data, setData] = useState<SurveyData>(EMPTY_SURVEY)
  const [errors, setErrors] = useState<SurveyErrors>({})
  const [activeSection, setActiveSection] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<Lead | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const sectionRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]

  const unlocked = useMemo(() => isSectionOneComplete(data), [data])

  function clearError(key: keyof SurveyErrors) {
    setErrors((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'dob' ? { age: calculateAge(value) } : {}),
    }))
    clearError(name as keyof SurveyErrors)
  }

  function goToSection(step: number) {
    if (!unlocked && step > 1) {
      setErrors((prev) => ({
        ...prev,
        sectionLock:
          'Please complete Full Name, Phone, Email, and Date of Birth in Section 1 to unlock further steps.',
      }))
      sectionRefs[0].current?.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(1)
      return
    }
    clearError('sectionLock')
    setActiveSection(step)
    sectionRefs[step - 1].current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  function toggleService(service: string) {
    setData((prev) => ({
      ...prev,
      margoHelp: prev.margoHelp.includes(service)
        ? prev.margoHelp.filter((s) => s !== service)
        : [...prev.margoHelp, service],
    }))
    clearError('margoHelp')
  }

  function toggleBudget(budget: string) {
    setData((prev) => ({
      ...prev,
      investmentBudget: prev.investmentBudget.includes(budget)
        ? prev.investmentBudget.filter((b) => b !== budget)
        : [...prev.investmentBudget, budget],
    }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (submitting || submitted) return

    const found = validateSurvey(data)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      // Jump to the earliest section that still has a problem.
      const target = found.fullName || found.phone || found.email || found.dob
        ? 1
        : found.salaryRange || found.investmentMode
          ? 2
          : 3
      setActiveSection(target)
      sectionRefs[target - 1].current?.scrollIntoView({ behavior: 'smooth' })
      return
    }

    setSubmitting(true)
    setSubmitError(null)
    try {
      const lead = await leadStore.submit({ ...data, age: calculateAge(data.dob) })
      setSubmitted(lead)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      console.error(err)
      setSubmitError('We could not send your enquiry. Please try again, or reach us on WhatsApp.')
    } finally {
      setSubmitting(false)
    }
  }

  function reset() {
    setData(EMPTY_SURVEY)
    setErrors({})
    setActiveSection(1)
    setSubmitted(null)
    setSubmitError(null)
  }

  return (
    <div className="w-full max-w-6xl mx-auto pb-10" id="form-container">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[100px] z-30">
          <AdvisorCard />
          <MilestoneNav data={data} activeSection={activeSection} onJump={goToSection} />
        </aside>

        <div className="lg:col-span-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {submitted && (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-3xl text-emerald-800 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-display font-bold text-slate-800">Enquiry Received</h4>
                    <p className="text-xs text-slate-600">
                      Your details have been submitted to Marianne Gomes at Margo Advisory.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="px-5 py-2.5 bg-lic-blue hover:bg-opacity-90 text-white font-display font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-1 flex-shrink-0"
                >
                  Start New Enquiry
                </button>
              </div>
            )}

            <fieldset disabled={!!submitted} className="space-y-6">
              {/* ---------------- Section 1 ---------------- */}
              <div
                ref={sectionRefs[0]}
                id="section-1"
                onClick={() => setActiveSection(1)}
                className={`glass-panel p-6 md:p-8 rounded-3xl transition-all duration-300 relative overflow-hidden ${
                  activeSection === 1
                    ? 'ring-2 ring-lic-blue shadow-lg scale-[1.01]'
                    : 'opacity-95 hover:opacity-100 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-2xl ${activeSection === 1 ? 'bg-lic-blue text-white' : 'bg-blue-50 text-lic-blue'}`}
                  >
                    <User className="w-5 h-5" />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-mono text-lic-blue bg-blue-50 px-2 py-0.5 rounded">
                          SECTION 01
                        </span>
                        <span className="text-red-500 text-xs font-bold font-mono">* Required</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-lic-dark mt-1">
                        Personal Information
                      </h3>
                      <p className="text-slate-500 text-sm">Help us know who we are planning for.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div className="md:col-span-2">
                        <Label>1. Full Name</Label>
                        <input
                          type="text"
                          name="fullName"
                          value={data.fullName}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={inputClass(errors.fullName)}
                        />
                        <FieldError message={errors.fullName} />
                      </div>

                      <div>
                        <Label>2. Phone / WhatsApp Number</Label>
                        <input
                          type="tel"
                          name="phone"
                          value={data.phone}
                          onChange={handleChange}
                          placeholder="E.g., +91 98765 43210"
                          className={inputClass(errors.phone)}
                        />
                        <FieldError message={errors.phone} />
                      </div>

                      <div>
                        <Label>3. Email Address</Label>
                        <input
                          type="email"
                          name="email"
                          value={data.email}
                          onChange={handleChange}
                          placeholder="E.g., client@example.com"
                          className={inputClass(errors.email)}
                        />
                        <FieldError message={errors.email} />
                      </div>

                      <div className="md:col-span-2">
                        <Label>4. Date of Birth</Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
                          <input
                            type="date"
                            name="dob"
                            value={data.dob}
                            onChange={handleChange}
                            className={inputClass(errors.dob)}
                          />
                          {data.age !== '' ? (
                            <div className="text-xs text-slate-600 bg-slate-100/80 px-4 py-3 rounded-xl border border-slate-200 font-medium">
                              Age:{' '}
                              <span className="font-mono font-bold text-lic-blue">
                                {data.age} years
                              </span>{' '}
                              (Auto-calculated)
                            </div>
                          ) : (
                            <div className="text-xs text-slate-400 italic px-2">
                              Select Date of Birth from calendar
                            </div>
                          )}
                        </div>
                        <FieldError message={errors.dob} />
                      </div>
                    </div>

                    {unlocked && activeSection === 1 && (
                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            goToSection(2)
                          }}
                          className="px-5 py-2.5 bg-lic-blue hover:bg-blue-800 text-white font-medium text-xs rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
                        >
                          Next: Income &amp; Investment Plan
                          <ArrowRight className="w-4 h-4 text-lic-gold" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ---------------- Section 2 ---------------- */}
              <div
                ref={sectionRefs[1]}
                id="section-2"
                onClick={() => setActiveSection(unlocked ? 2 : 1)}
                className={`glass-panel p-6 md:p-8 rounded-3xl transition-all duration-300 relative overflow-hidden ${
                  activeSection === 2
                    ? 'ring-2 ring-lic-blue shadow-lg scale-[1.01]'
                    : 'opacity-95 hover:opacity-100 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-2xl ${activeSection === 2 && unlocked ? 'bg-lic-blue text-white' : 'bg-blue-50 text-lic-blue'}`}
                  >
                    <TrendingUp className="w-5 h-5" />
                  </div>

                  <div className="flex-1 space-y-5">
                    <div>
                      <span className="text-xs font-bold font-mono text-lic-blue bg-blue-50 px-2 py-0.5 rounded">
                        SECTION 02
                      </span>
                      <h3 className="font-display text-xl font-bold text-lic-dark mt-1">
                        Income &amp; Investment Plan
                      </h3>
                      <p className="text-slate-500 text-sm">
                        Tell us about your income bracket and investment comfort zone.
                      </p>
                    </div>

                    {!unlocked ? (
                      <LockedNotice />
                    ) : (
                      <div className="space-y-6 pt-1">
                        <div>
                          <Label>5. Annual Income Range</Label>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                            {SALARY_RANGES.map((range) => (
                              <ChoicePill
                                key={range}
                                label={range}
                                selected={data.salaryRange === range}
                                onClick={() => {
                                  setData((p) => ({ ...p, salaryRange: range }))
                                  clearError('salaryRange')
                                }}
                              />
                            ))}
                          </div>
                          <FieldError message={errors.salaryRange} />
                        </div>

                        <div className="space-y-4 border-t border-slate-100 pt-5">
                          <div>
                            <Label>6. How would you prefer to invest?</Label>
                            <p className="text-slate-500 text-xs mb-3">
                              Select your preferred frequency or method.
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                              {INVESTMENT_MODES.map((mode) => (
                                <button
                                  key={mode}
                                  type="button"
                                  onClick={() => {
                                    setData((p) => ({ ...p, investmentMode: mode }))
                                    clearError('investmentMode')
                                  }}
                                  className={`p-3 rounded-xl border text-xs font-medium transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                                    data.investmentMode === mode
                                      ? 'bg-blue-50/80 border-lic-blue text-lic-blue ring-1 ring-lic-blue font-bold shadow-sm'
                                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
                                  }`}
                                >
                                  <span>{mode}</span>
                                </button>
                              ))}
                            </div>
                            <FieldError message={errors.investmentMode} />
                          </div>

                          <AnimatePresence>
                            {data.investmentMode && data.investmentMode !== 'Not sure yet' && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80 space-y-4 overflow-hidden"
                              >
                                <Label optional>What investment budget are you comfortable with?</Label>

                                {(data.investmentMode === 'Monthly' || data.investmentMode === 'Both') && (
                                  <div className="space-y-2">
                                    <span className="text-[11px] font-bold text-slate-600 block">
                                      Monthly Budget:
                                    </span>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                      {MONTHLY_BUDGETS.map((b) => (
                                        <BudgetChip
                                          key={b}
                                          label={b}
                                          selected={data.investmentBudget.includes(b)}
                                          onClick={() => toggleBudget(b)}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {(data.investmentMode === 'Lump Sum' || data.investmentMode === 'Both') && (
                                  <div className="space-y-2 pt-1">
                                    <span className="text-[11px] font-bold text-slate-600 block">
                                      Lump Sum Budget:
                                    </span>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                      {LUMPSUM_BUDGETS.map((b) => (
                                        <BudgetChip
                                          key={b}
                                          label={b}
                                          selected={data.investmentBudget.includes(b)}
                                          onClick={() => toggleBudget(b)}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {activeSection === 2 && (
                          <div className="pt-2 flex justify-end">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                goToSection(3)
                              }}
                              className="px-5 py-2.5 bg-lic-blue hover:bg-blue-800 text-white font-medium text-xs rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
                            >
                              Next: Services Needed
                              <ArrowRight className="w-4 h-4 text-lic-gold" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ---------------- Section 3 ---------------- */}
              <div
                ref={sectionRefs[2]}
                id="section-3"
                onClick={() => setActiveSection(unlocked ? 3 : 1)}
                className={`glass-panel p-6 md:p-8 rounded-3xl transition-all duration-300 relative overflow-hidden ${
                  activeSection === 3
                    ? 'ring-2 ring-lic-blue shadow-lg scale-[1.01]'
                    : 'opacity-95 hover:opacity-100 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-2xl ${activeSection === 3 && unlocked ? 'bg-lic-blue text-white' : 'bg-blue-50 text-lic-blue'}`}
                  >
                    <CircleQuestionMark className="w-5 h-5" />
                  </div>

                  <div className="flex-1 space-y-6">
                    <div>
                      <span className="text-xs font-bold font-mono text-lic-blue bg-blue-50 px-2 py-0.5 rounded">
                        SECTION 03
                      </span>
                      <h3 className="font-display text-xl font-bold text-lic-dark mt-1">
                        Services &amp; Additional Details
                      </h3>
                      <p className="text-slate-500 text-sm">
                        Select what you would like Margo Advisory to assist you with.
                      </p>
                    </div>

                    {!unlocked ? (
                      <LockedNotice />
                    ) : (
                      <div className="space-y-6">
                        <div>
                          <Label>7. What can Margo help you with?</Label>
                          <p className="text-slate-500 text-xs mb-3">Select all that apply:</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                            {MARGO_SERVICES.map((s) => (
                              <ChoiceTile
                                key={s}
                                label={s}
                                selected={data.margoHelp.includes(s)}
                                onClick={() => toggleService(s)}
                              />
                            ))}
                          </div>
                          <FieldError message={errors.margoHelp} />
                        </div>

                        <div className="border-t border-slate-100 pt-5">
                          <Label optional>8. Anything you&#39;d like us to know?</Label>
                          <textarea
                            name="additionalNotes"
                            value={data.additionalNotes}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Share any specific goals, questions, or preferences..."
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-lic-blue focus:bg-white transition-all text-sm resize-y"
                          />
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Your details are kept 100% confidential.</span>
                          </div>
                          <button
                            type="submit"
                            disabled={submitting}
                            className={`px-8 py-3.5 rounded-xl font-display font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 w-full md:w-auto ${
                              submitting
                                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                                : 'bg-lic-blue hover:bg-blue-900 text-white cursor-pointer'
                            }`}
                          >
                            {submitting ? (
                              <>
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                  <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                  />
                                  <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                  />
                                </svg>
                                Sending...
                              </>
                            ) : (
                              <>
                                Let&rsquo;s Plan Together
                                <Sparkles className="w-4 h-4 text-lic-gold" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </fieldset>

            {errors.sectionLock && (
              <div className="p-4 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl flex items-center gap-3">
                <CircleAlert className="w-5 h-5 flex-shrink-0 text-amber-600" />
                <span>{errors.sectionLock}</span>
              </div>
            )}

            {submitError && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-3">
                <CircleAlert className="w-5 h-5 flex-shrink-0 text-red-500" />
                <span>{submitError}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
