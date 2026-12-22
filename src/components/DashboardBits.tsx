import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { ButtonLink } from './Button'
import { Card } from './Card'
import { Logo } from './Bits'
import { Nav } from './Nav'

/** Simple horizontal tab list for the dashboards. */
export function Tabs<T extends string>({ items, value, onChange }: { items: { id: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="tablist" aria-label="Dashboard sections" className="flex flex-wrap gap-2">
      {items.map((t) => (
        <button
          key={t.id}
          role="tab"
          type="button"
          aria-selected={value === t.id}
          onClick={() => onChange(t.id)}
          className={cx(
            'round inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
            value === t.id ? 'border-ink bg-ink text-white' : 'border-line-strong bg-card text-ink hov:border-ink',
          )}
        >
          {t.label}
          {typeof t.count === 'number' && <span className={cx('tabular-nums text-[12px]', value === t.id ? 'text-accent' : 'text-muted')}>{t.count}</span>}
        </button>
      ))}
    </div>
  )
}

/** Header card for the dashboards: nav, a big title, who is signed in. */
export function DashHeader({ title, eyebrow, children }: { title: string[]; eyebrow: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-[var(--radius-card)] bg-card px-5 pt-3 pb-7 sm:px-8">
      <Nav />
      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="caps text-accent-deep">{eyebrow}</p>
          <h1 className="display mt-3 text-[clamp(2rem,1.4rem+2.6vw,3.8rem)]">
            {title.map((l, i) => (
              <span key={l} className="block">
                {i === title.length - 1 ? <span className="serif normal-case text-[1.08em]">{l}</span> : l}
              </span>
            ))}
          </h1>
        </div>
        {children}
      </div>
    </section>
  )
}

/** Shown when someone needs an account or a staff role to continue. */
export function Gate({ title, body, need, action }: { title: string; body: string; need: 'signin' | 'role'; action?: ReactNode }) {
  return (
    <div className="grid gap-2 p-2">
      <Card className="px-5 pt-3 pb-10 sm:px-8">
        <Nav />
        <div className="mx-auto mt-14 max-w-md text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent">
            <Logo wordmark={false} />
          </span>
          <h1 className="display mt-6 text-[clamp(2rem,1.6rem+2.2vw,3.2rem)]">{title}</h1>
          <p className="mt-3 text-[15px] text-muted">{body}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {need === 'signin' ? (
              <>
                <ButtonLink to="/login?next=/dashboard" variant="accent" size="lg">
                  Sign in
                </ButtonLink>
                <ButtonLink to="/register" variant="outline" size="lg">
                  Create account
                </ButtonLink>
              </>
            ) : (
              <ButtonLink to="/login" variant="accent" size="lg">
                Sign in with a staff account
              </ButtonLink>
            )}
            {action}
          </div>
          {need === 'signin' && <p className="mt-6 text-[13px] text-muted">Demo accounts and the shared demo password are listed on the sign-in page.</p>}
        </div>
      </Card>
    </div>
  )
}

/** Small metric tile used across the dashboards. */
export function Metric({ label, value, note, accent = false }: { label: string; value: string | number; note?: string; accent?: boolean }) {
  return (
    <Card tone={accent ? 'accent' : 'white'} className="p-5">
      <p className={cx('caps', accent ? 'text-ink/60' : 'text-muted')}>{label}</p>
      <p className="mt-2 text-[clamp(1.6rem,1.4rem+1vw,2.3rem)] leading-none tracking-[-0.04em] tabular-nums">{value}</p>
      {note && <p className={cx('mt-2 text-[13px]', accent ? 'text-ink/70' : 'text-muted')}>{note}</p>}
    </Card>
  )
}
