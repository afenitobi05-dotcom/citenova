import { ArrowRight, Check } from 'lucide-react'

import { ArrowLink, Badge, Reveal, Title } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { CollaborationForm } from '../components/CollaborationForm'
import { PageHero } from '../components/Nav'
import { COLLABORATION, PROCESS } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/storage'

export function Collaboration() {
  useDocumentTitle('Research collaboration')
  return (
    <div className="grid gap-2 p-2">
      <PageHero
        title={COLLABORATION.title}
        eyebrow={COLLABORATION.eyebrow}
        intro={COLLABORATION.intro}
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="accent">CRediT roles</Badge>
            <Badge tone="outline">Written agreements</Badge>
            <Badge tone="outline">Ethics review</Badge>
          </div>
        }
      />

      <section aria-labelledby="policy-title" className="grid gap-2 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6 sm:p-10">
          <Title id="policy-title" lines={['Authorship', 'follows work']} align="left" size="md" />
          <div className="mt-6 grid max-w-2xl gap-5">
            {COLLABORATION.body.map((p) => (
              <p key={p.slice(0, 24)} className="text-[16px] leading-relaxed text-ink-2">
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 border-t border-line pt-6">
            {COLLABORATION.principles.map((p, i) => (
              <li key={p.title} className="flex gap-4">
                <span className="caps w-8 shrink-0 pt-1 tabular-nums text-muted">0{i + 1}</span>
                <div>
                  <p className="font-medium">{p.title}</p>
                  <p className="mt-0.5 text-[14.5px] leading-snug text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <div className="grid content-start gap-2">
          <Card tone="accent" className="p-6 sm:p-8">
            <p className="caps">Contributor roles</p>
            <p className="mt-2 text-[15px]">We record contribution with the eight CRediT roles:</p>
            <ul className="mt-4 grid gap-2">
              {COLLABORATION.roles.map((r) => (
                <li key={r} className="flex items-start gap-2 text-[14.5px]">
                  <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <p className="caps text-muted">What we will not do</p>
            <ul className="mt-3 grid gap-2 text-[14.5px] text-ink-2">
              <li>Add an author who did not contribute.</li>
              <li>Remove an author who did.</li>
              <li>Guarantee acceptance or citations.</li>
              <li>Publish without an ethics review.</li>
            </ul>
          </Card>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="grid scroll-mt-4 gap-2">
        <Card className="flex flex-wrap items-end justify-between gap-6 p-6 sm:p-8">
          <Title id="projects-title" lines={['Open', 'projects']} align="left" size="md" />
          <p className="max-w-sm text-[15px] text-muted">Current calls. Each has named leads, a protocol and a defined contribution need.</p>
        </Card>
        <ul className="grid gap-2 lg:grid-cols-3">
          {COLLABORATION.open.map((o, i) => (
            <li key={o.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <Card className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="caps text-muted">{o.field}</span>
                    <Badge tone={o.status === 'Open' ? 'success' : 'outline'}>{o.status}</Badge>
                  </div>
                  <h3 className="mt-4 text-xl leading-snug font-medium tracking-[-0.03em]">{o.title}</h3>
                  <p className="mt-3 text-[14px] text-muted">
                    {o.partners} · {o.slots} place{o.slots === 1 ? '' : 's'} open
                  </p>
                  <a href="#apply" className={cx('mt-auto inline-flex min-h-10 items-center gap-1.5 pt-5 text-sm font-medium uppercase', 'hov:text-accent-deep')}>
                    Contribution details
                    <ArrowRight className="size-4" aria-hidden />
                  </a>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="apply" aria-labelledby="apply-title" className="grid scroll-mt-4 gap-2 lg:grid-cols-[0.8fr_1.2fr]">
        <Card tone="night" className="flex flex-col justify-between gap-8 p-6 sm:p-10">
          <div>
            <p className="caps text-night-muted">Apply</p>
            <h2 id="apply-title" className="display mt-4 text-[clamp(1.9rem,1.4rem+2.4vw,3.4rem)]">
              Add your <span className="serif normal-case text-[1.06em] text-accent">expertise</span> to a real project.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-night-muted">
              Applications are reviewed every second Tuesday. If there is a fit, you get a call and a draft contribution agreement — never an invoice for authorship.
            </p>
          </div>
          <ol className="grid gap-3 border-t border-white/12 pt-6 text-sm">
            {PROCESS.slice(0, 4).map((p) => (
              <li key={p.step} className="flex gap-3">
                <span className="text-accent tabular-nums">{p.step}</span>
                <span className="text-white">{p.title}</span>
              </li>
            ))}
          </ol>
        </Card>
        <Card className="p-5 sm:p-8">
          <CollaborationForm />
        </Card>
      </section>

      <Card className="flex flex-wrap items-center justify-between gap-4 p-6 sm:px-8">
        <p className="max-w-xl text-[15px] text-muted">Already working with us? Track your application and projects in your dashboard.</p>
        <div className="flex flex-wrap gap-4">
          <ArrowLink to="/dashboard" size="sm">
            Author dashboard
          </ArrowLink>
          <ButtonLink to="/submit" variant="accent" size="sm">
            Submit research
          </ButtonLink>
        </div>
      </Card>
    </div>
  )
}
