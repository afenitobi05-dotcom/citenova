import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Service } from '../data'
import { cx } from '../lib/cx'

/**
 * A numbered service row. On the home page it inverts to lime on hover; on the
 * services page it carries the full description, deliverables and both actions.
 */
export function ServiceRow({ service, detailed = false, className }: { service: Service; detailed?: boolean; className?: string }) {
  return (
    <article
      id={detailed ? service.slug : undefined}
      className={cx(
        'group relative grid scroll-mt-4 gap-5 overflow-hidden rounded-[var(--radius-card)] p-6 transition-colors duration-[var(--duration-base)] ease-[var(--ease-out-soft)] sm:p-8',
        'bg-card text-ink hov:bg-accent focus-within:bg-accent',
        detailed ? 'lg:grid-cols-[7rem_1fr_1fr] lg:gap-8' : 'sm:grid-cols-[6rem_1fr_auto] sm:items-center',
        className,
      )}
    >
      <p className="text-[clamp(2.4rem,1.8rem+2vw,4rem)] leading-none font-normal tracking-[-0.06em] tabular-nums">{service.number}</p>
      <div className={cx(detailed && 'max-w-xl')}>
        <h3 className="text-[clamp(1.5rem,1.2rem+1vw,2.2rem)] leading-[1.02] font-medium tracking-[-0.04em] uppercase">{service.title}</h3>
        <p className="mt-2 max-w-md text-[15px] leading-snug text-ink/75">{detailed ? service.intro : service.short}</p>
      </div>
      {detailed ? (
        <div className="grid gap-5">
          <ul className="grid gap-2 text-[15px]">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2.5">
                <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-ink" aria-hidden />
                {d}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/15 pt-4">
            <span className="text-sm">
              <strong className="font-medium">{service.price}</strong> · {service.turnaround}
            </span>
            <Link
              to={`/contact?type=Service%20inquiry&service=${encodeURIComponent(service.title)}`}
              className="ml-auto inline-flex min-h-10 items-center gap-1 rounded-full bg-ink px-5 text-sm font-medium text-white transition-colors hov:bg-ink-2"
            >
              Enquire
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <p className="caps max-w-[13rem] text-right text-[11.5px] text-ink/70">{service.price}</p>
          <ArrowUpRight className="size-7 shrink-0 transition-transform duration-[var(--duration-base)] group-hov:translate-x-0.5 group-hov:-translate-y-0.5" strokeWidth={1.4} aria-hidden />
        </div>
      )}
    </article>
  )
}
