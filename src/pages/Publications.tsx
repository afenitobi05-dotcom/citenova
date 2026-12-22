import { ArrowUpRight, Search, X } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router'

import { ArrowLink, Badge, Chip, EmptyState, Reveal } from '../components/Bits'
import { Card } from '../components/Card'
import { PageHero } from '../components/Nav'
import { PublicationCover } from '../components/PublicationCover'
import { PUBLICATION_CATEGORIES } from '../data'
import { shortDate, useSite } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

export function Publications() {
  useDocumentTitle('Publications')
  const { publications } = useSite()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'All'
  const query = params.get('q') ?? ''

  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (!v || v === 'All') next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return publications.filter((p) => {
      const inCategory = category === 'All' || p.category === category
      const inQuery = !q || [p.title, p.abstract, p.authors.join(' '), p.doi, p.keywords.join(' ')].join(' ').toLowerCase().includes(q)
      return inCategory && inQuery
    })
  }, [publications, category, query])

  return (
    <div className="grid gap-2 p-2">
      <PageHero
        title={['The', 'publication library']}
        eyebrow="Publications and our work"
        intro="Original research from the CITENOVA journal programme and work published through our editorial services. Every record lists its authors, category, abstract, date, DOI and citation information."
        aside={
          <p className="mt-6 text-sm text-muted">
            {publications.length} records · {PUBLICATION_CATEGORIES.length} categories · updated as papers are published
          </p>
        }
      />

      <Card className="flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="round flex h-12 items-center gap-3 rounded-full border border-line-strong bg-card px-5 focus-within:border-ink lg:w-[24rem]">
          <Search className="size-4 shrink-0 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search by title, author, DOI or keyword"
            aria-label="Search publications"
            className="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted/80"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => update({ q: '' })} className="round grid size-7 place-items-center rounded-full hov:bg-soft">
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Chip selected={category === 'All'} onClick={() => update({ category: 'All' })}>
            All
          </Chip>
          {PUBLICATION_CATEGORIES.map((c) => (
            <Chip key={c} selected={category === c} onClick={() => update({ category: c })}>
              {c}
            </Chip>
          ))}
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState
            title="Nothing here yet"
            body="No publication matches that search. Try a different keyword or clear the filters."
            action={
              <button
                type="button"
                onClick={() => setParams(new URLSearchParams(), { replace: true })}
                className="round inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-white hov:bg-accent hov:text-ink"
              >
                Clear filters
              </button>
            }
          />
        </Card>
      ) : (
        <ul className="grid gap-2 md:grid-cols-2">
          {filtered.map((p, i) => (
            <li key={p.slug} className="h-full">
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <Card as="article" className="group flex h-full flex-col p-5 sm:p-6">
                  <Link to={`/publications/${p.slug}`} className="block overflow-hidden rounded-[var(--radius-card-sm)]" aria-label={p.title}>
                    <PublicationCover cover={p.cover} className="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hov:scale-[1.03]" />
                  </Link>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Badge tone="accent">{p.category}</Badge>
                    <span className="caps text-muted">{shortDate(p.published)}</span>
                    {p.citations > 0 && <span className="caps text-muted">· {p.citations} citations</span>}
                  </div>
                  <h2 className="mt-3 text-[clamp(1.3rem,1.1rem+0.8vw,1.8rem)] leading-[1.08] font-medium tracking-[-0.035em]">
                    <Link to={`/publications/${p.slug}`} className="hov:underline hov:decoration-accent-deep hov:decoration-2 hov:underline-offset-4">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-[14px] text-muted">{p.authors.join(', ')}</p>
                  <p className="mt-3 line-clamp-3 text-[14.5px] leading-relaxed text-ink-2">{p.abstract}</p>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-line pt-4">
                    <div className="text-[13px] text-muted">
                      <p className="tabular-nums">DOI {p.doi}</p>
                      <p className="mt-0.5">
                        {p.journal} {p.volume}
                      </p>
                    </div>
                    <Link
                      to={`/publications/${p.slug}`}
                      className="round inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium text-white transition-colors hov:bg-accent hov:text-ink"
                    >
                      View research
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      <Card className="grid gap-5 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="display text-[clamp(1.6rem,1.3rem+1.6vw,2.6rem)] leading-[0.95]">
            Published with us? <span className="serif normal-case text-[1.06em]">Add it to the record.</span>
          </p>
          <p className="mt-2 max-w-xl text-[15px] text-muted">Submissions accepted by our editors are published with a DOI and added to this library.</p>
        </div>
        <ArrowLink to="/submit">Submit research</ArrowLink>
      </Card>
    </div>
  )
}
