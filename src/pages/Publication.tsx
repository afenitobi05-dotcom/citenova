import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { ArrowLink, Badge, EmptyState } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Nav } from '../components/Nav'
import { PublicationCover } from '../components/PublicationCover'
import { longDate, useSite } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

function apaAuthors(authors: string[]) {
  return authors
    .map((a) => {
      const parts = a.replace(/\./g, '').trim().split(/\s+/)
      const family = parts.pop() ?? ''
      const initials = parts.map((p) => `${p[0] ?? ''}.`).join(' ')
      return `${family}, ${initials}`
    })
    .join(', ')
}

export function Publication() {
  const { slug } = useParams()
  const { publications } = useSite()
  const p = publications.find((x) => x.slug === slug)
  const [copied, setCopied] = useState('')
  useDocumentTitle(p?.title ?? 'Publication')

  if (!p)
    return (
      <div className="grid gap-2 p-2">
        <Card>
          <EmptyState
            title="Not found"
            body="That publication is not in the library."
            action={
              <ButtonLink to="/publications" variant="accent">
                Back to publications
              </ButtonLink>
            }
          />
        </Card>
      </div>
    )

  const year = p.published.slice(0, 4)
  const firstFamily = p.authors[0]?.split(' ').slice(-1)[0] ?? 'Author'
  const formats = [
    {
      label: 'APA 7',
      text: `${apaAuthors(p.authors)} (${year}). ${p.title}. ${p.journal}, ${p.volume}, ${p.pages}. https://doi.org/${p.doi}`,
    },
    {
      label: 'MLA 9',
      text: `${firstFamily}, ${p.authors[0]?.split(' ')[0] ?? ''}${p.authors.length > 1 ? ', et al' : ''}. “${p.title}.” ${p.journal}, vol. ${p.volume.split('(')[0]}, ${year}, pp. ${p.pages}. DOI:${p.doi}.`,
    },
    {
      label: 'Chicago',
      text: `${p.authors.join(', ')}. “${p.title}.” ${p.journal} ${p.volume} (${year}): ${p.pages}. https://doi.org/${p.doi}.`,
    },
  ]

  const copy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(label)
      window.setTimeout(() => setCopied(''), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  const related = publications.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3)
  const more = related.length ? related : publications.filter((x) => x.slug !== p.slug).slice(0, 3)

  return (
    <div className="grid gap-2 p-2">
      <section className="relative overflow-hidden rounded-[var(--radius-card)] bg-card px-5 pt-3 pb-8 sm:px-8 sm:pb-10">
        <Nav />
        <Link to="/publications" className="caps mt-8 inline-flex min-h-10 items-center gap-2 text-muted transition-colors hov:text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          All publications
        </Link>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{p.category}</Badge>
              <span className="caps text-muted">{longDate(p.published)}</span>
            </div>
            <h1 className="mt-5 text-[clamp(2rem,1.4rem+2.8vw,4.2rem)] leading-[1.02] font-medium tracking-[-0.045em]">{p.title}</h1>
            <p className="mt-5 text-[17px] text-ink-2">{p.authors.join(', ')}</p>
            <p className="mt-1 text-[15px] text-muted">
              {p.journal} · Volume {p.volume} · pp. {p.pages} · {p.license}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink to={`/cite?doi=${encodeURIComponent(p.doi)}&title=${encodeURIComponent(p.title)}`} variant="accent" size="lg" iconRight={<ArrowUpRight className="size-5" />}>
                Request citation analysis
              </ButtonLink>
              <ButtonLink to="/contact?type=Service%20inquiry" variant="outline" size="lg">
                Ask the editor
              </ButtonLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-[var(--radius-card-sm)] self-start">
            <PublicationCover cover={p.cover} />
            <div className="grid grid-cols-2 gap-4 border-t border-line bg-soft px-5 py-4">
              <div>
                <p className="caps text-muted">Citations</p>
                <p className="mt-1 text-2xl tracking-[-0.04em] tabular-nums">{p.citations > 0 ? p.citations : '—'}</p>
              </div>
              <div>
                <p className="caps text-muted">DOI</p>
                <a
                  href={`https://doi.org/${p.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-[13.5px] break-all tabular-nums hov:underline"
                >
                  {p.doi}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-2 lg:grid-cols-[1.35fr_0.65fr]">
        <Card as="article" className="grid gap-8 p-6 sm:p-10">
          <section aria-labelledby="abstract-title">
            <h2 id="abstract-title" className="caps text-muted">
              Abstract
            </h2>
            <p className="mt-4 max-w-2xl text-[clamp(1.05rem,1rem+0.4vw,1.3rem)] leading-relaxed text-ink-2">{p.abstract}</p>
          </section>
          <section aria-labelledby="cite-title">
            <h2 id="cite-title" className="caps text-muted">
              Citation information
            </h2>
            <ul className="mt-4 grid gap-3">
              {formats.map((f) => (
                <li key={f.label} className="rounded-[var(--radius-control)] border border-line bg-soft p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="caps text-accent-deep">{f.label}</p>
                      <p className="mt-2 text-[14.5px] leading-relaxed break-words">{f.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copy(f.label, f.text)}
                      aria-label={`Copy ${f.label} citation`}
                      className="round grid size-9 shrink-0 place-items-center rounded-full border border-line-strong bg-card transition-colors hov:border-ink hov:bg-accent"
                    >
                      {copied === f.label ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <p role="status" className="sr-only">
              {copied ? `${copied} citation copied` : ''}
            </p>
          </section>
          {p.references.length > 0 && (
            <section aria-labelledby="refs-title">
              <h2 id="refs-title" className="caps text-muted">
                Selected references
              </h2>
              <ol className="mt-4 grid gap-3">
                {p.references.map((r, i) => (
                  <li key={r.title} className="flex gap-4 text-[14.5px] leading-relaxed">
                    <span className="w-6 shrink-0 tabular-nums text-muted">{i + 1}.</span>
                    <span>
                      {r.authors} ({r.year}). {r.title}. <em>{r.source}</em>.{r.doi && <span className="block text-[13px] text-muted tabular-nums">https://doi.org/{r.doi}</span>}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </Card>
        <div className="grid content-start gap-2">
          <Card className="p-6 sm:p-8">
            <h2 className="caps text-muted">Keywords</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.keywords.map((k) => (
                <li key={k}>
                  <Badge tone="neutral">{k}</Badge>
                </li>
              ))}
            </ul>
            <h2 className="caps mt-8 text-muted">Publication details</h2>
            <dl className="mt-3 grid gap-3 text-[14.5px]">
              {[
                ['Journal', p.journal],
                ['Volume', p.volume],
                ['Pages', p.pages],
                ['Published', longDate(p.published)],
                ['Licence', p.license],
                ['DOI', p.doi],
                ['Publisher record', `doi.org/${p.doi}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line pb-2">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card tone="night" className="p-6 sm:p-8">
            <p className="caps text-night-muted">Honest note</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/90">
              A citation count is a lagging indicator. We report it alongside context, coverage and reference quality — never as a promise.
            </p>
            <ArrowLink to="/services#citation-analysis" tone="light" size="sm" className="mt-4">
              How citation analysis works
            </ArrowLink>
          </Card>
        </div>
      </div>

      <section aria-labelledby="more-title" className="grid gap-2">
        <Card className="p-6 sm:p-8">
          <h2 id="more-title" className="display text-[clamp(1.7rem,1.3rem+1.8vw,2.8rem)]">
            More <span className="serif normal-case text-[1.06em]">to read</span>
          </h2>
        </Card>
        <ul className="grid gap-2 md:grid-cols-3">
          {more.map((m) => (
            <li key={m.slug}>
              <Link to={`/publications/${m.slug}`} className="group flex h-full flex-col rounded-[var(--radius-card)] bg-card p-5 transition-colors hov:bg-accent">
                <div className="overflow-hidden rounded-[18px]">
                  <PublicationCover cover={m.cover} />
                </div>
                <p className="caps mt-4 text-muted group-hov:text-ink/70">{m.category}</p>
                <h3 className="mt-2 text-lg leading-snug font-medium tracking-[-0.03em]">{m.title}</h3>
                <p className="mt-3 flex items-center gap-1 text-[13px] font-medium">
                  View research
                  <ArrowUpRight className="size-4 transition-transform duration-[var(--duration-base)] group-hov:translate-x-0.5 group-hov:-translate-y-0.5" aria-hidden />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Card className="flex flex-wrap items-center justify-between gap-4 p-6 sm:px-8">
        <p className="text-[15px] text-muted">Want citation context, coverage and tracking for this paper?</p>
        <ArrowLink to={`/cite?doi=${encodeURIComponent(p.doi)}&title=${encodeURIComponent(p.title)}`}>Start a citation request</ArrowLink>
      </Card>
    </div>
  )
}
