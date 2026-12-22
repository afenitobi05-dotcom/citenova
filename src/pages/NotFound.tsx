import { Card } from '../components/Card'
import { Nav } from '../components/Nav'
import { ButtonLink } from '../components/Button'
import { ArrowLink } from '../components/Bits'
import { useDocumentTitle } from '../lib/storage'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <div className="grid gap-2 p-2">
      <section className="relative overflow-hidden rounded-[var(--radius-card)] bg-card px-5 pt-3 pb-10 sm:px-8 sm:pb-16">
        <Nav />
        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="caps text-accent-deep">Error 404</p>
            <h1 className="display mt-4 text-[clamp(2.6rem,1.4rem+6vw,7rem)]">
              Reference
              <br />
              <span className="serif normal-case text-[1.06em]">not found.</span>
            </h1>
            <p className="mt-5 max-w-md text-[16px] text-muted">This page does not resolve. Unlike a reference, it cannot be recovered — but the rest of the site can.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink to="/" variant="accent" size="lg">
                Back to home
              </ButtonLink>
              <ArrowLink to="/publications" size="sm">
                Publication library
              </ArrowLink>
            </div>
          </div>
          <p aria-hidden className="display hidden text-[16rem] leading-none text-line-strong lg:block">
            404
          </p>
        </div>
      </section>
      <Card className="p-6 text-[14px] text-muted sm:px-8">If you followed a DOI or a link from a paper, tell us at editorial@citenova.org and we will fix the record.</Card>
    </div>
  )
}
