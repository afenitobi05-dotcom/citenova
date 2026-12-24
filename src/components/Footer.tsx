import { ArrowRight } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { FOOTER, SITE } from '../data'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { validateSubscribe } from '../shared/validation'
import { Logo } from './Bits'
import { IconButton } from './Button'
import { Card } from './Card'

/** Email signup posting to /api/subscribe. */
export function NewsletterForm({ tone = 'night' }: { tone?: 'night' | 'white' }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const uid = useId()
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errors = validateSubscribe({ email })
    if (errors.email) return setError(errors.email)
    setError('')
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (!res.ok) {
      setState('idle')
      return setError(res.fieldErrors?.email ?? res.error)
    }
    setState('done')
  }
  const dark = tone === 'night'
  if (state === 'done')
    return (
      <p role="status" className={cx('flex h-14 items-center text-[15px]', dark ? 'text-accent' : 'text-accent-deep')}>
        Thank you. The next research notes will reach you next month.
      </p>
    )
  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor={uid} className="sr-only">
        Email address
      </label>
      <div
        className={cx(
          'round flex h-14 items-center gap-2 rounded-full border pr-1.5 pl-5 transition-colors has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-3',
          dark ? 'border-white/25 bg-white/6 has-[input:focus-visible]:outline-accent' : 'border-line-strong bg-card has-[input:focus-visible]:outline-ink',
          error && 'border-danger',
        )}
      >
        <input
          id={uid}
          type="email"
          autoComplete="email"
          placeholder="you@university.edu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${uid}-error` : undefined}
          className={cx('h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none focus-visible:outline-none', dark ? 'placeholder:text-night-muted' : 'placeholder:text-muted')}
        />
        <IconButton type="submit" aria-label="Subscribe" tone="accent" disabled={state === 'loading'} aria-busy={state === 'loading' || undefined}>
          <ArrowRight className={cx('size-5', state === 'loading' && 'animate-pulse')} />
        </IconButton>
      </div>
      {error && (
        <p id={`${uid}-error`} role="alert" className={cx('mt-2 pl-5 text-[13px]', dark ? 'text-[#ff9a9f]' : 'text-danger')}>
          {error}
        </p>
      )}
    </form>
  )
}

export function Footer() {
  return (
    <footer className="px-2 pb-2">
      <Card tone="night" className="px-5 pt-10 pb-6 sm:px-8 sm:pt-14">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.5fr_1fr]">
          <div className="max-w-md">
            <Logo light />
            <p className="display mt-6 text-[clamp(1.6rem,1.3rem+1vw,2.3rem)] leading-[0.95]">{FOOTER.newsletter.title}</p>
            <p className="mt-3 mb-6 text-night-muted">{FOOTER.newsletter.body}</p>
            <NewsletterForm />
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {FOOTER.columns.map((col) => (
              <div key={col.title}>
                <p className="caps mb-3 text-night-muted">{col.title}</p>
                <ul>
                  {col.links.map((m) => (
                    <li key={m.to + m.label}>
                      <Link to={m.to} className="inline-flex min-h-9 items-center text-white transition-colors hov:text-accent">
                        {m.label}
                      </Link>
                    </li>
                  ))}
                  {col.title === 'Legal' && (
                    <li>
                      <a href="#top" className="inline-flex min-h-9 items-center text-white transition-colors hov:text-accent">
                        Back to top
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </nav>
          <div className="grid gap-6">
            <address className="text-night-muted not-italic">
              <p className="caps mb-3">Office</p>
              {SITE.address.map((l) => (
                <span key={l} className="block text-white">
                  {l}
                </span>
              ))}
              <span className="mt-2 block text-sm">{SITE.hours}</span>
            </address>
            <div>
              <p className="caps mb-3 text-night-muted">Email</p>
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-10 items-center break-all text-white hov:text-accent">
                {SITE.email}
              </a>
              <ul className="flex flex-wrap gap-x-4">
                {SITE.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center text-white hov:text-accent">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p aria-hidden className="display mt-14 -mb-[0.1em] text-center text-[clamp(3.4rem,-0.5rem+16.5vw,17.5rem)] leading-[0.8] tracking-[-0.07em] text-white select-none">
          Cite<span className="text-accent">nova</span>
        </p>
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-5 text-sm text-night-muted sm:flex-row sm:items-center">
          <span>{FOOTER.legal}</span>
          <span className="max-w-md text-right text-xs leading-snug">{SITE.tagline} We do not sell citations. Every citation we support is real.</span>
        </div>
      </Card>
    </footer>
  )
}
