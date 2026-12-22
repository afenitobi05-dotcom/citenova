import { Download } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Badge, EmptyState } from '../components/Bits'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { DashHeader, Gate, Metric, Tabs } from '../components/DashboardBits'
import { Field, FormMessage, Textarea } from '../components/Field'
import { Modal, useToast } from '../components/Overlay'
import { SUBMISSION_STATUS } from '../data'
import { downloadManuscript } from '../lib/files'
import { longDate, shortDate, useSite, type Submission, type SubmissionStatus } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

type Tab = 'queue' | 'collaboration' | 'citations'

const DECISIONS: SubmissionStatus[] = ['screening', 'in_review', 'revision', 'accepted', 'published', 'rejected']

export function Editorial() {
  useDocumentTitle('Editorial dashboard')
  const { user, isStaff, db, actions } = useSite()
  const toast = useToast()
  const [tab, setTab] = useState<Tab>('queue')
  const [open, setOpen] = useState<Submission | null>(null)
  const [status, setStatus] = useState<SubmissionStatus>('in_review')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  if (!user || !isStaff)
    return <Gate title="Editorial access" body="This dashboard is for CITENOVA editors and administrators. Sign in with a staff account to review submissions." need="role" />

  const queue = db.submissions
  const waiting = queue.filter((s) => s.status === 'submitted' || s.status === 'screening')

  const start = (s: Submission) => {
    setOpen(s)
    setStatus(s.status === 'submitted' ? 'screening' : s.status)
    setNote('')
    setError('')
  }

  const decide = (e: FormEvent) => {
    e.preventDefault()
    if (!open) return
    if (note.trim().length < 10) return setError('Add a short note for the author (at least 10 characters).')
    actions.setSubmissionStatus(open.id, status, `${SUBMISSION_STATUS[status].label}: ${note.trim()}`)
    toast(`${open.ref} moved to ${SUBMISSION_STATUS[status].label.toLowerCase()}.`)
    setOpen(null)
  }

  return (
    <div className="grid gap-2 p-2">
      <DashHeader title={['Editorial', 'desk']} eyebrow={`${user.name} · ${user.role}`}>
        <Badge tone="accent">{waiting.length} awaiting screening</Badge>
      </DashHeader>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="In queue" value={waiting.length} note="Screening not yet complete" accent />
        <Metric label="In peer review" value={queue.filter((s) => s.status === 'in_review').length} note="Reviewers assigned" />
        <Metric label="Revisions open" value={queue.filter((s) => s.status === 'revision').length} note="Awaiting author" />
        <Metric label="Published" value={queue.filter((s) => s.status === 'published').length} note="With DOI registered" />
      </div>

      <Card className="p-5 sm:p-6">
        <Tabs<Tab>
          value={tab}
          onChange={setTab}
          items={[
            { id: 'queue', label: 'Submission queue', count: queue.length },
            { id: 'collaboration', label: 'Collaboration', count: db.collaborations.length },
            { id: 'citations', label: 'Citation requests', count: db.citations.length },
          ]}
        />
      </Card>

      {tab === 'queue' && (
        <Card className="p-5 sm:p-8">
          {queue.length ? (
            <ul className="divide-y divide-line">
              {queue.map((s) => (
                <li key={s.id} className="grid gap-3 py-5 first:pt-0 last:pb-0 lg:grid-cols-[1fr_auto] lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="caps tabular-nums text-muted">{s.ref}</span>
                      <Badge tone={SUBMISSION_STATUS[s.status].tone}>{SUBMISSION_STATUS[s.status].label}</Badge>
                      <span className="text-[13px] text-muted">{s.category}</span>
                    </div>
                    <p className="mt-1.5 text-[15px] font-medium">{s.title}</p>
                    <p className="mt-0.5 text-[13.5px] text-muted">
                      {s.authors} · submitted {shortDate(s.createdAt)} · {s.fileName}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="ghost" icon={<Download className="size-4" />} onClick={() => void downloadManuscript(s.fileId).then((ok) => toast(ok ? 'Manuscript downloaded.' : 'File is not in this browser.'))}>
                      File
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => start(s)}>
                      Open record
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Queue is empty" body="New submissions appear here as soon as authors send them." />
          )}
        </Card>
      )}

      {tab === 'collaboration' && (
        <Card className="p-5 sm:p-8">
          {db.collaborations.length ? (
            <ul className="divide-y divide-line">
              {db.collaborations.map((k) => (
                <li key={k.id} className="grid gap-3 py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[15px] font-medium">
                        {k.name} · {k.affiliation}
                      </p>
                      <p className="text-[13px] text-muted">
                        <span className="tabular-nums">{k.ref}</span> · ORCID {k.orcid} · {shortDate(k.createdAt)}
                      </p>
                    </div>
                    <Badge tone={k.status === 'matched' ? 'success' : k.status === 'shortlisted' ? 'accent' : k.status === 'declined' ? 'danger' : 'outline'}>{k.status}</Badge>
                  </div>
                  <p className="text-[14px] text-ink-2">{k.contribution}</p>
                  <p className="text-[13px] text-muted">Roles: {k.areas.join(', ')}</p>
                  <div className="flex flex-wrap gap-2">
                    {(['shortlisted', 'matched', 'declined'] as const).map((next) => (
                      <Button key={next} size="sm" variant={k.status === next ? 'solid' : 'outline'} onClick={() => actions.setCollaborationStatus(k.id, next)}>
                        {next}
                      </Button>
                    ))}
                    <a href={`mailto:${k.email}`} className="round inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-sm hov:border-ink">
                      Email applicant
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No applications" body="Collaboration applications arrive here for screening." />
          )}
        </Card>
      )}

      {tab === 'citations' && (
        <Card className="p-5 sm:p-8">
          {db.citations.length ? (
            <ul className="divide-y divide-line">
              {db.citations.map((c) => (
                <li key={c.id} className="grid gap-2 py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[15px] font-medium">{c.publicationTitle}</p>
                    <Badge tone={c.status === 'delivered' ? 'success' : c.status === 'in_progress' ? 'accent' : 'outline'}>{c.status.replace('_', ' ')}</Badge>
                  </div>
                  <p className="text-[13px] text-muted">
                    <span className="tabular-nums">{c.ref}</span> · {c.name} ({c.institution || 'independent'}) · {c.services.join(', ')}
                  </p>
                  <p className="text-[14px] text-ink-2">{c.notes}</p>
                  <div className="flex flex-wrap gap-2">
                    {(['new', 'in_progress', 'delivered'] as const).map((next) => (
                      <Button key={next} size="sm" variant={c.status === next ? 'solid' : 'outline'} onClick={() => actions.setCitationStatus(c.id, next)}>
                        {next.replace('_', ' ')}
                      </Button>
                    ))}
                    <a href={`mailto:${c.email}`} className="round inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-sm hov:border-ink">
                      Email author
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No requests" body="Citation requests from authors and clients land here." />
          )}
        </Card>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? `${open.ref} · decision` : 'Decision'} description={open?.title} className="sm:max-w-2xl">
        {open && (
          <form onSubmit={decide} className="grid gap-5">
            <dl className="grid gap-2 rounded-[var(--radius-control)] bg-soft p-4 text-[14px]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Authors</dt>
                <dd className="text-right">{open.authors}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Category</dt>
                <dd className="text-right">{open.category}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Submitted</dt>
                <dd className="text-right">{longDate(open.createdAt)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Manuscript</dt>
                <dd className="text-right break-all">
                  {open.fileName} · sha256 {open.fileHash.slice(0, 12)}…
                </dd>
              </div>
            </dl>
            <div>
              <p className="caps text-muted">Abstract</p>
              <p className="mt-2 max-h-40 overflow-y-auto text-[14px] leading-relaxed text-ink-2">{open.abstract}</p>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">Decision</legend>
              <div className="flex flex-wrap gap-2">
                {DECISIONS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={status === d}
                    onClick={() => setStatus(d)}
                    className={`round inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors ${status === d ? 'border-ink bg-ink text-white' : 'border-line-strong hov:border-ink'}`}
                  >
                    {SUBMISSION_STATUS[d].label}
                  </button>
                ))}
              </div>
            </fieldset>
            <Field label="Note to the author" error={error} hint="This appears in the author's timeline.">
              {(p) => <Textarea {...p} rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What was checked, what is needed next." />}
            </Field>
            {error && <FormMessage tone="error">{error}</FormMessage>}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <p className="text-[13px] text-muted">Publishing registers a DOI and adds the record to the public library.</p>
              <Button type="submit" variant="accent">
                Record decision
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  )
}
