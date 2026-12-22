import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { CONTACT } from '../data'
import { postJson } from '../lib/api'
import { useSite } from '../lib/store'
import { validateContact, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Stepper } from './Content'
import { ChoiceGroup, Field, FormMessage, Input, Select, Textarea } from './Field'
import { useToast } from './Overlay'

type Values = { type: string; message: string; budget: string; institution: string; name: string; email: string }

/** The three-step enquiry form, posting to /api/contact. */
export function ContactForm() {
  const [params] = useSearchParams()
  const { user, actions } = useSite()
  const toast = useToast()
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<Values>({
    type: params.get('type') && (CONTACT.inquiryTypes as readonly string[]).includes(params.get('type')!) ? params.get('type')! : CONTACT.inquiryTypes[0],
    message: params.get('service') ? `I would like to discuss ${params.get('service')}. ` : '',
    budget: '',
    institution: user?.affiliation ?? '',
    name: user?.name ?? '',
    email: user?.email ?? '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState<string | null>(null)
  const top = useRef<HTMLDivElement>(null)

  const set = <K extends keyof Values>(k: K, v: Values[K]) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }

  const stepErrors = (n: number) => {
    const all = validateContact({ ...values, budget: values.budget || 'Not sure yet' })
    if (n === 0) return Object.fromEntries(Object.entries(all).filter(([k]) => k === 'type' || k === 'message'))
    if (n === 1) return Object.fromEntries(Object.entries(all).filter(([k]) => k === 'institution'))
    return Object.fromEntries(Object.entries(all).filter(([k]) => k === 'name' || k === 'email'))
  }

  const goTo = (n: number) => {
    setStep(n)
    setFormError('')
    requestAnimationFrame(() => top.current?.focus({ preventScroll: false }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const local = stepErrors(step)
    setErrors(local)
    if (Object.keys(local).length) return setFormError('Please check the highlighted fields.')
    if (step < 2) return goTo(step + 1)
    const all = validateContact(values)
    if (Object.keys(all).length) {
      setErrors(all)
      return setFormError('Some earlier answers need a look.')
    }
    setLoading(true)
    const res = await postJson<{ reference: string }>('/api/contact', values)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setFormError(res.error)
    }
    actions.sendMessage(values)
    setReference(res.data.reference)
    toast('Message sent. We reply within two working days.')
  }

  if (reference)
    return (
      <div role="status" className="flex flex-col items-start gap-5 py-6">
        <span className="round grid size-14 place-items-center rounded-full bg-accent text-ink">
          <Check className="size-7" aria-hidden />
        </span>
        <p className="display text-[clamp(2rem,1.6rem+2vw,3.4rem)]">Message received</p>
        <p className="max-w-md text-muted">
          Your reference is <strong className="font-medium text-ink">{reference}</strong>. An editorial lead will reply to {values.email} within two working days.
        </p>
        <Button variant="outline" onClick={() => setReference(null)}>
          Send another message
        </Button>
      </div>
    )

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8">
      <Stepper steps={CONTACT.steps} current={step} />
      <div ref={top} tabIndex={-1} className="focus:outline-none">
        <h2 className="display text-[clamp(1.7rem,1.4rem+1.4vw,2.6rem)] leading-[0.95]">{CONTACT.steps[step]}</h2>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-7"
        >
          {step === 0 && (
            <>
              <Field label="What is this about?" error={errors.type}>
                {(p) => (
                  <Select {...p} value={values.type} onChange={(e) => set('type', e.target.value)}>
                    {CONTACT.inquiryTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Your message" error={errors.message} hint={`${values.message.trim().length} / 3,000`}>
                {(p) => (
                  <Textarea
                    {...p}
                    rows={6}
                    value={values.message}
                    onChange={(e) => set('message', e.target.value)}
                    placeholder="Tell us about the paper, the citation question or the project. Include a DOI if you have one."
                  />
                )}
              </Field>
            </>
          )}
          {step === 1 && (
            <>
              <ChoiceGroup legend="Rough budget" hint="Optional. It helps us propose the right scope." type="radio" name="budget" options={CONTACT.budgets} value={values.budget} onChange={(v) => set('budget', v as string)} />
              <Field label="Institution or organisation" optional error={errors.institution}>
                {(p) => <Input {...p} value={values.institution} onChange={(e) => set('institution', e.target.value)} autoComplete="organization" />}
              </Field>
            </>
          )}
          {step === 2 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" error={errors.name}>
                {(p) => <Input {...p} autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} />}
              </Field>
              <Field label="Email" error={errors.email}>
                {(p) => <Input {...p} type="email" autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} />}
              </Field>
              <p className="text-[13px] text-muted sm:col-span-2">
                We use your details only to answer this enquiry. See the <a href="/privacy" className="underline">privacy policy</a>.
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      {formError && <FormMessage tone="error">{formError}</FormMessage>}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        {step > 0 ? (
          <Button variant="ghost" icon={<ArrowLeft className="size-4" />} onClick={() => goTo(step - 1)}>
            Back
          </Button>
        ) : (
          <p className="text-[13px] text-muted">No account needed to ask a question.</p>
        )}
        <Button type="submit" variant={step === 2 ? 'accent' : 'solid'} size="lg" loading={loading} iconRight={<ArrowRight className="size-5" />}>
          {step === 2 ? 'Send message' : 'Continue'}
        </Button>
      </div>
    </form>
  )
}
