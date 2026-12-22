import { Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'

import { SERVICES } from '../data'
import { postJson } from '../lib/api'
import { useSite } from '../lib/store'
import { validateCitation, type FieldErrors } from '../shared/validation'
import { Button, ButtonLink } from './Button'
import { Checkbox, Field, FormMessage, Input, Textarea } from './Field'
import { useToast } from './Overlay'

const EMPTY = { publicationTitle: '', doi: '', services: [] as string[], notes: '', name: '', email: '', institution: '' }

/** Citation analysis request: choose services, describe the work, get a reference. */
export function CitationForm() {
  const [params] = useSearchParams()
  const { user, actions } = useSite()
  const toast = useToast()
  const [values, setValues] = useState({
    ...EMPTY,
    doi: params.get('doi') ?? '',
    publicationTitle: params.get('title') ?? '',
    services: params.get('service') ? [params.get('service')!] : [],
    name: user?.name ?? '',
    email: user?.email ?? '',
    institution: user?.affiliation ?? '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState('')

  const set = <K extends keyof typeof values>(k: K, v: (typeof values)[K]) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }
  const toggleService = (name: string) =>
    set(
      'services',
      values.services.includes(name) ? values.services.filter((s) => s !== name) : [...values.services, name],
    )

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const local = validateCitation({ ...values, institution: values.institution })
    setErrors(local)
    if (Object.keys(local).length) return setFormError('Please check the highlighted fields.')
    setFormError('')
    setLoading(true)
    const res = await postJson<{ reference: string }>('/api/citations', values)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setFormError(res.error)
    }
    actions.requestCitation(values)
    setReference(res.data.reference)
    toast('Citation request sent.')
    setValues({ ...EMPTY })
  }

  if (reference)
    return (
      <div role="status" className="flex flex-col items-start gap-5">
        <span className="round grid size-14 place-items-center rounded-full bg-accent text-ink">
          <Check className="size-7" aria-hidden />
        </span>
        <p className="display text-[clamp(1.8rem,1.5rem+1.6vw,2.8rem)]">Request received</p>
        <p className="max-w-md text-muted">
          Reference <strong className="font-medium text-ink">{reference}</strong>. An analyst will confirm scope and price within two working days. You can follow the request in your dashboard.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/dashboard" variant="accent">
            Open dashboard
          </ButtonLink>
          <Button variant="outline" onClick={() => setReference('')}>
            New request
          </Button>
        </div>
      </div>
    )

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Publication or project title" error={errors.publicationTitle} className="sm:col-span-2">
          {(p) => <Input {...p} value={values.publicationTitle} onChange={(e) => set('publicationTitle', e.target.value)} placeholder="Title of the paper, thesis or project" />}
        </Field>
        <Field label="DOI" optional error={errors.doi} hint="If the work is published.">
          {(p) => <Input {...p} value={values.doi} onChange={(e) => set('doi', e.target.value)} placeholder="10.1234/abcde" />}
        </Field>
        <Field label="Institution" optional>
          {(p) => <Input {...p} value={values.institution} onChange={(e) => set('institution', e.target.value)} autoComplete="organization" />}
        </Field>
      </div>
      <fieldset aria-invalid={errors.services ? true : undefined} aria-describedby={errors.services ? 'services-error' : undefined}>
        <legend className="mb-3 text-sm font-medium">What do you need?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SERVICES.map((s) => {
            const on = values.services.includes(s.title)
            return (
              <label
                key={s.slug}
                className={`round flex cursor-pointer items-start gap-3 rounded-[var(--radius-control)] border p-4 text-[15px] transition-colors ${on ? 'border-ink bg-accent/25' : 'border-line-strong bg-card hov:border-ink/60'}`}
              >
                <input type="checkbox" checked={on} onChange={() => toggleService(s.title)} className="sr-only" />
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center">
                  <span className={`size-4 rounded-[4px] border ${on ? 'border-ink bg-ink' : 'border-line-strong'}`} />
                  {on && <Check className="absolute size-3 text-accent" strokeWidth={3} aria-hidden />}
                </span>
                <span>
                  <span className="block font-medium">{s.title}</span>
                  <span className="block text-[13px] text-muted">{s.price}</span>
                </span>
              </label>
            )
          })}
        </div>
        {errors.services && (
          <p id="services-error" role="alert" className="mt-2 text-[13px] text-danger">
            {errors.services}
          </p>
        )}
      </fieldset>
      <Field label="What should we look at?" error={errors.notes} hint={`${values.notes.trim().length} / 1,500`}>
        {(p) => <Textarea {...p} rows={5} value={values.notes} onChange={(e) => set('notes', e.target.value)} placeholder="For example: which indexes cover the paper, who cites it, or whether the reference list is clean." />}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name}>
          {(p) => <Input {...p} value={values.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />}
        </Field>
        <Field label="Email" error={errors.email}>
          {(p) => <Input {...p} type="email" value={values.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />}
        </Field>
      </div>
      <Checkbox
        label={
          <>
            I understand CITENOVA does not sell, guarantee or fabricate citations, and cite the{' '}
            <Link to="/terms#ethics" className="underline">
              integrity policy
            </Link>
            .
          </>
        }
        checked
        readOnly
      />
      {formError && <FormMessage tone="error">{formError}</FormMessage>}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        <p className="text-[13px] text-muted">Prices are confirmed in writing before any work starts.</p>
        <Button type="submit" variant="accent" size="lg" loading={loading}>
          Send request
        </Button>
      </div>
    </form>
  )
}
