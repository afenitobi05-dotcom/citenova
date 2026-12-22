import { Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { COLLABORATION } from '../data'
import { postJson } from '../lib/api'
import { useSite } from '../lib/store'
import { validateCollaboration, type FieldErrors } from '../shared/validation'
import { Button, ButtonLink } from './Button'
import { Checkbox, Field, FormMessage, Input, Textarea } from './Field'
import { useToast } from './Overlay'

const EMPTY = { name: '', email: '', affiliation: '', orcid: '', areas: [] as string[], contribution: '', consent: false }

/** Apply to collaborate: contribution, ORCID and a written authorship agreement. */
export function CollaborationForm() {
  const { user, actions } = useSite()
  const toast = useToast()
  const [values, setValues] = useState({ ...EMPTY, name: user?.name ?? '', email: user?.email ?? '', affiliation: user?.affiliation ?? '', orcid: user?.orcid ?? '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState('')

  const set = <K extends keyof typeof values>(k: K, v: (typeof values)[K]) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }
  const toggle = (area: string) => set('areas', values.areas.includes(area) ? values.areas.filter((a) => a !== area) : [...values.areas, area])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const local = validateCollaboration(values)
    setErrors(local)
    if (Object.keys(local).length) return setFormError('Please check the highlighted fields.')
    setFormError('')
    setLoading(true)
    const res = await postJson<{ reference: string }>('/api/collaboration', values)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setFormError(res.error)
    }
    actions.applyCollaboration(values)
    setReference(res.data.reference)
    toast('Application received.')
    setValues({ ...EMPTY })
  }

  if (reference)
    return (
      <div role="status" className="flex flex-col items-start gap-5">
        <span className="round grid size-14 place-items-center rounded-full bg-accent text-ink">
          <Check className="size-7" aria-hidden />
        </span>
        <p className="display text-[clamp(1.8rem,1.5rem+1.6vw,2.8rem)]">Application received</p>
        <p className="max-w-md text-muted">
          Reference <strong className="font-medium text-ink">{reference}</strong>. The collaboration team reviews applications every second Tuesday and will contact you about a matching
          project.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/dashboard" variant="accent">
            Open dashboard
          </ButtonLink>
          <Button variant="outline" onClick={() => setReference('')}>
            Apply again
          </Button>
        </div>
      </div>
    )

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name}>
          {(p) => <Input {...p} value={values.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />}
        </Field>
        <Field label="Email" error={errors.email}>
          {(p) => <Input {...p} type="email" value={values.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />}
        </Field>
        <Field label="Institution or organisation" error={errors.affiliation}>
          {(p) => <Input {...p} value={values.affiliation} onChange={(e) => set('affiliation', e.target.value)} autoComplete="organization" />}
        </Field>
        <Field label="ORCID iD" error={errors.orcid} hint="Required. Register free at orcid.org.">
          {(p) => <Input {...p} value={values.orcid} onChange={(e) => set('orcid', e.target.value)} placeholder="0000-0002-1825-0097" inputMode="numeric" />}
        </Field>
      </div>
      <fieldset>
        <legend className="mb-1 text-sm font-medium">Where can you contribute?</legend>
        <p className="mb-3 text-[13px] text-muted">These are CRediT contributor roles. Authorship follows from them, not from a fee.</p>
        <div className="flex flex-wrap gap-2">
          {COLLABORATION.roles.map((role) => {
            const on = values.areas.includes(role)
            return (
              <button
                key={role}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(role)}
                className={`round inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors ${on ? 'border-ink bg-ink text-white' : 'border-line-strong bg-card hov:border-ink'}`}
              >
                {role}
              </button>
            )
          })}
        </div>
        {errors.areas && (
          <p role="alert" className="mt-2 text-[13px] text-danger">
            {errors.areas}
          </p>
        )}
      </fieldset>
      <Field label="Describe your contribution" error={errors.contribution} hint={`${values.contribution.trim().length} / 2,000`}>
        {(p) => (
          <Textarea
            {...p}
            rows={5}
            value={values.contribution}
            onChange={(e) => set('contribution', e.target.value)}
            placeholder="Your expertise, datasets, methods or regional access, and what you would actually do on a project."
          />
        )}
      </Field>
      <Checkbox
        label={
          <>
            I have read the authorship policy: contribution is recorded against CRediT roles, and no fee buys a place in an author list. See{' '}
            <Link to="/terms#ethics" className="underline">
              publication ethics
            </Link>
            .
          </>
        }
        checked={values.consent}
        onChange={(e) => set('consent', e.target.checked)}
        error={errors.consent}
      />
      {formError && <FormMessage tone="error">{formError}</FormMessage>}
      <div className="flex items-center justify-end border-t border-line pt-6">
        <Button type="submit" variant="accent" size="lg" loading={loading}>
          Apply to collaborate
        </Button>
      </div>
    </form>
  )
}
