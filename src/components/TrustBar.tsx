import { FileSpreadsheet, ShieldCheck, Users } from 'lucide-react'

const ITEMS = [
  {
    icon: ShieldCheck,
    title: '✔ Secure & Compliant',
    body: 'Full compliance with the Personal Data Protection measures and active client security controls.',
  },
  {
    icon: Users,
    title: '✔ Financial Planning',
    body: 'Direct insights on policy premiums, endowment schemes, and customized pension advice.',
  },
  {
    icon: FileSpreadsheet,
    title: '✔ Client Reports',
    body: 'Tabular spreadsheets and advisory responses mapped seamlessly for personal client summaries.',
  },
]

export function TrustBar() {
  return (
    <section className="bg-white border-t border-slate-100 py-16 md:py-24 px-6 mt-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 text-center">
        {ITEMS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="space-y-4">
            <div className="mx-auto w-12 h-12 rounded-xl bg-blue-50 text-lic-blue flex items-center justify-center">
              <Icon className="w-6 h-6" />
            </div>
            <p className="font-display font-bold text-slate-800 text-base">{title}</p>
            <p className="text-slate-500 text-xs font-sans leading-relaxed max-w-xs mx-auto">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
