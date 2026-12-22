import { ArrowUpRight, Download, LogOut } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { ArrowLink, Badge, EmptyState } from '../components/Bits'
import { Button, ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { DashHeader, Gate, Metric, Tabs } from '../components/DashboardBits'
import { Field, Input } from '../components/Field'
import { useToast } from '../components/Overlay'
import { SUBMISSION_STATUS } from '../data'
import { downloadManuscript } from '../lib/files'
import { money, shortDate, useSite } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

type Tab = 'overview' | 'manuscripts' | 'citations' | 'orders' | 'profile'

export function Dashboard() {
  useDocumentTitle('Author dashboard')
  const { user, db, actions } = useSite()
  const toast = useToast()
  const [tab, setTab] = useState<Tab>('overview')
  const [profile, setProfile] = useState({ name: user?.name ?? '', affiliation: user?.affiliation ?? '', orcid: user?.orcid ?? '' })

  if (!user)
    return <Gate title="Your research, in one place." body="Sign in to submit manuscripts, follow peer review, request citation work and download your reports." need="signin" />

  const mine = db.submissions.filter((s) => s.authorId === user.id)
  const citations = db.citations.filter((c) => c.userId === user.id)
  const orders = db.orders.filter((o) => o.userId === user.id)
  const collaborations = db.collaborations.filter((k) => k.userId === user.id)
  const published = mine.filter((s) => s.status === 'published').length
  const paid = orders.filter((o) => o.status === 'paid').reduce((sum, o) => sum + o.price, 0)
  const pending = orders.filter((o) => o.status === 'pending')

  const saveProfile = (e: FormEvent) => {
    e.preventDefault()
    actions.updateProfile({ name: profile.name.trim(), affiliation: profile.affiliation.trim(), orcid: profile.orcid.trim() || undefined })
    toast('Profile saved.')
  }

  const download = async (fileId: string) => {
    const ok = await downloadManuscript(fileId)
    toast(ok ? 'Manuscript downloaded.' : 'That file is not in this browser. Upload it again or email the editorial office.')
  }

  return (
    <div className="grid gap-2 p-2">
      <DashHeader title={['Author', 'dashboard']} eyebrow={`Signed in as ${user.email}`}>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink to="/submit" variant="accent">
            Submit research
          </ButtonLink>
          <Button variant="outline" icon={<LogOut className="size-4" />} onClick={actions.signOut}>
            Sign out
          </Button>
        </div>
      </DashHeader>

      <Card className="p-5 sm:p-6">
        <Tabs<Tab>
          value={tab}
          onChange={setTab}
          items={[
            { id: 'overview', label: 'Overview' },
            { id: 'manuscripts', label: 'Manuscripts', count: mine.length },
            { id: 'citations', label: 'Citation requests', count: citations.length },
            { id: 'orders', label: 'Orders', count: orders.length },
            { id: 'profile', label: 'Profile' },
          ]}
        />
      </Card>

      {tab === 'overview' && (
        <>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <Metric label="Manuscripts" value={mine.length} note={`${published} published`} accent />
            <Metric label="In review" value={mine.filter((s) => ['screening', 'in_review'].includes(s.status)).length} note="Screening and peer review" />
            <Metric label="Citation requests" value={citations.length} note={`${citations.filter((c) => c.status === 'delivered').length} delivered`} />
            <Metric label="Paid to date" value={money(paid)} note={pending.length ? `${pending.length} invoice pending` : 'No open invoices'} />
          </div>
          <div className="grid gap-2 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="p-6 sm:p-8">
              <h2 className="caps text-muted">Recent activity</h2>
              {mine.length ? (
                <ul className="mt-4 grid gap-4">
                  {mine
                    .slice()
                    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
                    .slice(0, 4)
                    .map((s) => (
                      <li key={s.id} className="border-b border-line pb-4 last:border-b-0 last:pb-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="caps tabular-nums text-muted">{s.ref}</span>
                          <Badge tone={SUBMISSION_STATUS[s.status].tone}>{SUBMISSION_STATUS[s.status].label}</Badge>
                          <span className="text-[13px] text-muted">{shortDate(s.updatedAt)}</span>
                        </div>
                        <p className="mt-1 text-[15px] font-medium">{s.title}</p>
                        <p className="mt-0.5 text-[13.5px] text-muted">{s.events[s.events.length - 1]?.note}</p>
                      </li>
                    ))}
                </ul>
              ) : (
                <EmptyState title="No manuscripts yet" body="Submit your first manuscript to start the editorial process." action={<ButtonLink to="/submit" variant="accent">Submit research</ButtonLink>} />
              )}
            </Card>
            <div className="grid content-start gap-2">
              <Card tone="night" className="p-6">
                <p className="caps text-night-muted">Next step</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/90">
                  {mine.some((s) => s.status === 'revision')
                    ? 'A revision is open. Send the revised file to your editor by email; the record updates when it arrives.'
                    : mine.some((s) => s.status === 'in_review')
                      ? 'Reviewer reports are expected within 21 days. We email you the moment they land.'
                      : 'Check that every reference in your next manuscript resolves to the right DOI.'}
                </p>
                <ArrowLink to="/services#reference-verification" tone="light" size="sm" className="mt-4">
                  Reference verification
                </ArrowLink>
              </Card>
              <Card className="p-6">
                <p className="caps text-muted">Collaboration</p>
                <p className="mt-2 text-[14.5px] text-ink-2">
                  {collaborations.length ? `${collaborations.length} application(s) on file. Latest status: ${collaborations[0].status}.` : 'Apply to a collaborative project where your contribution is recorded.'}
                </p>
                <ArrowLink to="/collaboration" size="sm" className="mt-3">
                  Collaboration calls
                </ArrowLink>
              </Card>
            </div>
          </div>
        </>
      )}

      {tab === 'manuscripts' && (
        <div className="grid gap-2">
          {mine.length ? (
            mine.map((s) => (
              <Card key={s.id} as="article" className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="caps tabular-nums text-muted">{s.ref}</span>
                      <Badge tone={SUBMISSION_STATUS[s.status].tone}>{SUBMISSION_STATUS[s.status].label}</Badge>
                      <span className="text-[13px] text-muted">Submitted {shortDate(s.createdAt)}</span>
                    </div>
                    <h2 className="mt-2 max-w-2xl text-[clamp(1.2rem,1.1rem+0.6vw,1.6rem)] leading-snug font-medium tracking-[-0.03em]">{s.title}</h2>
                    <p className="mt-1 text-[14px] text-muted">
                      {s.authors} · {s.category}
                      {s.doi ? ` · DOI ${s.doi}` : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" icon={<Download className="size-4" />} onClick={() => void download(s.fileId)}>
                      Manuscript
                    </Button>
                    {s.status === 'published' && <ButtonLink to={`/publications/${s.id}`} size="sm" variant="solid">View record</ButtonLink>}
                  </div>
                </div>
                <details className="group mt-5 border-t border-line pt-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium">
                    Editorial timeline
                    <span className="text-muted transition-transform group-open:rotate-90" aria-hidden>
                      →
                    </span>
                  </summary>
                  <ol className="mt-4 grid gap-3 border-l border-line pl-4">
                    {s.events.map((e) => (
                      <li key={e.at + e.note} className="relative">
                        <span className="absolute top-1.5 -left-[21px] size-2 rounded-full bg-accent-deep" aria-hidden />
                        <p className="text-[14px]">{e.note}</p>
                        <p className="text-[12.5px] text-muted tabular-nums">
                          {shortDate(e.at)} · {e.by}
                        </p>
                      </li>
                    ))}
                  </ol>
                </details>
              </Card>
            ))
          ) : (
            <Card>
              <EmptyState title="No manuscripts" body="Every manuscript you submit appears here with its status and editorial timeline." action={<ButtonLink to="/submit" variant="accent">Submit research</ButtonLink>} />
            </Card>
          )}
        </div>
      )}

      {tab === 'citations' && (
        <Card className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="caps text-muted">Citation requests</h2>
            <ButtonLink to="/cite" size="sm" variant="accent">
              New request
            </ButtonLink>
          </div>
          {citations.length ? (
            <ul className="mt-4 divide-y divide-line">
              {citations.map((c) => (
                <li key={c.id} className="flex flex-wrap items-start justify-between gap-3 py-4">
                  <div>
                    <p className="text-[15px] font-medium">{c.publicationTitle}</p>
                    <p className="mt-0.5 text-[13px] text-muted">
                      <span className="tabular-nums">{c.ref}</span> · {shortDate(c.createdAt)} · {c.services.join(', ')}
                    </p>
                  </div>
                  <Badge tone={c.status === 'delivered' ? 'success' : c.status === 'in_progress' ? 'accent' : 'outline'}>{c.status.replace('_', ' ')}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No requests" body="Ask for a citation profile, a reference audit or tracking." action={<ButtonLink to="/cite" variant="accent">Start a request</ButtonLink>} />
          )}
        </Card>
      )}

      {tab === 'orders' && (
        <Card className="p-6 sm:p-8">
          <h2 className="caps text-muted">Orders and invoices</h2>
          {orders.length ? (
            <ul className="mt-4 divide-y divide-line">
              {orders.map((o) => (
                <li key={o.id} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-6">
                  <div>
                    <p className="text-[15px] font-medium">
                      {o.name} · <span className="tabular-nums">{money(o.price)}</span>
                    </p>
                    <p className="text-[13px] text-muted">
                      <span className="tabular-nums">{o.ref}</span> · {shortDate(o.createdAt)} · {o.method === 'invoice' ? 'bank transfer' : 'card'}
                      {o.poNumber ? ` · PO ${o.poNumber}` : ''}
                    </p>
                  </div>
                  <Badge tone={o.status === 'paid' ? 'success' : 'outline'}>{o.status}</Badge>
                  <span className="text-[13px] text-muted">{o.paidAt ? `Paid ${shortDate(o.paidAt)}` : 'Awaiting payment'}</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No orders" body="Packages you buy appear here with their invoice reference." action={<ButtonLink to="/services#pricing" variant="accent">See packages</ButtonLink>} />
          )}
        </Card>
      )}

      {tab === 'profile' && (
        <div className="grid gap-2 lg:grid-cols-[1fr_0.7fr]">
          <Card className="p-6 sm:p-8">
            <h2 className="caps text-muted">Profile</h2>
            <form onSubmit={saveProfile} className="mt-4 grid gap-5">
              <Field label="Full name">
                {(p) => <Input {...p} value={profile.name} onChange={(e) => setProfile((s) => ({ ...s, name: e.target.value }))} />}
              </Field>
              <Field label="Institution">
                {(p) => <Input {...p} value={profile.affiliation} onChange={(e) => setProfile((s) => ({ ...s, affiliation: e.target.value }))} />}
              </Field>
              <Field label="ORCID iD" optional>
                {(p) => <Input {...p} value={profile.orcid} onChange={(e) => setProfile((s) => ({ ...s, orcid: e.target.value }))} placeholder="0000-0002-1825-0097" />}
              </Field>
              <div className="flex items-center justify-between gap-3 border-t border-line pt-5">
                <p className="text-[13px] text-muted">{user.email}</p>
                <Button type="submit" variant="accent">
                  Save profile
                </Button>
              </div>
            </form>
          </Card>
          <Card className="p-6">
            <p className="caps text-muted">Role</p>
            <p className="mt-2 text-lg capitalize">{user.role}</p>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
              Your records are stored in this browser for the demo. In production they live in the CITENOVA database, tied to your verified email.
            </p>
            {user.role !== 'author' && (
              <Link to={user.role === 'admin' ? '/admin' : '/editorial'} className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium hov:text-accent-deep">
                Open {user.role} dashboard
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
