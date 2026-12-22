import { ArrowRight, Check } from 'lucide-react'

import { ArrowLink, Badge, Reveal, Title } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Accordion } from '../components/Content'
import { PageHero } from '../components/Nav'
import { ServiceRow } from '../components/ServiceRow'
import { FAQ, PACKAGES, PROCESS, SERVICES } from '../data'
import { cx } from '../lib/cx'
import { money } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

export function Services() {
  useDocumentTitle('Services')
  return (
    <div className="grid gap-2 p-2">
      <PageHero
        title={['What we', 'make possible']}
        eyebrow="Six services, one standard"
        intro="Citation analysis, reference verification, editorial support and collaboration — delivered with named specialists, written deliverables and no shortcuts."
        aside={
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="round inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-[13px] font-medium transition-colors hov:border-ink hov:bg-accent">
                  {s.number} {s.title}
                </a>
              </li>
            ))}
          </ul>
        }
      />

      <div className="grid gap-2">
        {SERVICES.map((s) => (
          <ServiceRow key={s.slug} service={s} detailed />
        ))}
      </div>

      <section id="pricing" aria-labelledby="pricing-title" className="grid scroll-mt-4 gap-2">
        <Card className="flex flex-wrap items-end justify-between gap-6 p-6 sm:p-8">
          <Title id="pricing-title" lines={['Fixed prices,', 'paid your way']} align="left" size="md" />
          <p className="max-w-sm text-[15px] text-muted">Start with a package or ask for a scope. Pay by card or by bank transfer against a proforma invoice.</p>
        </Card>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((p) => (
            <li key={p.id} className="h-full">
              <Card tone={p.featured ? 'night' : 'white'} className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <p className="caps text-muted">{p.service}</p>
                  {p.featured && <Badge tone="accent">Popular</Badge>}
                </div>
                <h3 className="mt-3 text-xl font-medium tracking-[-0.03em] uppercase">{p.name}</h3>
                <p className="mt-4 text-[clamp(1.8rem,1.5rem+1vw,2.4rem)] leading-none tracking-[-0.04em]">{money(p.price)}</p>
                <p className={cx('mt-1 text-[13px]', p.featured ? 'text-night-muted' : 'text-muted')}>{p.unit}</p>
                <p className={cx('mt-4 text-[14px] leading-snug', p.featured ? 'text-white/85' : 'text-ink-2')}>{p.summary}</p>
                <ul className="mt-5 mb-6 grid gap-2 text-[13.5px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className={cx('mt-0.5 size-3.5 shrink-0', p.featured ? 'text-accent' : 'text-accent-deep')} aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink to={`/checkout?package=${p.id}`} variant={p.featured ? 'accent' : 'outline'} className="mt-auto" size="sm" iconRight={<ArrowRight className="size-4" />}>
                  Start this package
                </ButtonLink>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="process-title" className="grid gap-2">
        <Card className="p-6 sm:p-8">
          <Title id="process-title" lines={['How a mandate', 'runs']} />
        </Card>
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map((p, i) => (
            <li key={p.step}>
              <Reveal delay={i * 0.05} className="h-full">
                <Card className="flex h-full min-h-[240px] flex-col p-6">
                  <p className="text-[3rem] leading-none font-normal tracking-[-0.06em] tabular-nums text-accent-deep">{p.step}</p>
                  <h3 className="mt-auto pt-8 text-lg font-medium tracking-[-0.03em] uppercase">{p.title}</h3>
                  <p className="mt-2 text-[14px] leading-snug text-muted">{p.body}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <Card as="section" aria-labelledby="faq-title" className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-col justify-between gap-8">
          <Title id="faq-title" lines={['Questions', 'researchers ask']} align="left" />
          <ArrowLink to="/contact" size="sm">
            Ask us something else
          </ArrowLink>
        </div>
        <Accordion items={FAQ} />
      </Card>
    </div>
  )
}
