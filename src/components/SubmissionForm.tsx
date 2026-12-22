import { Check, FileText, LoaderCircle, Upload, X } from 'lucide-react'
import { useRef, useState, type DragEvent, type FormEvent } from 'react'
import { Link } from 'react-router'

import { SUBMISSION_CATEGORIES } from '../data'
import { postJson } from '../lib/api'
import { ALLOWED_EXT, MAX_FILE_BYTES, fileProblem, fileSize, storeManuscript, type FileReceipt } from '../lib/files'
import { useSite } from '../lib/store'
import { validateSubmission, type FieldErrors } from '../shared/validation'
import { Badge } from './Bits'
import { Button, ButtonLink } from './Button'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from './Field'
import { useToast } from './Overlay'

const EMPTY = { title: '', authors: '', category: '', abstract: '', keywords: '', doi: '', consent: false }

/** Research submission: metadata, abstract, manuscript upload and integrity consent. */
export function SubmissionForm() {
  const { user, actions } = useSite()
  const toast = useToast()
  const [values, setValues] = useState({ ...EMPTY, authors: user?.name ?? '' })
  const [file, setFile] = useState<File | null>(null)
  const [receipt, setReceipt] = useState<FileReceipt | null>(null)
  const [fileError, setFileError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState<{ ref: string; title: string } | null>(null)
  const input = useRef<HTMLInputElement>(null)

  const set = <K extends keyof typeof values>(k: K, v: (typeof values)[K]) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }

  const takeFile = async (next: File | undefined) => {
    if (!next) return
    const problem = fileProblem(next)
    if (problem) {
      setFileError(problem)
      setFile(null)
      return
    }
    setFileError('')
    setFile(next)
    setReceipt(null)
    setUploading(true)
    try {
      // The Worker checks the type, size and hash; the local copy stays in this browser.
      const form = new FormData()
      form.append('file', next)
      const [stored] = await Promise.all([
        storeManuscript(next),
        fetch('/api/uploads', { method: 'POST', body: form }).catch(() => null),
      ])
      setReceipt(stored)
    } catch (err) {
      setFileError(err instanceof Error ? err.message : 'The file could not be read.')
      setFile(null)
    } finally {
      setUploading(false)
    }
  }

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    void takeFile(e.dataTransfer.files?.[0])
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = { ...values, fileName: receipt?.name ?? '', fileHash: receipt?.hash ?? '' }
    const local = validateSubmission(payload)
    setErrors(local)
    if (Object.keys(local).length) {
      setFormError('Please check the highlighted fields.')
      return
    }
    if (!user) return setFormError('Sign in to submit research.')
    if (!receipt) return setFormError('Wait for the manuscript upload to finish.')
    setFormError('')
    setLoading(true)
    const [res] = await Promise.all([
      postJson<{ reference: string }>('/api/submissions', payload),
      new Promise((r) => setTimeout(r, 550)),
    ])
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setFormError(res.error)
    }
    const submission = actions.submitResearch({
      title: values.title.trim(),
      authors: values.authors.trim(),
      category: values.category,
      abstract: values.abstract.trim(),
      keywords: values.keywords.trim(),
      doi: values.doi.trim(),
      fileName: receipt.name,
      fileId: receipt.id,
      fileHash: receipt.hash,
      ref: res.data.reference,
    })
    setDone({ ref: submission.ref, title: submission.title })
    toast('Manuscript submitted.')
    setValues({ ...EMPTY, authors: user.name })
    setFile(null)
    setReceipt(null)
  }

  if (done)
    return (
      <div role="status" className="grid gap-5">
        <span className="round grid size-14 place-items-center rounded-full bg-accent text-ink">
          <Check className="size-7" aria-hidden />
        </span>
        <p className="display text-[clamp(2rem,1.6rem+2vw,3.4rem)]">Manuscript received</p>
        <p className="max-w-lg text-muted">
          <strong className="font-medium text-ink">{done.title}</strong> is in screening. Reference <strong className="font-medium text-ink">{done.ref}</strong>. You will get an email when an editor is
          assigned.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/dashboard" variant="accent">
            Open author dashboard
          </ButtonLink>
          <Button variant="outline" onClick={() => setDone(null)}>
            Submit another paper
          </Button>
        </div>
      </div>
    )

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Research title" error={errors.title} className="sm:col-span-2">
          {(p) => <Input {...p} value={values.title} onChange={(e) => set('title', e.target.value)} placeholder="Full title of the manuscript" />}
        </Field>
        <Field label="Authors" error={errors.authors} hint="Separate with commas, in order." className="sm:col-span-2">
          {(p) => <Input {...p} value={values.authors} onChange={(e) => set('authors', e.target.value)} placeholder="N. Mokoena, T. Dlamini, J. Ferreira" />}
        </Field>
        <Field label="Research category" error={errors.category}>
          {(p) => (
            <Select {...p} value={values.category} onChange={(e) => set('category', e.target.value)}>
              <option value="">Choose a category</option>
              {SUBMISSION_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="DOI" optional error={errors.doi} hint="Leave empty if not yet registered.">
          {(p) => <Input {...p} value={values.doi} onChange={(e) => set('doi', e.target.value)} placeholder="10.1234/abcde" />}
        </Field>
        <Field label="Abstract" error={errors.abstract} hint={`${values.abstract.trim().length} / 2,500`} className="sm:col-span-2">
          {(p) => <Textarea {...p} rows={7} value={values.abstract} onChange={(e) => set('abstract', e.target.value)} placeholder="Aim, method, main finding and what it adds." />}
        </Field>
        <Field label="Keywords" optional error={errors.keywords} className="sm:col-span-2">
          {(p) => <Input {...p} value={values.keywords} onChange={(e) => set('keywords', e.target.value)} placeholder="citation context, epidemiology, index coverage" />}
        </Field>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Manuscript</p>
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`round rounded-[var(--radius-control)] border border-dashed p-6 text-center transition-colors ${dragging ? 'border-ink bg-accent/20' : 'border-line-strong bg-soft'} ${fileError ? 'border-danger' : ''}`}
        >
          <input
            ref={input}
            type="file"
            accept={ALLOWED_EXT.join(',')}
            className="sr-only"
            onChange={(e) => void takeFile(e.target.files?.[0])}
            aria-label="Manuscript file"
          />
          {!file ? (
            <>
              <Upload className="mx-auto size-6 text-muted" aria-hidden />
              <p className="mt-3 text-[15px]">
                Drop your manuscript here, or{' '}
                <button type="button" className="font-medium underline" onClick={() => input.current?.click()}>
                  choose a file
                </button>
              </p>
              <p className="mt-1 text-[13px] text-muted">PDF, DOC or DOCX. Up to 10 MB.</p>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3 text-left">
              <FileText className="size-5 shrink-0" aria-hidden />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-medium">{file.name}</p>
                <p className="text-[13px] text-muted">
                  {fileSize(file.size)} ·{' '}
                  {uploading ? (
                    <span className="inline-flex items-center gap-1">
                      <LoaderCircle className="size-3 animate-spin" aria-hidden /> checking
                    </span>
                  ) : receipt ? (
                    `verified, sha256 ${receipt.hash.slice(0, 10)}…`
                  ) : (
                    'not verified'
                  )}
                </p>
              </div>
              <Badge tone={receipt ? 'success' : 'outline'}>{receipt ? 'Verified' : 'Checking'}</Badge>
              <button
                type="button"
                aria-label="Remove file"
                onClick={() => {
                  setFile(null)
                  setReceipt(null)
                  if (input.current) input.current.value = ''
                }}
                className="round grid size-8 place-items-center rounded-full border border-line-strong hov:border-ink"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
          )}
        </div>
        {fileError && (
          <p role="alert" className="mt-2 text-[13px] text-danger">
            {fileError}
          </p>
        )}
        {file && !fileError && <p className="mt-2 text-[13px] text-muted">A copy stays in this browser so you can download it from your dashboard.</p>}
        {errors.fileName && (
          <p role="alert" className="mt-2 text-[13px] text-danger">
            {errors.fileName}
          </p>
        )}
        <p className="mt-1 text-[13px] text-muted">Maximum {fileSize(MAX_FILE_BYTES)}.</p>
      </div>

      <Checkbox
        label="This manuscript is my own work, it is not under review elsewhere, and every reference has been checked against its source."
        checked={values.consent}
        onChange={(e) => set('consent', e.target.checked)}
        error={errors.consent}
      />
      <p className="text-[13px] text-muted">
        Submissions are screened for scope, integrity and reference accuracy. Read the{' '}
        <Link to="/terms#ethics" className="underline">
          publication ethics policy
        </Link>
        .
      </p>
      {formError && <FormMessage tone="error">{formError}</FormMessage>}
      <div className="flex items-center justify-end border-t border-line pt-6">
        <Button type="submit" variant="accent" size="lg" loading={loading} disabled={uploading}>
          Submit manuscript
        </Button>
      </div>
    </form>
  )
}
