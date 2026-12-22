import { ArrowLeft, ArrowRight, Minus, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'

import { cx } from '../lib/cx'
import { Badge } from './Bits'
import { IconButton } from './Button'

/** Words scrolling sideways. Pauses on hover; static with reduced motion. */
export function Marquee({ items, className, label = 'Highlights' }: { items: string[]; className?: string; label?: string }) {
  return (
    <div className={cx('marquee-mask group overflow-hidden', className)}>
      <ul className="flex w-max animate-marquee gap-10 py-2 group-hover:[animation-play-state:paused] motion-reduce:animate-none" aria-label={label}>
        {[...items, ...items].map((c, i) => (
          <li
            key={`${c}-${i}`}
            aria-hidden={i >= items.length || undefined}
            className="flex items-center gap-10 text-[clamp(1.5rem,1.2rem+1.1vw,2.4rem)] font-medium tracking-[-0.045em] whitespace-nowrap uppercase"
          >
            {c}
            <span className="round size-3.5 shrink-0 rounded-full bg-accent" aria-hidden />
          </li>
        ))}
      </ul>
    </div>
  )
}

type Quote = { quote: string; name: string; role: string; org: string; verified: string }

/** One verified quote at a time with previous/next buttons and a position readout. */
export function TestimonialSlider({ items }: { items: Quote[]; tone?: 'night' | 'white' }) {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (d: number) => {
    setDir(d)
    setI((n) => (n + d + items.length) % items.length)
  }
  const q = items[i]
  return (
    <div className="flex h-full flex-col" aria-roledescription="carousel" aria-label="Testimonials">
      <div className="relative min-h-[17rem] flex-1 sm:min-h-[15rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.figure
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: 30 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 * dir }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            <blockquote className="text-[clamp(1.35rem,1rem+1.2vw,2.3rem)] leading-[1.1] font-normal tracking-[-0.035em] text-balance">“{q.quote}”</blockquote>
            <figcaption className="mt-6">
              <span className="block font-medium">{q.name}</span>
              <span className="block text-sm text-white/75">
                {q.role}, {q.org}
              </span>
              <Badge tone="accent" className="mt-3">
                {q.verified}
              </Badge>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center justify-between">
        <p className="caps tabular-nums" aria-hidden>
          {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <div className="flex gap-2">
          <IconButton aria-label="Previous testimonial" tone="light" onClick={() => go(-1)}>
            <ArrowLeft className="size-5" />
          </IconButton>
          <IconButton aria-label="Next testimonial" tone="accent" onClick={() => go(1)}>
            <ArrowRight className="size-5" />
          </IconButton>
        </div>
      </div>
    </div>
  )
}

/** Question list where one answer opens at a time. */
export function Accordion({ items, defaultOpen = 0, forceOpen }: { items: { q: string; a: string }[]; defaultOpen?: number | null; forceOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const id = useId()
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = forceOpen === i || open === i
        return (
          <li key={item.q}>
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[clamp(1.05rem,0.98rem+0.4vw,1.35rem)] font-medium tracking-[-0.03em] transition-colors hov:text-accent-deep"
              >
                {item.q}
                <span className={cx('round grid size-10 shrink-0 place-items-center rounded-full border transition-colors', isOpen ? 'border-ink bg-accent text-ink' : 'border-line-strong group-hov:border-ink')}>
                  {isOpen ? <Minus className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-p${i}`}
                  role="region"
                  aria-labelledby={`${id}-b${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 text-muted">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

/** Numbered steps for multi-step forms. */
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="grid grid-cols-3 gap-2" aria-label="Progress">
      {steps.map((s, i) => (
        <li key={s} aria-current={i === current ? 'step' : undefined} className="flex flex-col gap-2">
          <span className={cx('round h-1.5 rounded-full transition-colors duration-[var(--duration-base)]', i <= current ? 'bg-accent-deep' : 'bg-line')} />
          <span className={cx('text-[13px]', i === current ? 'font-medium text-ink' : 'text-muted')}>
            <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span> <span className="hidden sm:inline">{s}</span>
            {i === current && <span className="sr-only">, current step</span>}
            {i < current && <span className="sr-only">, done</span>}
          </span>
        </li>
      ))}
    </ol>
  )
}
