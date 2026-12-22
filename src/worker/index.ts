import { Hono } from 'hono'

import { PACKAGES, PUBLICATIONS } from '../data'
import {
  validateCitation,
  validateCollaboration,
  validateContact,
  validateOrder,
  validateSubmission,
  validateSubscribe,
  type FieldErrors,
} from '../shared/validation'

// The Worker in front of the static site: it validates every form, checks
// uploads, serves the publication records and sends notifications.
//
// Environment (Cloudflare dashboard -> Settings -> Variables and Secrets):
//   RESEND_API_KEY  optional. With it set, notifications are emailed through
//                   Resend. Without it, notifications are logged and queued.
//   NOTIFY_EMAIL    where notifications go. Defaults to editorial@citenova.org.
type Env = {
  ASSETS: Fetcher
  RESEND_API_KEY?: string
  NOTIFY_EMAIL?: string
  STRIPE_SECRET_KEY?: string
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) =>
  Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Send a JSON object.' }, { status: 400 })

/**
 * Send a notification. With RESEND_API_KEY set the message goes out through
 * Resend; without it the message is logged so the request is never lost.
 */
async function notify(env: Env, subject: string, lines: string[]) {
  const to = env.NOTIFY_EMAIL ?? 'editorial@citenova.org'
  if (!env.RESEND_API_KEY) {
    console.log(`[notify:queued] ${subject} -> ${to}\n${lines.join('\n')}`)
    return 'queued'
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: 'CITENOVA <notifications@citenova.org>',
      to: [to],
      subject,
      text: lines.join('\n'),
    }),
  }).catch(() => null)
  return res?.ok ? 'sent' : 'queued'
}

app.get('/api/health', (c) => c.json({ ok: true, service: 'citenova' }))

app.get('/api/publications', (c) => c.json({ publications: PUBLICATIONS }))

app.get('/api/publications/:slug', (c) => {
  const found = PUBLICATIONS.find((p) => p.slug === c.req.param('slug'))
  return found ? c.json({ publication: found }) : c.json({ error: 'Not found' }, 404)
})

app.post('/api/contact', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateContact(body)
  if (Object.keys(errors).length) return invalid(errors)
  const ref = reference('CNQ')
  const delivery = await notify(c.env, `New enquiry ${ref}: ${body.type}`, [
    `Reference: ${ref}`,
    `Type: ${String(body.type)}`,
    `From: ${String(body.name)} <${String(body.email)}>`,
    `Institution: ${String(body.institution ?? '—')}`,
    '',
    String(body.message),
  ])
  return c.json({ ok: true, reference: ref, delivery }, 201)
})

app.post('/api/submissions', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubmission(body)
  if (Object.keys(errors).length) return invalid(errors)
  const ref = reference('CNS')
  const delivery = await notify(c.env, `New manuscript ${ref}`, [
    `Reference: ${ref}`,
    `Title: ${String(body.title)}`,
    `Authors: ${String(body.authors)}`,
    `Category: ${String(body.category)}`,
    `File: ${String(body.fileName)} (sha256 ${String(body.fileHash).slice(0, 16)}…)`,
    '',
    String(body.abstract),
  ])
  return c.json({ ok: true, reference: ref, delivery }, 201)
})

app.post('/api/citations', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateCitation(body)
  if (Object.keys(errors).length) return invalid(errors)
  const ref = reference('CNC')
  const delivery = await notify(c.env, `Citation request ${ref}`, [
    `Reference: ${ref}`,
    `Publication: ${String(body.publicationTitle)}`,
    `DOI: ${String(body.doi ?? '—')}`,
    `Services: ${Array.isArray(body.services) ? body.services.join(', ') : '—'}`,
    `From: ${String(body.name)} <${String(body.email)}>`,
    '',
    String(body.notes),
  ])
  return c.json({ ok: true, reference: ref, delivery }, 201)
})

app.post('/api/collaboration', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateCollaboration(body)
  if (Object.keys(errors).length) return invalid(errors)
  const ref = reference('CNL')
  const delivery = await notify(c.env, `Collaboration application ${ref}`, [
    `Reference: ${ref}`,
    `Applicant: ${String(body.name)} <${String(body.email)}>`,
    `Affiliation: ${String(body.affiliation)}`,
    `ORCID: ${String(body.orcid)}`,
    `Contribution areas: ${Array.isArray(body.areas) ? body.areas.join(', ') : '—'}`,
    '',
    String(body.contribution),
  ])
  return c.json({ ok: true, reference: ref, delivery }, 201)
})

app.post('/api/orders', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateOrder(body)
  if (Object.keys(errors).length) return invalid(errors)
  const ref = reference('CNO')
  const delivery = await notify(c.env, `New order ${ref}`, [
    `Reference: ${ref}`,
    `Package: ${String(body.packageId)}`,
    `Payment method: ${String(body.method)}`,
    `Customer: ${String(body.name)} <${String(body.email)}>`,
    `Institution: ${String(body.institution ?? '—')}`,
    `Purchase order: ${String(body.poNumber ?? '—')}`,
  ])
  // Card payments are handed to the payment provider by the client; the Worker
  // only records the intent, so card details never reach this service.
  return c.json({ ok: true, reference: ref, delivery, payment: body.method === 'card' ? 'provider-redirect' : 'proforma-invoice' }, 201)
})

/**
 * Card checkout. Without STRIPE_SECRET_KEY the route says so plainly and the
 * client offers the proforma-invoice route instead. With a key, the provider
 * hosts the payment page, so no card data reaches this Worker.
 */
app.post('/api/checkout/card', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const pkg = PACKAGES.find((p) => p.id === String(body.packageId))
  if (!pkg) return c.json({ error: 'Choose a package first.' }, { status: 422 })
  if (!c.env.STRIPE_SECRET_KEY) {
    return c.json({ error: 'Card payments are not connected yet. Choose bank transfer, or add STRIPE_SECRET_KEY to the Worker.' }, { status: 501 })
  }
  const origin = new URL(c.req.url).origin
  const form = new URLSearchParams()
  form.set('mode', 'payment')
  form.set('success_url', `${origin}/dashboard?paid=1`)
  form.set('cancel_url', `${origin}/checkout?package=${pkg.id}`)
  form.set('customer_email', String(body.email ?? ''))
  form.set('client_reference_id', reference('CNO'))
  form.set('line_items[0][quantity]', '1')
  form.set('line_items[0][price_data][currency]', 'gbp')
  form.set('line_items[0][price_data][unit_amount]', String(pkg.price * 100))
  form.set('line_items[0][price_data][product_data][name]', `CITENOVA ${pkg.name}`)
  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { authorization: `Bearer ${c.env.STRIPE_SECRET_KEY}`, 'content-type': 'application/x-www-form-urlencoded' },
    body: form,
  }).catch(() => null)
  if (!res || !res.ok) {
    return c.json({ error: 'The payment provider refused the request. Choose bank transfer instead.' }, { status: 502 })
  }
  const session = (await res.json().catch(() => ({}))) as { url?: string }
  return session.url ? c.json({ ok: true, url: session.url }) : c.json({ error: 'The payment provider did not return a checkout page.' }, { status: 502 })
})

app.post('/api/uploads', async (c) => {
  const contentType = c.req.header('content-type') ?? ''
  if (!contentType.includes('multipart/form-data')) {
    return c.json({ error: 'Send the manuscript as multipart form data.' }, { status: 415 })
  }
  let form: FormData
  try {
    form = await c.req.formData()
  } catch {
    return c.json({ error: 'The upload could not be read.' }, { status: 400 })
  }
  const file = form.get('file')
  if (!(file instanceof File)) return c.json({ error: 'No file found.' }, { status: 422 })
  const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  if (!allowed.includes(file.type)) return c.json({ error: 'Use a PDF, DOC or DOCX file.' }, { status: 415 })
  if (file.size > 10 * 1024 * 1024) return c.json({ error: 'That file is over 10 MB.' }, { status: 413 })
  const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
  const hash = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
  return c.json({ ok: true, receipt: { name: file.name, size: file.size, type: file.type, hash } }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  const delivery = await notify(c.env, 'Newsletter signup', [`Email: ${String(body.email)}`])
  return c.json({ ok: true, delivery }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
