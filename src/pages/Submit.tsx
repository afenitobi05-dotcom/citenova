import { ArrowRight } from 'lucide-react'

import { ArrowLink } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { PageHero } from '../components/Nav'
import { SubmissionForm } from '../components/SubmissionForm'
import { PROCESS } from '../data'
import { useSite } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

export function Submit() {
  useDocumentTitle('Submit research')
  const { user } = useSite()
  return (
    <div className="grid gap-2 p-2">
      <PageHero
        title={['Submit', 'your research']}
        eyebrow="For authors"
        intro="Send a manuscript for editorial assessment. We check scope, integrity and reference accuracy first, then start peer review with named editors."
        aside={
          <p className="mt-6 text-sm text-muted">PDF, DOC or DOCX, up to 10 MB. You keep the copyright; publication is CC BY 4.0 by default.</p>
        }
      />
      <div className="grid gap-2 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
        <Card className="p-5 sm:p-10">
          {user ? (
            <SubmissionForm />
          ) : (
            <div className="grid gap-5">
              <h2 className="display text-[clamp(1.8rem,1.5rem+1.6vw,2.8rem)]">
                Sign in to <span className="serif normal-case text-[1.05em]">submit</span>
              </h2>
              <p className="max-w-md text-[15px] text-muted">
                A submission is tied to your author record so you can follow screening, review and decisions. Creating an account takes a minute.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink to="/login?next=/submit" variant="accent" size="lg" iconRight={<ArrowRight className="size-5" />}>
                  Sign in
                </ButtonLink>
                <ButtonLink to="/register?next=/submit" variant="outline" size="lg">
                  Create account
                </ButtonLink>
              </div>
              <p className="text-[13px] text-muted">Demo access is listed on the sign-in page.</p>
            </div>
          )}
        </Card>
        <div className="grid content-start gap-2">
          <Card className="p-6">
            <p className="caps text-muted">What happens next</p>
            <ol className="mt-4 grid gap-4">
              {PROCESS.map((p) => (
                <li key={p.step} className="flex gap-4">
                  <span className="caps shrink-0 pt-1 tabular-nums text-accent-deep">{p.step}</span>
                  <div>
                    <p className="text-[15px] font-medium">{p.title}</p>
                    <p className="mt-0.5 text-[13.5px] leading-snug text-muted">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
          <Card tone="accent" className="p-6">
            <p className="caps">Before you submit</p>
            <ul className="mt-3 grid gap-2 text-[14px]">
              <li>Every reference checked against its source.</li>
              <li>Author list agreed by all contributors.</li>
              <li>Ethics approval stated in the methods.</li>
              <li>No duplicate submission elsewhere.</li>
            </ul>
            <ArrowLink to="/services#reference-verification" size="sm" className="mt-4">
              Reference verification
            </ArrowLink>
          </Card>
          <Card className="p-6">
            <p className="caps text-muted">Fees</p>
            <p className="mt-2 text-[14.5px] text-ink-2">Editorial assessment is free. If accepted, the article processing charge is quoted before you commit, with waivers for authors in low-income countries.</p>
            <ArrowLink to="/services#pricing" size="sm" className="mt-3">
              See prices
            </ArrowLink>
          </Card>
        </div>
      </div>
    </div>
  )
}
