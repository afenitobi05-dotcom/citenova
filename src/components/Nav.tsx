import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { MENU, NAV, SITE } from '../data'
import { cx } from '../lib/cx'
import { useSite } from '../lib/store'
import { Logo } from './Bits'
import { ButtonLink, IconButton } from './Button'
import { Drawer } from './Overlay'

/** Header row that sits inside the first card of every page. */
export function Nav({ tone = 'white' }: { tone?: 'white' | 'night' }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { user } = useSite()
  const light = tone === 'night'
  return (
    <header className="relative z-20 flex h-14 items-center justify-between gap-4">
      <Link to="/" aria-label={`${SITE.name} home`} className="round -m-1 rounded-full p-1">
        <Logo light={light} />
      </Link>
      <nav aria-label="Main" className="hidden xl:block">
        <ul className="flex items-center gap-[clamp(1.1rem,0.4rem+1.5vw,2.4rem)]">
          {NAV.map((item) => {
            const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={cx(
                    'caps relative inline-flex min-h-10 items-center text-[12.5px] transition-colors',
                    'after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:origin-left after:scale-x-0 after:bg-accent-deep after:transition-transform after:duration-[var(--duration-base)] hov:after:scale-x-100',
                    active && 'after:scale-x-100',
                    light ? 'text-white' : 'text-ink',
                  )}
                >
                  {item.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="flex items-center gap-2">
        <ButtonLink to={user ? '/dashboard' : '/register'} variant="solid" size="sm" className="hidden sm:inline-flex">
          {user ? 'Dashboard' : 'Get started'}
        </ButtonLink>
        <IconButton aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" tone={light ? 'light' : 'ink'} onClick={() => setOpen(true)}>
          <svg viewBox="0 0 20 20" className="size-[18px]" aria-hidden>
            <path d="M5 6.5h10M5 10h10M5 13.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </IconButton>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} label="Site menu">
        <nav aria-label="Menu" className="mt-6 flex-1">
          <ul className="flex flex-col">
            {MENU.map((item, i) => (
              <motion.li key={item.to} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="group display flex items-center justify-between gap-3 border-b border-white/12 py-3.5 text-[clamp(1.5rem,1.2rem+1.7vw,2.8rem)] leading-[1.02] transition-colors hov:text-accent"
                >
                  {item.label}
                  <ArrowUpRight className="size-7 opacity-0 transition-[opacity,transform] duration-[var(--duration-base)] group-hov:opacity-100" strokeWidth={1.4} aria-hidden />
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={user ? '/dashboard' : '/register'} variant="accent" onClick={() => setOpen(false)}>
            {user ? 'Open dashboard' : 'Get started'}
          </ButtonLink>
          <ButtonLink to={user ? '/submit' : '/login'} variant="light" onClick={() => setOpen(false)}>
            {user ? 'Submit research' : 'Sign in'}
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-6 text-sm text-night-muted sm:grid-cols-2">
          <div>
            <p className="caps mb-2 text-white">Contact</p>
            <a className="block min-h-10 py-2 text-white underline-offset-4 hov:underline" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <a className="block min-h-10 py-2 text-white underline-offset-4 hov:underline" href={`tel:${SITE.phone.replace(/\s/g, '')}`}>
              {SITE.phone}
            </a>
          </div>
          <div>
            <p className="caps mb-2 text-white">Follow</p>
            <ul className="grid grid-cols-2">
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a className="block min-h-10 py-2 text-white underline-offset-4 hov:underline" href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Drawer>
    </header>
  )
}

/** The first card of an inner page: header row, a big title and an optional intro. */
export function PageHero({
  title,
  eyebrow,
  intro,
  aside,
  children,
}: {
  title: string[]
  eyebrow?: string
  intro?: string
  aside?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section className="relative overflow-hidden rounded-[var(--radius-card)] bg-card px-5 pt-3 pb-8 sm:px-8 sm:pb-10">
      <Nav />
      <div className="relative mt-10 grid gap-8 md:mt-14 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end lg:gap-10">
        <div className="order-2 max-w-md">
          {eyebrow && <p className="caps mb-3 text-accent-deep">{eyebrow}</p>}
          {intro && <p className="text-[17px] leading-relaxed text-pretty text-ink-2">{intro}</p>}
          {aside}
        </div>
        <h1 className="display order-1 text-[clamp(2.8rem,0.9rem+6.8vw,8rem)] lg:text-right">
          {title.map((l, i) => (
            <span key={l} className="block">
              {i === title.length - 1 ? <span className="serif text-[1.06em] normal-case tracking-[-0.03em]">{l}</span> : l}
            </span>
          ))}
        </h1>
      </div>
      {children}
    </section>
  )
}
