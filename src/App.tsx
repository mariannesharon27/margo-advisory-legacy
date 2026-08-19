import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

import { Header, type Tab } from './components/Header'
import { Footer } from './components/Footer'
import { TrustBar } from './components/TrustBar'
import { SurveyForm } from './components/survey/SurveyForm'
import { AdvisorConsole } from './components/console/AdvisorConsole'

/**
 * Survey-only mode renders the enquiry form with no nav, for embedding or
 * sharing a client-facing link. Matches the original's triggers: a /portal or
 * /survey path, ?survey=only / ?mode=client / ?view=survey, or the same in the hash.
 */
function detectSurveyOnly(): boolean {
  const path = window.location.pathname.toLowerCase()
  if (path.endsWith('/portal') || path.endsWith('/survey') || path.includes('/portal/') || path.includes('/survey/'))
    return true

  const params = new URLSearchParams(window.location.search)
  if (params.get('survey') === 'only' || params.get('mode') === 'client' || params.get('view') === 'survey')
    return true

  return window.location.hash.includes('survey=only')
}

const surveyOnly = detectSurveyOnly()

export default function App() {
  const [tab, setTab] = useState<Tab>('client')

  return (
    <div className="min-h-screen bg-[#fdf6ef] flex flex-col font-sans text-[#2d251e] antialiased selection:bg-lic-blue/15 selection:text-lic-blue">
      <Header tab={tab} onTabChange={setTab} surveyOnly={surveyOnly} />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 lg:p-12">
        <AnimatePresence mode="wait">
          {tab === 'client' ? (
            <motion.div
              key="client-stage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-8"
            >
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="inline-flex items-center gap-1.5 bg-lic-blue/5 text-lic-blue font-bold text-[11px] tracking-widest uppercase px-3 py-1 rounded-full border border-lic-blue/5">
                  <Sparkles className="w-3.5 h-3.5 text-lic-gold" />
                  Shield Your Family&#39;s Future
                </span>
                <h2 className="font-display font-black text-3xl md:text-5xl text-lic-dark tracking-tight leading-tight">
                  Margo Advisory
                  <br />
                  Client Enquiry
                </h2>
                <p className="text-slate-500 font-sans text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                  Share your financial goals in 1 minute to receive expert guidance on wealth,
                  protection, tax planning, and investments.
                </p>
              </div>

              <SurveyForm />
            </motion.div>
          ) : (
            <motion.div
              key="admin-workspace"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <AdvisorConsole />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {tab === 'client' && <TrustBar />}
      <Footer tab={tab} />
    </div>
  )
}
