import { Check, CreditCard, Landmark, Lock } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Badge, Logo } from '../components/Bits'
import { Button, ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Checkbox, Field, FormMessage, Input } from '../components/Field'
import { Nav } from '../components/Nav'
import { PACKAGES, SITE } from '../data'
import { postJson } from '../lib/api'
import { money, shortDate, useSite } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'
import { validateOrder, type FieldErrors } from '../shared/validation'

export function Checkout() {
  useDocumentTitle('Checkout')
  const [params] = useSearchParams()
  const { user, actions } = useSite()
  const [packageId, setPackageId] = useState(params.get('package') ?? PACKAGES[1].id)
  const pkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[1]
  const [values, setValues] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    institution: user?.affiliation ?? '',
    poNumber: '',
    method: 'invoice' as 'card' | 'invoice',
    terms: false,
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [orderRef, setOrderRef] = useState('')

  const set = <K extends keyof typeof values>(k: K, v: (typeof values)[K]) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = { ...values, packageId }
    const local = validateOrder(payload)
    setErrors(local)
    if (Object.keys(local).length) return setFormError('Please check the highlighted fields.')
    setFormError('')

    if (values.method === 'card') {
      setLoading(true)
      const card = await postJson<{ url?: string }>('/api/checkout/card', { packageId, email: values.email, name: values.name })
      setLoading(false)
      if (!card.ok) {
        setFormError(card.error)
        return
      }
      if (card.data?.url) {
        window.location.href = card.data.url
        return
      }
    }

    setLoading(true)
    const res = await postJson<{ reference: string }>('/api/orders', payload)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setFormError(res.error)
    }
    actions.createOrder({
      packageId,
      service: pkg.service,
      name: pkg.name,
      price: pkg.price,
      method: values.method,
      email: values.email,
      institution: values.institution,
      poNumber: values.poNumber,
    })
    setOrderRef(res.data.reference)
  }

  if (orderRef)
    return (
      <div className="grid gap-2 p-2">
        <Card className="p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <Logo />
            <Badge tone="accent">Order {orderRef}</Badge>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="round grid size-14 place-items-center rounded-full bg-accent text-ink">
                <Check className="size-7" aria-hidden />
              </span>
              <h1 className="display mt-5 text-[clamp(2rem,1.6rem+2.4vw,3.6rem)]">
                {values.method === 'invoice' ? 'Proforma invoice issued' : 'Order created'}
              </h1>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
                {values.method === 'invoice'
                  ? `We emailed the proforma invoice for ${money(pkg.price)} to ${values.email}. Work is scheduled when the transfer clears.`
                  : `Your card payment for ${money(pkg.price)} is being confirmed by the payment provider. We will email a receipt to ${values.email}.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink to="/dashboard" variant="accent" size="lg">
                  View in dashboard
                </ButtonLink>
                <ButtonLink to="/services" variant="outline" size="lg">
                  Back to services
                </ButtonLink>
              </div>
            </div>
            <div className="rounded-[var(--radius-card-sm)] border border-line bg-soft p-5">
              <p className="caps text-muted">Order summary</p>
              <dl className="mt-4 grid gap-3 text-[14.5px]">
                <div className="flex justify-between gap-4 border-b border-line pb-2">
                  <dt className="text-muted">Reference</dt>
                  <dd className="tabular-nums">{orderRef}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line pb-2">
                  <dt className="text-muted">Package</dt>
                  <dd className="text-right">{pkg.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line pb-2">
                  <dt className="text-muted">Issued</dt>
                  <dd>{shortDate(new Date().toISOString())}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line pb-2">
                  <dt className="text-muted">VAT</dt>
                  <dd>Reverse charge</dd>
                </div>
                <div className="flex justify-between gap-4 pt-1 text-lg">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{money(pkg.price)}</dd>
                </div>
              </dl>
              {values.method === 'invoice' && (
                <div className="mt-5 border-t border-line pt-4 text-[13px] text-muted">
                  <p className="caps mb-2">Bank transfer</p>
                  <p>CITENOVA Research Ltd</p>
                  <p>Barclays Bank, London</p>
                  <p className="tabular-nums">IBAN GB29 NWBK 6016 1331 9268 19</p>
                  <p>Please quote {orderRef} as the payment reference.</p>
                </div>
              )}
              <p className="mt-4 text-[12px] text-muted">Questions: {SITE.email}</p>
            </div>
          </div>
        </Card>
      </div>
    )

  return (
    <div className="grid gap-2 p-2">
      <section className="relative overflow-hidden rounded-[var(--radius-card)] bg-card px-5 pt-3 pb-8 sm:px-8">
        <Nav />
        <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="caps text-accent-deep">Checkout</p>
            <h1 className="display mt-3 text-[clamp(2.2rem,1.6rem+3vw,4.2rem)]">
              Start your <span className="serif normal-case text-[1.06em]">package.</span>
            </h1>
          </div>
          <p className="max-w-sm text-[14px] text-muted">Fixed price, written scope, no auto-renewal. Card payments are handled by the payment provider; we never see your card details.</p>
        </div>
      </section>

      <div className="grid gap-2 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
        <Card className="p-5 sm:p-8">
          <form onSubmit={onSubmit} noValidate className="grid gap-6">
            <fieldset>
              <legend className="mb-3 text-sm font-medium">Choose a package</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {PACKAGES.map((p) => {
                  const on = p.id === packageId
                  return (
                    <label
                      key={p.id}
                      className={`round flex cursor-pointer flex-col rounded-[var(--radius-control)] border p-4 transition-colors ${on ? 'border-ink bg-accent/25' : 'border-line-strong bg-card hov:border-ink/60'}`}
                    >
                      <input type="radio" name="package" value={p.id} checked={on} onChange={() => setPackageId(p.id)} className="sr-only" />
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-[15px] font-medium">{p.name}</span>
                        {on && <Check className="size-4" aria-hidden />}
                      </span>
                      <span className="mt-1 text-[13px] text-muted">{p.unit}</span>
                      <span className="mt-2 text-lg tabular-nums">{money(p.price)}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name}>
                {(p) => <Input {...p} value={values.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />}
              </Field>
              <Field label="Email for the invoice" error={errors.email}>
                {(p) => <Input {...p} type="email" value={values.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />}
              </Field>
              <Field label="Institution" optional error={errors.institution}>
                {(p) => <Input {...p} value={values.institution} onChange={(e) => set('institution', e.target.value)} autoComplete="organization" />}
              </Field>
              <Field label="Purchase order" optional error={errors.poNumber} hint="For university finance offices.">
                {(p) => <Input {...p} value={values.poNumber} onChange={(e) => set('poNumber', e.target.value)} />}
              </Field>
            </div>

            <fieldset>
              <legend className="mb-3 text-sm font-medium">Payment method</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  { id: 'invoice' as const, label: 'Bank transfer', detail: 'Proforma invoice, 14-day terms', Icon: Landmark },
                  { id: 'card' as const, label: 'Card', detail: 'Secure hosted checkout', Icon: CreditCard },
                ].map(({ id, label, detail, Icon }) => (
                  <label
                    key={id}
                    className={`round flex cursor-pointer items-start gap-3 rounded-[var(--radius-control)] border p-4 transition-colors ${values.method === id ? 'border-ink bg-accent/25' : 'border-line-strong bg-card hov:border-ink/60'}`}
                  >
                    <input type="radio" name="method" value={id} checked={values.method === id} onChange={() => set('method', id)} className="sr-only" />
                    <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
                    <span>
                      <span className="block text-[15px] font-medium">{label}</span>
                      <span className="block text-[13px] text-muted">{detail}</span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.method && (
                <p role="alert" className="mt-2 text-[13px] text-danger">
                  {errors.method}
                </p>
              )}
            </fieldset>

            <Checkbox
              label={
                <>
                  I accept the <Link to="/terms" className="underline">service terms</Link> and the integrity policy: no guaranteed citations and no purchased authorship.
                </>
              }
              checked={values.terms}
              onChange={(e) => set('terms', e.target.checked)}
              error={errors.terms}
            />
            {formError && <FormMessage tone="error">{formError}</FormMessage>}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              <p className="flex items-center gap-2 text-[13px] text-muted">
                <Lock className="size-4" aria-hidden /> Card details never touch our servers.
              </p>
              <Button type="submit" variant="accent" size="lg" loading={loading}>
                {values.method === 'card' ? `Pay ${money(pkg.price)}` : 'Create proforma invoice'}
              </Button>
            </div>
          </form>
        </Card>

        <div className="grid gap-2">
          <Card tone="night" className="p-6">
            <p className="caps text-night-muted">Summary</p>
            <p className="mt-3 text-[clamp(1.6rem,1.4rem+1vw,2.2rem)] leading-none tracking-[-0.04em] tabular-nums">{money(pkg.price)}</p>
            <p className="mt-1 text-sm text-night-muted">{pkg.unit}</p>
            <ul className="mt-5 grid gap-2 border-t border-white/12 pt-4 text-[14px]">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/12 pt-3 text-[13px] text-night-muted">Turnaround: {pkg.turnaround}. Scope confirmed in writing before work begins.</p>
          </Card>
          <Card className="p-6">
            <p className="caps text-muted">Included in every order</p>
            <ul className="mt-3 grid gap-2 text-[14px] text-ink-2">
              <li>A named lead and direct email access.</li>
              <li>Written deliverables you can share with editors.</li>
              <li>Full refund if we cannot deliver the agreed scope.</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
