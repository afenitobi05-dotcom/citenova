import { Card } from '../components/Card'
import { CitationForm } from '../components/CitationForm'
import { PageHero } from '../components/Nav'
import { ArrowLink, Badge } from '../components/Bits'
import { SERVICES } from '../data'
import { useSite, money } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

export function Cite() {
  useDocumentTitle('Citation analysis request')
  const { db } = useSite()
  const recent = db.citations.slice(0, 3)
  return (
    <div className="grid gap-2 p-2">
      <PageHero
        title={['Citation', 'analysis request']}
        eyebrow="Citation service"
        intro="Ask for a citation profile, reference audit or tracking set-up. An analyst scopes the work, quotes a fixed price and confirms the timeline before anything starts."
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="accent">No guaranteed citations</Badge>
            <Badge tone="outline">Written report</Badge>
          </div>
        }
      />
      <div className="grid gap-2 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
        <Card className="p-5 sm:p-10">
          <CitationForm />
        </Card>
        <div className="grid content-start gap-2">
          <Card className="p-6">
            <p className="caps text-muted">Typical prices</p>
            <ul className="mt-4 grid gap-3">
              {SERVICES.slice(0, 3).map((s) => (
                <li key={s.slug} className="border-b border-line pb-3 last:border-b-0">
                  <p className="text-[15px] font-medium">{s.title}</p>
                  <p className="text-[13.5px] text-muted">
                    {s.price} · {s.turnaround}
                  </p>
                </li>
              ))}
            </ul>
            <ArrowLink to="/services#pricing" size="sm" className="mt-4">
              All packages
            </ArrowLink>
          </Card>
          <Card className="p-6">
            <p className="caps text-muted">Your recent requests</p>
            {recent.length ? (
              <ul className="mt-3 grid gap-3">
                {recent.map((c) => (
                  <li key={c.id} className="border-b border-line pb-3 last:border-b-0">
                    <p className="text-[14px] font-medium">{c.publicationTitle}</p>
                    <p className="text-[13px] text-muted tabular-nums">
                      {c.ref} · {c.status.replace('_', ' ')}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[14px] text-muted">Requests you send appear here and in your dashboard.</p>
            )}
          </Card>
          <Card tone="night" className="p-6">
            <p className="caps text-night-muted">What we will not do</p>
            <p className="mt-2 text-[14px] leading-relaxed text-white/90">
              Sell citations, insert references into other papers, or promise a citation count. We improve visibility and accuracy; the research earns the citations.
            </p>
            <p className="mt-3 text-[13px] text-night-muted">Analysis from {money(480)}.</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
