import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'

import { DEMO } from '../lib/store'
import { useSite } from '../lib/store'
import { validateAuth, type FieldErrors } from '../shared/validation'
import { Logo } from './Bits'
import { Button } from './Button'
import { Checkbox, Field, FormMessage, Input } from './Field'
import { useToast } from './Overlay'

/** Sign in or create an author account. */
export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const { actions } = useSite()
  const toast = useToast()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') ?? '/dashboard'
  const [values, setValues] = useState({ name: '', email: '', password: '', affiliation: '', orcid: '', terms: false })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = <K extends keyof typeof values>(k: K, v: (typeof values)[K]) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const local = validateAuth(mode, values)
    setErrors(local)
    if (Object.keys(local).length) return setFormError('Please check the highlighted fields.')
    setFormError('')
    setLoading(true)
    const res = mode === 'login' ? await actions.signIn(values.email, values.password) : await actions.signUp(values)
    setLoading(false)
    if (!res.ok) return setFormError(res.error ?? 'That did not work. Try again.')
    toast(mode === 'login' ? 'Signed in.' : 'Account created.')
    navigate(next, { replace: true })
  }

  const quickFill = (email: string) => {
    setValues((s) => ({ ...s, email, password: DEMO.password }))
    setErrors({})
    setFormError('')
  }

  return (
    <div className="grid gap-8">
      <div className="flex items-center justify-between">
        <Logo />
        <p className="caps text-muted">{mode === 'login' ? 'Sign in' : 'Create account'}</p>
      </div>
      <div>
        <h1 className="display text-[clamp(2.2rem,1.6rem+3vw,3.6rem)] leading-[0.9]">
          {mode === 'login' ? (
            <>
              Welcome
              <br />
              <span className="serif text-[1.05em] normal-case">back</span>
            </>
          ) : (
            <>
              Join the
              <br />
              <span className="serif text-[1.05em] normal-case">network</span>
            </>
          )}
        </h1>
        <p className="mt-3 max-w-sm text-[15px] text-muted">
          {mode === 'login' ? 'Sign in to submit research, follow citation requests and download reports.' : 'An author account lets you submit manuscripts, request citation work and track every decision.'}
        </p>
      </div>
      <form onSubmit={submit} noValidate className="grid gap-5">
        {mode === 'register' && (
          <>
            <Field label="Full name" error={errors.name}>
              {(p) => <Input {...p} value={values.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />}
            </Field>
            <Field label="Institution or organisation" error={errors.affiliation}>
              {(p) => <Input {...p} value={values.affiliation} onChange={(e) => set('affiliation', e.target.value)} autoComplete="organization" />}
            </Field>
          </>
        )}
        <Field label="Email" error={errors.email}>
          {(p) => <Input {...p} type="email" value={values.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />}
        </Field>
        <Field label="Password" error={errors.password} hint={mode === 'register' ? 'At least 8 characters.' : undefined}>
          {(p) => (
            <Input
              {...p}
              type="password"
              value={values.password}
              onChange={(e) => set('password', e.target.value)}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          )}
        </Field>
        {mode === 'register' && (
          <>
            <Field label="ORCID iD" optional hint="You can add this later in your profile.">
              {(p) => <Input {...p} value={values.orcid} onChange={(e) => set('orcid', e.target.value)} placeholder="0000-0002-1825-0097" />}
            </Field>
            <Checkbox
              label={
                <>
                  I accept the <Link to="/terms" className="underline">terms</Link> and the <Link to="/privacy" className="underline">privacy policy</Link>, including the integrity rules on citations and
                  authorship.
                </>
              }
              checked={values.terms}
              onChange={(e) => set('terms', e.target.checked)}
              error={errors.terms}
            />
          </>
        )}
        {formError && <FormMessage tone="error">{formError}</FormMessage>}
        <Button type="submit" variant="accent" size="lg" loading={loading} className="w-full">
          {mode === 'login' ? 'Sign in' : 'Create author account'}
        </Button>
      </form>
      <p className="text-sm text-muted">
        {mode === 'login' ? (
          <>
            No account yet?{' '}
            <Link to="/register" className="font-medium text-ink underline">
              Create one
            </Link>
          </>
        ) : (
          <>
            Already registered?{' '}
            <Link to="/login" className="font-medium text-ink underline">
              Sign in
            </Link>
          </>
        )}
      </p>
      {mode === 'login' && (
        <div className="rounded-[var(--radius-control)] border border-line bg-soft p-4">
          <p className="caps mb-2 text-muted">Demo access</p>
          <p className="text-[13px] text-muted">Password for all three accounts: {DEMO.password}</p>
          <ul className="mt-2 grid gap-1">
            {DEMO.accounts.map((a) => (
              <li key={a.email}>
                <button type="button" onClick={() => quickFill(a.email)} className="text-[13px] text-ink underline underline-offset-2 hov:text-accent-deep">
                  {a.role}: {a.email}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
