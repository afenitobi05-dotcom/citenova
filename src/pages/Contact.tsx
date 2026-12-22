import { Clock, Mail, MapPin } from 'lucide-react'

import { ArrowLink, Badge } from '../components/Bits'
import { Card } from '../components/Card'
import { ContactForm } from '../components/ContactForm'
import { PageHero } from '../components/Nav'
import { CONTACT, SITE } from '../data'
import { useDocumentTitle } from '../lib/storage'

export function Contact() {
  useDocumentTitle('Contact')
  return (
    <div className="grid gap-2 p-2">
      <PageHero
        title={CONTACT.title}
        eyebrow="Contact"
        intro={CONTACT.intro}
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            {CONTACT.inquiryTypes.slice(0, 4).map((t) => (
              <Badge key={t} tone="outline">
                {t}
              </Badge>
            ))}
          </div>
        }
      />
      <div className="grid gap-2 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
        <Card className="p-5 sm:p-10">
          <ContactForm />
        </Card>
        <div className="grid gap-2">
          <Card tone="night" className="grid gap-6 p-6 sm:p-8">
            <div>
              <p className="caps flex items-center gap-2 text-night-muted">
                <Mail className="size-4" aria-hidden /> Email
              </p>
              <a href={`mailto:${SITE.email}`} className="mt-2 inline-flex min-h-10 items-center text-[clamp(1.1rem,1rem+0.5vw,1.4rem)] break-all text-white hov:text-accent">
                {SITE.email}
              </a>
              <a href={`mailto:${SITE.editorialEmail}`} className="flex min-h-10 items-center break-all text-white hov:text-accent">
                {SITE.editorialEmail}
              </a>
              <p className="text-sm text-night-muted">Editorial office, for manuscripts and reviews.</p>
            </div>
            <div>
              <p className="caps flex items-center gap-2 text-night-muted">
                <Clock className="size-4" aria-hidden /> Hours
              </p>
              <p className="mt-2 text-white">{SITE.hours}</p>
            </div>
            <div>
              <p className="caps flex items-center gap-2 text-night-muted">
                <MapPin className="size-4" aria-hidden /> Office
              </p>
              <address className="mt-2 text-white not-italic">
                {SITE.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <div className="flex flex-wrap gap-x-4 border-t border-white/12 pt-4">
              {SITE.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center text-white hov:text-accent">
                  {s.label}
                </a>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <p className="caps text-muted">Already a client?</p>
            <p className="mt-2 text-[15px] text-ink-2">Track manuscripts, citation requests and invoices in your dashboard.</p>
            <div className="mt-4 flex flex-col gap-2">
              <ArrowLink to="/dashboard" size="sm">
                Author dashboard
              </ArrowLink>
              <ArrowLink to="/submit" size="sm">
                Submit research
              </ArrowLink>
              <ArrowLink to="/cite" size="sm">
                Request citation analysis
              </ArrowLink>
            </div>
          </Card>
          <Card className="p-6">
            <p className="caps text-accent-deep">Integrity note</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
              We will decline any request to buy citations, fabricate references or add an author without contribution. That is a promise, not a policy exception.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
