import type { Lead, LeadStatus, SurveyData } from '../types'
import { calculateAge } from './validation'
import { firebaseEnabled, getFirebase } from './firebase'

/**
 * Everything the app needs from a backend. The survey and the Advisor Desk talk
 * to this and nothing else, so swapping Firestore for an API, a Sheet, or
 * anything else is a one-file change.
 */
export interface LeadStore {
  readonly kind: 'firestore' | 'local'
  submit(data: SurveyData): Promise<Lead>
  list(): Promise<Lead[]>
  updateStatus(id: string, status: LeadStatus): Promise<void>
  setDeleted(id: string, isDeleted: boolean): Promise<void>
}

const COLLECTION = 'leads'

function newLead(data: SurveyData, id: string): Lead {
  return {
    ...data,
    age: calculateAge(data.dob),
    id,
    submittedAt: new Date().toISOString(),
    status: 'New',
    isDeleted: false,
  }
}

/* ------------------------------------------------------------------ *
 * Firestore — browser SDK, no server. Rules in firestore.rules allow
 * anonymous `create` but restrict reads/updates to the advisor account.
 * ------------------------------------------------------------------ */

const firestoreStore: LeadStore = {
  kind: 'firestore',

  async submit(data) {
    const { db } = await getFirebase()
    const { collection, addDoc, serverTimestamp } = await import('firebase/firestore')
    const payload = newLead(data, '')
    const ref = await addDoc(collection(db, COLLECTION), {
      ...payload,
      id: undefined,
      createdAt: serverTimestamp(),
    })
    return { ...payload, id: ref.id }
  },

  async list() {
    const { db } = await getFirebase()
    const { collection, getDocs, orderBy, query } = await import('firebase/firestore')
    const snap = await getDocs(query(collection(db, COLLECTION), orderBy('createdAt', 'desc')))
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Lead, 'id'>), id: d.id }))
  },

  async updateStatus(id, status) {
    const { db } = await getFirebase()
    const { doc, updateDoc } = await import('firebase/firestore')
    await updateDoc(doc(db, COLLECTION, id), { status })
  },

  async setDeleted(id, isDeleted) {
    const { db } = await getFirebase()
    const { doc, updateDoc } = await import('firebase/firestore')
    // Soft delete, matching the original — the row stays auditable.
    await updateDoc(doc(db, COLLECTION, id), { isDeleted, status: isDeleted ? 'Deleted' : 'New' })
  },
}

/* ------------------------------------------------------------------ *
 * Local — localStorage stand-in so the app is fully usable (and the
 * Advisor Desk demoable) before any Firebase project exists.
 * ------------------------------------------------------------------ */

const STORAGE_KEY = 'margo.leads'

function readLocal(): Lead[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Lead[]
  } catch {
    return []
  }
}

function writeLocal(leads: Lead[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
}

const localStore: LeadStore = {
  kind: 'local',

  async submit(data) {
    const lead = newLead(data, `local-${Date.now()}`)
    writeLocal([lead, ...readLocal()])
    return lead
  },

  async list() {
    return readLocal()
  },

  async updateStatus(id, status) {
    writeLocal(readLocal().map((l) => (l.id === id ? { ...l, status } : l)))
  },

  async setDeleted(id, isDeleted) {
    writeLocal(readLocal().map((l) => (l.id === id ? { ...l, isDeleted } : l)))
  },
}

export const leadStore: LeadStore = firebaseEnabled ? firestoreStore : localStore

/** Prefilled WhatsApp handoff — works with or without a backend. */
export function whatsappLink(text = 'Hello Margo Advisory, I would like to know more about your services.') {
  return `https://wa.me/919930074680?text=${encodeURIComponent(text)}`
}
