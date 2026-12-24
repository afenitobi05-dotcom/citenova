import { Card } from '../components/Card'
import { PageHero } from '../components/Nav'
import { SITE } from '../data'
import { useDocumentTitle } from '../lib/storage'

type Section = { id?: string; title: string; paras: string[]; list?: string[] }

const PRIVACY: Section[] = [
  {
    title: 'What we collect',
    paras: [
      'We collect the details you give us: your name, email, institution, ORCID iD, manuscript metadata and the documents you upload. We also keep a record of the services you order and the invoices we issue.',
      'When you browse the site we record basic technical data — page, time, browser type — to keep the service secure. We do not run advertising trackers.',
    ],
  },
  {
    title: 'Why we hold it',
    paras: ['We process your data to deliver editorial and citation services, to answer enquiries, to meet accounting obligations and to keep an auditable record of editorial decisions.'],
    list: ['Deliver the service you asked for', 'Send service email, not marketing, unless you opt in', 'Keep the editorial record required by publication ethics', 'Meet tax and company law'],
  },
  {
    title: 'Who sees it',
    paras: [
      'Named editors, analysts and administrators at CITENOVA see what their role requires. Reviewers see the manuscript, never your contact details. Payment providers process card data; we never store it.',
      'We do not sell personal data. We share it with a regulator or a funder only when the law requires it.',
    ],
  },
  {
    title: 'How long we keep it',
    paras: ['Submission and editorial records are kept for ten years after publication, as publication ethics requires. Enquiries are deleted after 24 months. You can ask us to delete account data that is not part of a publication record.'],
  },
  {
    title: 'Your rights',
    paras: ['You can ask for a copy of your data, correct it, or ask us to delete it. Write to ' + SITE.email + ' and we reply within 30 days. If you are in the UK or EU you can also complain to your data protection authority.'],
  },
]

const TERMS: Section[] = [
  {
    title: 'The service',
    paras: [
      'CITENOVA provides citation analysis, citation tracking, reference verification, research development, publishing support and research collaboration. Each order is confirmed in writing with a scope, a price and a delivery date.',
      'Editorial and citation work is advice and support. Decisions about publication rest with journals and their peer reviewers, not with CITENOVA.',
    ],
  },
  {
    id: 'ethics',
    title: 'Publication and citation ethics',
    paras: [
      'We do not sell citations. We help research earn real citations: original references, checked against the publisher record. We never insert a fabricated reference, and we never remove a legitimate reference for a fee.',
      'Authorship on collaborative projects follows recorded contribution against CRediT roles. It is agreed in writing before work starts. A fee covers coordination, editorial work and publication costs; it never buys a place in an author list.',
    ],
    list: [
      'Every reference is checked against its source, never invented.',
      'Retracted and withdrawn sources are flagged, not hidden.',
      'Gift, ghost and guest authorship are refused.',
      'Research involving human participants needs a stated ethics approval.',
      'We follow COPE guidance on misconduct allegations.',
    ],
  },
  {
    title: 'Payments and refunds',
    paras: [
      'Card payments are handled by our payment provider. Bank transfers are made against a proforma invoice with 14-day terms. Prices are in pounds sterling and exclude VAT where reverse charge applies.',
      'If we cannot deliver the agreed scope, we refund the undelivered part in full. If work has started and you cancel, we invoice the work completed to that date.',
    ],
  },
  {
    title: 'Your material',
    paras: ['You keep the copyright in your manuscript and data. You grant us permission to read, store and process the files you send, and to publish a record if a manuscript is accepted. Upload only material you have the right to share.'],
  },
  {
    title: 'Liability',
    paras: ['We take care with every record, but we cannot promise a citation count, an acceptance decision or an indexing outcome. Our liability is limited to the fee paid for the service concerned.'],
  },
  {
    title: 'Law',
    paras: ['These terms are governed by the law of England and Wales. The registered office is 48 Research Square, London EC1A 4HD.'],
  },
]

function LegalBody({ sections }: { sections: Section[] }) {
  return (
    <Card className="grid gap-8 p-6 sm:p-10">
      {sections.map((s) => (
        <section key={s.title} id={s.id} className="scroll-mt-4">
          <h2 className="text-[clamp(1.2rem,1.1rem+0.6vw,1.6rem)] font-medium tracking-[-0.03em]">{s.title}</h2>
          <div className="mt-3 grid max-w-2xl gap-3">
            {s.paras.map((p) => (
              <p key={p.slice(0, 24)} className="text-[15px] leading-relaxed text-ink-2">
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-1 grid gap-2">
                {s.list.map((l) => (
                  <li key={l} className="flex gap-2.5 text-[15px] text-ink-2">
                    <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-accent-deep" aria-hidden />
                    {l}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
      <p className="border-t border-line pt-5 text-[13px] text-muted">Last updated 1 December 2026. Questions: {SITE.email}</p>
    </Card>
  )
}

export function Privacy() {
  useDocumentTitle('Privacy policy')
  return (
    <div className="grid gap-2 p-2">
      <PageHero title={['Privacy', 'policy']} eyebrow="Legal" intro="What we collect, why we hold it, and how to get it back or removed." />
      <LegalBody sections={PRIVACY} />
    </div>
  )
}

export function Terms() {
  useDocumentTitle('Terms and conditions')
  return (
    <div className="grid gap-2 p-2">
      <PageHero title={['Terms and', 'conditions']} eyebrow="Legal" intro="The agreement between you and CITENOVA, including the publication ethics we do not negotiate." />
      <LegalBody sections={TERMS} />
    </div>
  )
}
