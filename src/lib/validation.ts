import type { SurveyData, SurveyErrors } from '../types'

/** Whole years between `dob` and today; '' for an empty or future date. */
export function calculateAge(dob: string): number | '' {
  if (!dob) return ''
  const birth = new Date(dob)
  if (Number.isNaN(birth.getTime())) return ''
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDelta = today.getMonth() - birth.getMonth()
  if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < birth.getDate())) age--
  return age >= 0 && age < 130 ? age : ''
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
/** Accepts +country codes, spaces and dashes; requires 10-15 digits. */
const PHONE_RE = /^\+?[\d\s-]{10,18}$/

/** Section 1 is the gate: sections 2 and 3 stay locked until these four are valid. */
export function isSectionOneComplete(data: SurveyData): boolean {
  return (
    data.fullName.trim().length > 0 &&
    PHONE_RE.test(data.phone.trim()) &&
    EMAIL_RE.test(data.email.trim()) &&
    data.dob.trim().length > 0
  )
}

export function isSectionTwoComplete(data: SurveyData): boolean {
  return data.salaryRange !== '' && data.investmentMode !== ''
}

export function validateSurvey(data: SurveyData): SurveyErrors {
  const errors: SurveyErrors = {}

  if (!data.fullName.trim()) errors.fullName = 'Full Name is required.'

  if (!data.phone.trim()) errors.phone = 'Phone / WhatsApp Number is required.'
  else if (!PHONE_RE.test(data.phone.trim())) errors.phone = 'Please enter a valid phone number.'

  if (!data.email.trim()) errors.email = 'Email Address is required.'
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = 'Please enter a valid email address.'

  if (!data.dob.trim()) errors.dob = 'Date of Birth is required.'
  if (!data.salaryRange) errors.salaryRange = 'Please select your Annual Income Range.'
  if (!data.investmentMode) errors.investmentMode = 'Please select your investment preference.'
  if (data.margoHelp.length === 0)
    errors.margoHelp = 'Please select at least one area Margo can help you with.'

  return errors
}

/** Drives the sidebar progress bar: 33% per completed section. */
export function calculateProgress(data: SurveyData): number {
  let done = 0
  if (isSectionOneComplete(data)) done++
  if (isSectionTwoComplete(data)) done++
  if (data.margoHelp.length > 0) done++
  return Math.round((done / 3) * 100)
}
