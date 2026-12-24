import { Card } from '../components/Card'
import { AuthForm } from '../components/AuthForm'
import { Logo } from '../components/Bits'
import { Link } from 'react-router'
import { useDocumentTitle } from '../lib/storage'
import { SITE } from '../data'

/** Sign-in and registration share one split layout: white form, lime panel. */
export function Auth({ mode }: { mode: 'login' | 'register' }) {
  useDocumentTitle(mode === 'login' ? 'Sign in' : 'Create account')
  return (
    <div className="grid gap-2 p-2">
      <div className="grid gap-2 lg:grid-cols-[1fr_0.85fr]">
        <Card className="p-5 sm:p-10">
          <div className="mb-8">
            <Link to="/" aria-label={`${SITE.name} home`} className="inline-flex">
              <Logo />
            </Link>
          </div>
          <div className="max-w-md">
            <AuthForm mode={mode} />
          </div>
        </Card>
        <Card tone="accent" className="hidden flex-col justify-between p-8 lg:flex">
          <div>
            <p className="caps">One record, every stage</p>
            <p className="display mt-6 text-[clamp(2rem,1.5rem+2.4vw,3.4rem)]">
              Research
              <br />
              in <span className="serif text-[1.06em] normal-case">order.</span>
            </p>
          </div>
          <ul className="grid gap-4 text-[15px]">
            {[
              'Submit manuscripts and follow every decision.',
              'Request citation analysis and reference audits.',
              'Download verified manuscripts and audit logs.',
              'Track invoices, collaboration calls and reports.',
            ].map((t) => (
              <li key={t} className="flex gap-3 border-t border-ink/15 pt-4">
                <span className="tabular-nums text-ink/50" aria-hidden>
                  →
                </span>
                {t}
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-ink/70">
            {SITE.tagline} We do not sell citations. Every citation we support is real.
          </p>
        </Card>
      </div>
    </div>
  )
}
