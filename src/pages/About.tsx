import { ArrowRight, Quote } from 'lucide-react'

import { ArrowLink, Badge, Photo, Reveal, Title } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Marquee } from '../components/Content'
import { PageHero } from '../components/Nav'
import { ABOUT, HOME, PARTNERS, SITE } from '../data'
import { useDocumentTitle } from '../lib/storage'

export function About() {
  useDocumentTitle('About')
  return (
    <div className="grid gap-2 p-2">
      <PageHero
        title={ABOUT.title}
        eyebrow={ABOUT.eyebrow}
        intro={ABOUT.intro}
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="accent">Integrity first</Badge>
            <Badge tone="outline">COPE guidance</Badge>
            <Badge tone="outline">CRediT authorship</Badge>
          </div>
        }
      />

      <section className="grid gap-2 lg:grid-cols-[1.35fr_0.65fr]">
        <Card as="section" aria-labelledby="mission-title" className="p-6 sm:p-10">
          <h2 id="mission-title" className="display text-[clamp(1.7rem,1.3rem+2vw,3rem)]">
            Our mission
          </h2>
          <div className="mt-6 grid max-w-2xl gap-5">
            {ABOUT.body.map((p) => (
              <p key={p.slice(0, 24)} className="text-[16px] leading-relaxed text-ink-2">
                {p}
              </p>
            ))}
          </div>
          <figure className="mt-8 border-t border-line pt-6">
            <Quote className="size-6 text-accent-deep" aria-hidden />
            <blockquote className="mt-3 max-w-xl text-[clamp(1.2rem,1rem+0.8vw,1.6rem)] leading-snug tracking-[-0.02em]">“Citation counts measure attention. Research integrity is what makes that attention worth having.”</blockquote>
            <figcaption className="mt-3 text-sm text-muted">Dr. Amara Okonkwo, Founder & Research Director</figcaption>
          </figure>
        </Card>
        <div className="grid gap-2">
          <Photo image="archive" ratio="4/5" className="rounded-[var(--radius-card)]" />
          <Card tone="night" className="p-6">
            <p className="caps text-night-muted">Office</p>
            <address className="mt-3 text-white not-italic">
              {SITE.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-3 text-sm text-night-muted">{SITE.hours}</p>
            <a href={`mailto:${SITE.email}`} className="mt-4 inline-flex min-h-10 items-center text-white hov:text-accent">
              {SITE.email}
            </a>
          </Card>
        </div>
      </section>

      <section id="values" aria-labelledby="values-title" className="grid scroll-mt-4 gap-2">
        <Card className="p-6 sm:p-8">
          <Title id="values-title" lines={['What we', 'will not bend']} align="left" size="md" />
        </Card>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.values.map((v, i) => (
            <li key={v.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <Card tone={i === 0 ? 'accent' : 'white'} className="flex h-full min-h-[260px] flex-col p-6">
                  <p className="caps text-ink/60">0{i + 1}</p>
                  <h3 className="mt-4 text-xl font-medium tracking-[-0.03em] uppercase">{v.title}</h3>
                  <p className="mt-auto pt-6 text-[14px] leading-snug text-ink/75">{v.body}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="timeline-title" className="grid gap-2 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="p-6 sm:p-8">
          <Title id="timeline-title" lines={['Ten years', 'of records']} align="left" size="md" />
          <p className="mt-4 max-w-xs text-[15px] text-muted">Founded in 2016 by three editors and a bibliometrician. Independent since.</p>
        </Card>
        <Card className="p-6 sm:p-8">
          <ol className="divide-y divide-line">
            {ABOUT.milestones.map((m) => (
              <li key={m.year} className="flex gap-5 py-4 first:pt-0 last:pb-0">
                <span className="w-16 shrink-0 text-[15px] font-medium tabular-nums">{m.year}</span>
                <p className="text-[15px] text-muted">{m.note}</p>
              </li>
            ))}
          </ol>
        </Card>
      </section>

      <section aria-labelledby="team-title" className="grid gap-2">
        <Card className="flex flex-wrap items-end justify-between gap-6 p-6 sm:p-8">
          <Title id="team-title" lines={['The people', 'who do it']} align="left" size="md" />
          <p className="max-w-sm text-[15px] text-muted">Named leads on every mandate. You meet the editor who will handle your work.</p>
        </Card>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT.team.map((t, i) => (
            <li key={t.name}>
              <Reveal delay={(i % 3) * 0.05}>
                <Card className="flex items-center gap-4 p-5">
                  <span className="round grid size-12 shrink-0 place-items-center rounded-full bg-soft text-sm font-medium">
                    {t.name
                      .replace('Dr. ', '')
                      .replace('Prof. ', '')
                      .split(' ')
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                  <div>
                    <p className="font-medium">{t.name}</p>
                    <p className="text-[13px] text-muted">{t.role}</p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Card as="section" className="px-6 py-8 sm:px-8">
        <p className="caps mb-4 text-muted">Records we work with</p>
        <Marquee items={PARTNERS} label="Indexes and partners" />
      </Card>

      <Card as="section" className="grid gap-6 p-6 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="display text-[clamp(1.8rem,1.5rem+2vw,3.2rem)] leading-[0.95]">
            Work with people who <span className="serif normal-case text-[1.05em]">say no</span> to bad practice.
          </p>
          <p className="mt-3 max-w-lg text-[15px] text-muted">{HOME.integrity}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/services" variant="solid" size="lg" iconRight={<ArrowRight className="size-5" />}>
            Our services
          </ButtonLink>
          <ArrowLink to="/contact" size="sm">
            Talk to us
          </ArrowLink>
        </div>
      </Card>
    </div>
  )
}
