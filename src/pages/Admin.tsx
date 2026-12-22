import { RotateCcw } from 'lucide-react'

import { Badge, EmptyState } from '../components/Bits'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { DashHeader, Gate, Metric } from '../components/DashboardBits'
import { Select } from '../components/Field'
import { useToast } from '../components/Overlay'
import { SUBMISSION_STATUS } from '../data'
import { money, shortDate, useSite, type Role } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

export function Admin() {
  useDocumentTitle('Administrator dashboard')
  const { user, db, actions } = useSite()
  const toast = useToast()

  if (!user || user.role !== 'admin')
    return <Gate title="Administrator access" body="Only administrators can see accounts, revenue and the full record. Sign in with the admin account to continue." need="role" />

  const revenue = db.orders.filter((o) => o.status === 'paid').reduce((s, o) => s + o.price, 0)
  const pending = db.orders.filter((o) => o.status === 'pending')

  return (
    <div className="grid gap-2 p-2">
      <DashHeader title={['Admin', 'console']} eyebrow={`${user.name} · administrator`}>
        <div className="flex flex-wrap gap-2">
          <Badge tone="accent">{db.users.length} accounts</Badge>
          <Button
            size="sm"
            variant="outline"
            icon={<RotateCcw className="size-4" />}
            onClick={() => {
              if (window.confirm('Reset all demo records in this browser? This cannot be undone.')) {
                actions.resetDemo()
                toast('Demo records reset.')
              }
            }}
          >
            Reset demo data
          </Button>
        </div>
      </DashHeader>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Paid revenue" value={money(revenue)} note={`${db.orders.filter((o) => o.status === 'paid').length} paid orders`} accent />
        <Metric label="Open invoices" value={pending.length} note={money(pending.reduce((s, o) => s + o.price, 0))} />
        <Metric label="Submissions" value={db.submissions.length} note={`${db.submissions.filter((s) => s.status === 'published').length} published`} />
        <Metric label="Enquiries" value={db.messages.length} note={`${db.messages.filter((m) => m.status === 'new').length} unread`} />
      </div>

      <Card className="p-5 sm:p-8">
        <h2 className="caps text-muted">Accounts and roles</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-line text-[12px] tracking-[0.02em] text-muted uppercase">
                <th className="py-2 pr-4 font-medium">Name</th>
                <th className="py-2 pr-4 font-medium">Email</th>
                <th className="py-2 pr-4 font-medium">Institution</th>
                <th className="py-2 pr-4 font-medium">Joined</th>
                <th className="py-2 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {db.users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 pr-4">{u.name}</td>
                  <td className="py-3 pr-4 break-all text-muted">{u.email}</td>
                  <td className="py-3 pr-4 text-muted">{u.affiliation}</td>
                  <td className="py-3 pr-4 text-muted tabular-nums">{shortDate(u.createdAt)}</td>
                  <td className="py-3">
                    <Select aria-label={`Role for ${u.name}`} value={u.role} onChange={(e) => actions.setRole(u.id, e.target.value as Role)} className="h-10! min-w-[8rem] text-[13px]">
                      <option value="author">author</option>
                      <option value="editor">editor</option>
                      <option value="admin">admin</option>
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-2 lg:grid-cols-2">
        <Card className="p-5 sm:p-8">
          <h2 className="caps text-muted">Orders</h2>
          {db.orders.length ? (
            <ul className="mt-4 divide-y divide-line">
              {db.orders.map((o) => (
                <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-[14px] font-medium">
                      {o.name} · {money(o.price)}
                    </p>
                    <p className="text-[12.5px] text-muted">
                      <span className="tabular-nums">{o.ref}</span> · {o.email} · {o.method}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone={o.status === 'paid' ? 'success' : 'outline'}>{o.status}</Badge>
                    {o.status === 'pending' && (
                      <Button size="sm" variant="accent" onClick={() => actions.payOrder(o.id)}>
                        Mark paid
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No orders" body="Orders appear when someone starts a package." />
          )}
        </Card>

        <Card className="p-5 sm:p-8">
          <h2 className="caps text-muted">Enquiries</h2>
          {db.messages.length ? (
            <ul className="mt-4 divide-y divide-line">
              {db.messages.map((m) => (
                <li key={m.id} className="py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[14px] font-medium">
                      {m.name} · <span className="text-muted">{m.type}</span>
                    </p>
                    <span className="text-[12.5px] text-muted tabular-nums">{shortDate(m.createdAt)}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[13.5px] text-muted">{m.message}</p>
                  <a href={`mailto:${m.email}`} className="mt-1 inline-block text-[13px] underline hov:text-accent-deep">
                    Reply to {m.email}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No enquiries" body="Contact form messages arrive here." />
          )}
        </Card>
      </div>

      <Card className="p-5 sm:p-8">
        <h2 className="caps text-muted">All submissions</h2>
        <ul className="mt-4 divide-y divide-line">
          {db.submissions.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium">{s.title}</p>
                <p className="text-[12.5px] text-muted">
                  <span className="tabular-nums">{s.ref}</span> · {s.category} · {shortDate(s.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone={SUBMISSION_STATUS[s.status].tone}>{SUBMISSION_STATUS[s.status].label}</Badge>
                {s.status !== 'published' && (
                  <Button size="sm" variant="outline" onClick={() => actions.setSubmissionStatus(s.id, 'published', 'Published by an administrator. DOI registration queued.')}>
                    Publish
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
