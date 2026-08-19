export type LeadStatus = 'New' | 'Contacted' | 'In Progress' | 'Closed'

/** The shape the survey form collects. */
export interface SurveyData {
  fullName: string
  phone: string
  email: string
  dob: string
  age: number | ''
  salaryRange: string
  investmentMode: string
  investmentBudget: string[]
  margoHelp: string[]
  additionalNotes: string
}

/** A persisted enquiry: survey data plus server-side bookkeeping. */
export interface Lead extends SurveyData {
  id: string
  submittedAt: string
  status: LeadStatus
  isDeleted: boolean
  advisorNotes?: string
}

export const EMPTY_SURVEY: SurveyData = {
  fullName: '',
  phone: '',
  email: '',
  dob: '',
  age: '',
  salaryRange: '',
  investmentMode: '',
  investmentBudget: [],
  margoHelp: [],
  additionalNotes: '',
}

export type SurveyErrors = Partial<Record<keyof SurveyData | 'sectionLock', string>>
