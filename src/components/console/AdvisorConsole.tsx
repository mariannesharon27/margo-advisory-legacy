import { useCallback, useEffect, useState } from 'react'
import { Loader2, Lock, LogOut, RotateCcw, Trash2 } from 'lucide-react'

import type { Lead, LeadStatus } from '../../types'
import { LEAD_STATUSES } from '../../lib/options'
import { leadStore } from '../../lib/leadStore'
import { ADVISOR_EMAIL, firebaseEnabled, getFirebase } from '../../lib/firebase'

interface Session {
  email: string
  name: string
}

export function AdvisorConsole() {
  const [session, setSession] = useState<Session | null>(null)
  const [checkingAuth, setCheckingAuth] = useState(firebaseEnabled)
  const [authError, setAuthError] = useState('')
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(false)

  // In local mode there is no auth to perform — the store is this browser only.
  useEffect(() => {
    if (!firebaseEnabled) return
    let cancelled = false
    getFirebase().then(async ({ auth }) => {
      const { onAuthStateChanged } = await import('firebase/auth')
      onAuthStateChanged(auth, (user) => {
        if (cancelled) return
        setCheckingAuth(false)
        setSession(user ? { email: user.email ?? '', name: user.displayName ?? 'Advisor' } : null)
      })
    })
    return () => {
      cancelled = true
    }
  }, [])

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      setLeads(await leadStore.list())
    } catch (err) {
      console.error(err)
      setAuthError('Could not load leads. Check your Firestore rules and that you are signed in as the advisor.')
    } finally {
      setLoading(false)
    }
  }, [])

  const signedIn = !firebaseEnabled || !!session
  useEffect(() => {
    if (signedIn) void refresh()
  }, [signedIn, refresh])

  async function signIn() {
    setAuthError('')
    try {
      const { auth } = await getFirebase()
      const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth')
      const result = await signInWithPopup(auth, new GoogleAuthProvider())
      if (ADVISOR_EMAIL && result.user.email !== ADVISOR_EMAIL) {
        const { signOut } = await import('firebase/auth')
        await signOut(auth)
        setAuthError('That account is not authorized for the Advisor Desk.')
      }
    } catch (err) {
      console.error(err)
      setAuthError('Sign-in failed. Please try again.')
    }
  }

  async function signOutNow() {
    const { auth } = await getFirebase()
    const { signOut } = await import('firebase/auth')
    await signOut(auth)
    setLeads([])
  }

  async function changeStatus(id: string, status: LeadStatus) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
    try {
      await leadStore.updateStatus(id, status)
    } catch (err) {
      console.error(err)
      void refresh()
    }
  }

  async function toggleDeleted(lead: Lead) {
    const next = !lead.isDeleted
    setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, isDeleted: next } : l)))
    try {
      await leadStore.setDeleted(lead.id, next)
    } catch (err) {
      console.error(err)
      void refresh()
    }
  }

  if (checkingAuth) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="w-6 h-6 animate-spin text-lic-blue" />
      </div>
    )
  }

  if (!signedIn) return <SignInGate onSignIn={signIn} error={authError} />

  const active = leads.filter((l) => !l.isDeleted)
  const stats = [
    { label: 'Total Leads', value: active.length },
    { label: 'New', value: active.filter((l) => l.status === 'New' || !l.status).length },
    { label: 'Contacted', value: active.filter((l) => l.status === 'Contacted').length },
    { label: 'In Progress', value: active.filter((l) => l.status === 'In Progress').length },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display font-black text-3xl text-lic-dark tracking-tight">Advisor Desk</h2>
          <p className="text-slate-500 text-sm mt-1">
            {leadStore.kind === 'local'
              ? 'Local preview mode — submissions are stored in this browser only.'
              : `Signed in as ${session?.email}`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refresh}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:border-slate-300 transition-all cursor-pointer flex items-center gap-2"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
          {firebaseEnabled && (
            <button
              type="button"
              onClick={signOutNow}
              className="px-4 py-2 rounded-xl bg-lic-blue text-white text-xs font-bold hover:bg-blue-900 transition-all cursor-pointer flex items-center gap-2"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign out
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">{s.label}</p>
            <p className="font-mono font-bold text-2xl text-lic-blue mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {authError && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">{authError}</div>
      )}

      {leads.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center">
          <h3 className="font-display font-bold text-lg text-slate-700">No client profiles yet</h3>
          <p className="text-slate-500 text-sm mt-2">
            Share your Financial Profile link to receive your first client submission.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-slate-400 font-bold border-b border-slate-200 bg-slate-50/60">
                <th className="py-4 px-4">Client</th>
                <th className="py-4 px-4">Contact</th>
                <th className="py-4 px-4">Age</th>
                <th className="py-4 px-4">Income</th>
                <th className="py-4 px-4 min-w-[220px]">Services</th>
                <th className="py-4 px-4 min-w-[130px]">Progress State</th>
                <th className="py-4 px-4" />
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  className={`border-b border-slate-100 last:border-0 text-sm ${lead.isDeleted ? 'opacity-45' : ''}`}
                >
                  <td className="py-4 px-4">
                    <p className="font-display font-bold text-slate-800">{lead.fullName}</p>
                    <p className="text-[11px] text-slate-400 font-mono">
                      {new Date(lead.submittedAt).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-600">
                    <p>{lead.phone}</p>
                    <p className="text-slate-400">{lead.email}</p>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-slate-700">{lead.age || '—'}</td>
                  <td className="py-4 px-4 text-xs text-slate-700">{lead.salaryRange || '—'}</td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {lead.margoHelp.map((s) => (
                        <span
                          key={s}
                          className="text-[10px] bg-blue-50 text-lic-blue border border-blue-200 px-2 py-0.5 rounded-full font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select
                      value={lead.status || 'New'}
                      disabled={lead.isDeleted}
                      onChange={(e) => changeStatus(lead.id, e.target.value as LeadStatus)}
                      className={`text-xs font-bold px-2 py-1.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-lic-blue ${
                        lead.status === 'Closed'
                          ? 'bg-slate-200 text-slate-700'
                          : lead.status === 'In Progress'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                            : lead.status === 'Contacted'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-100'
                      } ${lead.isDeleted ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'}`}
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => toggleDeleted(lead)}
                      title={lead.isDeleted ? 'Restore' : 'Archive'}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                    >
                      {lead.isDeleted ? <RotateCcw className="w-4 h-4" /> : <Trash2 className="w-4 h-4" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function SignInGate({ onSignIn, error }: { onSignIn: () => void; error: string }) {
  return (
    <div className="flex justify-center py-12">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-10 max-w-md w-full text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 text-lic-blue flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-display font-black text-3xl text-lic-dark tracking-tight">Advisor Desk</h2>
          <p className="text-[11px] uppercase tracking-widest font-bold text-slate-400 mt-1">
            Margo Advisory
          </p>
        </div>
        <p className="text-slate-500 text-sm">
          Sign in with the authorized advisor account to access client portfolios.
        </p>

        {error && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>
        )}

        <button
          type="button"
          onClick={onSignIn}
          className="w-full py-3.5 rounded-xl bg-lic-blue text-white font-display font-bold text-sm hover:bg-blue-900 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          Sign in with Google
        </button>
      </div>
    </div>
  )
}
