import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { PUBLICATIONS, type Publication } from '../data'
import { KEYS, readJson, writeJson } from './storage'

/*
  CITENOVA's records live in this browser (localStorage), so the whole product
  works without a database: accounts, submissions, citation requests, orders
  and collaboration applications. Every write is also validated by the Worker
  routes in src/worker/index.ts. To run this for real, replace this module with
  calls to your database; the shape of the data is what matters.
*/

export type Role = 'author' | 'editor' | 'admin'
export type User = {
  id: string
  name: string
  email: string
  affiliation: string
  orcid?: string
  role: Role
  password?: string
  passwordHash?: string
  createdAt: string
}

export type SubmissionStatus = 'submitted' | 'screening' | 'in_review' | 'revision' | 'accepted' | 'published' | 'rejected'

export type Submission = {
  id: string
  ref: string
  authorId: string
  title: string
  authors: string
  category: string
  abstract: string
  keywords: string
  doi: string
  fileName: string
  fileId: string
  fileHash: string
  status: SubmissionStatus
  createdAt: string
  updatedAt: string
  events: { at: string; note: string; by: string }[]
}

export type CitationRequest = {
  id: string
  ref: string
  userId?: string
  name: string
  email: string
  institution: string
  publicationTitle: string
  doi: string
  services: string[]
  notes: string
  status: 'new' | 'in_progress' | 'delivered'
  createdAt: string
}

export type Order = {
  id: string
  ref: string
  userId?: string
  packageId: string
  service: string
  name: string
  price: number
  method: 'card' | 'invoice'
  status: 'pending' | 'paid'
  email: string
  institution: string
  poNumber: string
  createdAt: string
  paidAt?: string
}

export type CollaborationApplication = {
  id: string
  ref: string
  userId?: string
  name: string
  email: string
  affiliation: string
  orcid: string
  areas: string[]
  contribution: string
  status: 'received' | 'shortlisted' | 'matched' | 'declined'
  createdAt: string
}

export type ContactMessage = {
  id: string
  ref: string
  type: string
  name: string
  email: string
  institution: string
  message: string
  status: 'new' | 'read' | 'answered'
  createdAt: string
}

export type Db = {
  users: User[]
  submissions: Submission[]
  citations: CitationRequest[]
  orders: Order[]
  collaborations: CollaborationApplication[]
  messages: ContactMessage[]
}

const now = () => new Date().toISOString()
const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toISOString()

async function hashPassword(password: string) {
  const data = new TextEncoder().encode(`citenova::${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export const DEMO = {
  password: 'CiteNova2026',
  accounts: [
    { role: 'Author', email: 'author@citenova.org' },
    { role: 'Editor', email: 'editor@citenova.org' },
    { role: 'Admin', email: 'admin@citenova.org' },
  ],
}

function seed(): Db {
  const users: User[] = [
    { id: 'u-author', name: 'Dr. Naledi Mokoena', email: 'author@citenova.org', affiliation: 'University of Cape Town', orcid: '0000-0002-1825-0097', role: 'author', password: DEMO.password, createdAt: daysAgo(240) },
    { id: 'u-editor', name: 'Sofia Marchetti', email: 'editor@citenova.org', affiliation: 'CITENOVA Press', role: 'editor', password: DEMO.password, createdAt: daysAgo(400) },
    { id: 'u-admin', name: 'Dr. Amara Okonkwo', email: 'admin@citenova.org', affiliation: 'CITENOVA', role: 'admin', password: DEMO.password, createdAt: daysAgo(900) },
  ]
  const submissions: Submission[] = [
    {
      id: 's-1',
      ref: 'CNS-4821',
      authorId: 'u-author',
      title: 'Heat, Housing and Health: A Neighbourhood-Level Cohort Study in Three South African Cities',
      authors: 'N. Mokoena, T. Dlamini, J. Ferreira',
      category: 'Research Analytics',
      abstract:
        'This cohort study follows 14,200 households across three cities over 36 months, linking indoor temperature records to respiratory and cardiovascular admissions. We report effect sizes by housing typology and discuss implications for municipal heat-action plans.',
      keywords: 'urban heat, housing, public health, cohort',
      doi: '',
      fileName: 'mokoena-heat-housing.pdf',
      fileId: 'MS-DEMO0000001',
      fileHash: '9f2c',
      status: 'in_review',
      createdAt: daysAgo(38),
      updatedAt: daysAgo(9),
      events: [
        { at: daysAgo(38), note: 'Manuscript submitted.', by: 'Author' },
        { at: daysAgo(31), note: 'Screening complete. Scope and integrity checks passed.', by: 'Sofia Marchetti' },
        { at: daysAgo(9), note: 'Assigned to two reviewers; reports expected within 21 days.', by: 'Sofia Marchetti' },
      ],
    },
    {
      id: 's-2',
      ref: 'CNS-4790',
      authorId: 'u-author',
      title: 'Citation Practice in African Epidemiology Journals: A Five-Year Context Analysis',
      authors: 'N. Mokoena, Y. Al-Hassan',
      category: 'Citation Science',
      abstract:
        'We coded 6,100 citing sentences in five regional epidemiology journals to measure citation context and self-citation patterns, and to test whether index coverage predicts citation diversity.',
      keywords: 'citation context, epidemiology, index coverage',
      doi: '10.55421/cn.2026.0401',
      fileName: 'mokoena-citation-practice.pdf',
      fileId: 'MS-DEMO0000002',
      fileHash: 'a71b',
      status: 'published',
      createdAt: daysAgo(150),
      updatedAt: daysAgo(40),
      events: [
        { at: daysAgo(150), note: 'Manuscript submitted.', by: 'Author' },
        { at: daysAgo(120), note: 'Peer review complete; minor revision requested.', by: 'Sofia Marchetti' },
        { at: daysAgo(60), note: 'Revision accepted.', by: 'Sofia Marchetti' },
        { at: daysAgo(40), note: 'Published with DOI 10.55421/cn.2026.0401.', by: 'Editorial' },
      ],
    },
    {
      id: 's-3',
      ref: 'CNS-4762',
      authorId: 'u-author',
      title: 'Remote Supervision and Doctoral Completion: Evidence from Four Universities',
      authors: 'N. Mokoena, S. Adeyemi',
      category: 'Research Policy',
      abstract:
        'Using administrative records from four universities, we examine how remote supervision changed doctoral completion times between 2020 and 2025, controlling for discipline and funding status.',
      keywords: 'doctoral education, supervision, completion',
      doi: '',
      fileName: 'mokoena-supervision.pdf',
      fileId: 'MS-DEMO0000003',
      fileHash: '3c9d',
      status: 'revision',
      createdAt: daysAgo(92),
      updatedAt: daysAgo(17),
      events: [
        { at: daysAgo(92), note: 'Manuscript submitted.', by: 'Author' },
        { at: daysAgo(74), note: 'Screening complete.', by: 'Editorial' },
        { at: daysAgo(17), note: 'Major revision requested: add a discipline-level breakdown.', by: 'Sofia Marchetti' },
      ],
    },
  ]
  const citations: CitationRequest[] = [
    { id: 'c-1', ref: 'CNC-2291', userId: 'u-author', name: 'Dr. Naledi Mokoena', email: 'author@citenova.org', institution: 'University of Cape Town', publicationTitle: 'Citation Practice in African Epidemiology Journals', doi: '10.55421/cn.2026.0401', services: ['Citation Analysis', 'Citation Tracking'], notes: 'We want to know which indexes cover the paper and who is citing it outside the region.', status: 'in_progress', createdAt: daysAgo(22) },
    { id: 'c-2', ref: 'CNC-2268', userId: 'u-author', name: 'Dr. Naledi Mokoena', email: 'author@citenova.org', institution: 'University of Cape Town', publicationTitle: 'Heat, Housing and Health', doi: '', services: ['Academic Reference Verification'], notes: 'Reference list needs checking before submission. 68 references, mixed styles.', status: 'delivered', createdAt: daysAgo(58) },
  ]
  const orders: Order[] = [
    { id: 'o-1', ref: 'CNO-1187', userId: 'u-author', packageId: 'analysis', service: 'Citation Analysis', name: 'Citation Analysis', price: 480, method: 'invoice', status: 'paid', email: 'author@citenova.org', institution: 'University of Cape Town', poNumber: 'UCT-PO-55021', createdAt: daysAgo(24), paidAt: daysAgo(19) },
    { id: 'o-2', ref: 'CNO-1154', userId: 'u-author', packageId: 'audit', service: 'Academic Reference Verification', name: 'Reference Audit', price: 240, method: 'card', status: 'paid', email: 'author@citenova.org', institution: 'University of Cape Town', poNumber: '', createdAt: daysAgo(60), paidAt: daysAgo(60) },
  ]
  const collaborations: CollaborationApplication[] = [
    { id: 'k-1', ref: 'CNL-0873', userId: 'u-author', name: 'Dr. Naledi Mokoena', email: 'author@citenova.org', affiliation: 'University of Cape Town', orcid: '0000-0002-1825-0097', areas: ['Study design', 'Formal analysis'], contribution: 'Cohort design and statistical analysis for the urban heat study, with access to three city-level datasets.', status: 'shortlisted', createdAt: daysAgo(12) },
  ]
  const messages: ContactMessage[] = [
    { id: 'm-1', ref: 'CNQ-6612', type: 'Citation analysis', name: 'Prof. Tomás Herrera', email: 't.herrera@uchile.cl', institution: 'Universidad de Chile', message: 'We are preparing a funding renewal and need a citation profile for the whole department, not just single papers.', status: 'answered', createdAt: daysAgo(20) },
  ]
  return { users, submissions, citations, orders, collaborations, messages }
}

type Actions = {
  signUp: (input: { name: string; email: string; password: string; affiliation: string; orcid?: string }) => Promise<{ ok: boolean; error?: string }>
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  signOut: () => void
  updateProfile: (patch: Partial<Pick<User, 'name' | 'affiliation' | 'orcid'>>) => void
  submitResearch: (input: Omit<Submission, 'id' | 'ref' | 'authorId' | 'status' | 'createdAt' | 'updatedAt' | 'events'> & { ref?: string }) => Submission
  requestCitation: (input: Omit<CitationRequest, 'id' | 'ref' | 'status' | 'createdAt' | 'userId'>) => CitationRequest
  createOrder: (input: Omit<Order, 'id' | 'ref' | 'status' | 'createdAt' | 'userId'>) => Order
  payOrder: (orderId: string) => void
  applyCollaboration: (input: Omit<CollaborationApplication, 'id' | 'ref' | 'status' | 'createdAt' | 'userId'>) => CollaborationApplication
  sendMessage: (input: Omit<ContactMessage, 'id' | 'ref' | 'status' | 'createdAt'>) => ContactMessage
  setSubmissionStatus: (submissionId: string, status: SubmissionStatus, note: string) => void
  setCollaborationStatus: (id: string, status: CollaborationApplication['status']) => void
  setCitationStatus: (id: string, status: CitationRequest['status']) => void
  setRole: (userId: string, role: Role) => void
  resetDemo: () => void
}

type Store = {
  db: Db
  user: User | null
  isStaff: boolean
  publications: Publication[]
  actions: Actions
}

const Ctx = createContext<Store | null>(null)

export function SiteProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<Db>(() => readJson<Db>(KEYS.database, seed()))
  const [userId, setUserId] = useState<string | null>(() => readJson<string | null>(KEYS.session, null))

  useEffect(() => writeJson(KEYS.database, db), [db])
  useEffect(() => writeJson(KEYS.session, userId), [userId])

  // Demo accounts ship with a readable password; hash them on first load.
  useEffect(() => {
    const plain = db.users.filter((u) => u.password && !u.passwordHash)
    if (!plain.length) return
    let cancelled = false
    Promise.all(plain.map(async (u) => ({ id: u.id, passwordHash: await hashPassword(u.password!) }))).then((hashes) => {
      if (cancelled) return
      setDb((d) => ({
        ...d,
        users: d.users.map((u) => {
          const h = hashes.find((x) => x.id === u.id)
          return h ? { ...u, passwordHash: h.passwordHash, password: undefined } : u
        }),
      }))
    })
    return () => {
      cancelled = true
    }
    // Run once for the seed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const user = db.users.find((u) => u.id === userId) ?? null

  const signUp = useCallback<Actions['signUp']>(
    async (input) => {
      const email = input.email.trim().toLowerCase()
      if (db.users.some((u) => u.email.toLowerCase() === email)) {
        return { ok: false, error: 'An account with this email already exists. Sign in instead.' }
      }
      const passwordHash = await hashPassword(input.password)
      const newUser: User = {
        id: `u-${Math.random().toString(36).slice(2, 9)}`,
        name: input.name.trim(),
        email,
        affiliation: input.affiliation.trim(),
        orcid: input.orcid?.trim() || undefined,
        role: 'author',
        passwordHash,
        createdAt: now(),
      }
      setDb((d) => ({ ...d, users: [...d.users, newUser] }))
      setUserId(newUser.id)
      return { ok: true }
    },
    [db.users],
  )

  const signIn = useCallback<Actions['signIn']>(async (email, password) => {
    const target = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!target) return { ok: false, error: 'No account found for that email.' }
    const hash = await hashPassword(password)
    const stored = target.passwordHash ?? (target.password ? await hashPassword(target.password) : '')
    if (hash !== stored) return { ok: false, error: 'That password is not correct.' }
    if (!target.passwordHash) {
      setDb((d) => ({ ...d, users: d.users.map((u) => (u.id === target.id ? { ...u, passwordHash: hash, password: undefined } : u)) }))
    }
    setUserId(target.id)
    return { ok: true }
  }, [db.users])

  const signOut = useCallback(() => setUserId(null), [])

  const updateProfile = useCallback<Actions['updateProfile']>(
    (patch) => {
      if (!userId) return
      setDb((d) => ({ ...d, users: d.users.map((u) => (u.id === userId ? { ...u, ...patch } : u)) }))
    },
    [userId],
  )

  const submitResearch = useCallback<Actions['submitResearch']>(
    (input) => {
      const submission: Submission = {
        ...input,
        id: `s-${Math.random().toString(36).slice(2, 9)}`,
        ref: input.ref ?? `CNS-${Math.floor(1000 + Math.random() * 9000)}`,
        authorId: userId ?? 'u-guest',
        status: 'submitted',
        createdAt: now(),
        updatedAt: now(),
        events: [{ at: now(), note: 'Manuscript submitted and queued for screening.', by: 'Author' }],
      }
      setDb((d) => ({ ...d, submissions: [submission, ...d.submissions] }))
      return submission
    },
    [userId],
  )

  const requestCitation = useCallback<Actions['requestCitation']>(
    (input) => {
      const request: CitationRequest = {
        ...input,
        id: `c-${Math.random().toString(36).slice(2, 9)}`,
        ref: `CNC-${Math.floor(1000 + Math.random() * 9000)}`,
        userId: userId ?? undefined,
        status: 'new',
        createdAt: now(),
      }
      setDb((d) => ({ ...d, citations: [request, ...d.citations] }))
      return request
    },
    [userId],
  )

  const createOrder = useCallback<Actions['createOrder']>(
    (input) => {
      const order: Order = {
        ...input,
        id: `o-${Math.random().toString(36).slice(2, 9)}`,
        ref: `CNO-${Math.floor(1000 + Math.random() * 9000)}`,
        userId: userId ?? undefined,
        status: 'pending',
        createdAt: now(),
      }
      setDb((d) => ({ ...d, orders: [order, ...d.orders] }))
      return order
    },
    [userId],
  )

  const payOrder = useCallback<Actions['payOrder']>((orderId) => {
    setDb((d) => ({ ...d, orders: d.orders.map((o) => (o.id === orderId ? { ...o, status: 'paid', paidAt: now() } : o)) }))
  }, [])

  const applyCollaboration = useCallback<Actions['applyCollaboration']>(
    (input) => {
      const application: CollaborationApplication = {
        ...input,
        id: `k-${Math.random().toString(36).slice(2, 9)}`,
        ref: `CNL-${Math.floor(1000 + Math.random() * 9000)}`,
        userId: userId ?? undefined,
        status: 'received',
        createdAt: now(),
      }
      setDb((d) => ({ ...d, collaborations: [application, ...d.collaborations] }))
      return application
    },
    [userId],
  )

  const sendMessage = useCallback<Actions['sendMessage']>((input) => {
    const message: ContactMessage = {
      ...input,
      id: `m-${Math.random().toString(36).slice(2, 9)}`,
      ref: `CNQ-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'new',
      createdAt: now(),
    }
    setDb((d) => ({ ...d, messages: [message, ...d.messages] }))
    return message
  }, [])

  const setSubmissionStatus = useCallback<Actions['setSubmissionStatus']>((submissionId, status, note) => {
    setDb((d) => ({
      ...d,
      submissions: d.submissions.map((s) =>
        s.id === submissionId ? { ...s, status, updatedAt: now(), events: [...s.events, { at: now(), note: note || `Status set to ${status}.`, by: 'Editorial' }] } : s,
      ),
    }))
  }, [])

  const setCollaborationStatus = useCallback<Actions['setCollaborationStatus']>((cid, status) => {
    setDb((d) => ({ ...d, collaborations: d.collaborations.map((k) => (k.id === cid ? { ...k, status } : k)) }))
  }, [])

  const setCitationStatus = useCallback<Actions['setCitationStatus']>((cid, status) => {
    setDb((d) => ({ ...d, citations: d.citations.map((c) => (c.id === cid ? { ...c, status } : c)) }))
  }, [])

  const setRole = useCallback<Actions['setRole']>((uid, role) => {
    setDb((d) => ({ ...d, users: d.users.map((u) => (u.id === uid ? { ...u, role } : u)) }))
  }, [])

  const resetDemo = useCallback(() => {
    const fresh = seed()
    setDb(fresh)
    setUserId(null)
  }, [])

  // Published submissions join the public library.
  const publications = useMemo<Publication[]>(() => {
    const published = db.submissions
      .filter((s) => s.status === 'published')
      .map<Publication>((s) => ({
        slug: s.id,
        title: s.title,
        authors: s.authors.split(',').map((a) => a.trim()).filter(Boolean),
        category: s.category,
        abstract: s.abstract,
        published: s.updatedAt.slice(0, 10),
        doi: s.doi || 'Pending registration',
        journal: 'CITENOVA Journal of Scholarly Research',
        volume: '1(1)',
        pages: '1–24',
        citations: 0,
        license: 'CC BY 4.0',
        keywords: s.keywords.split(',').map((k) => k.trim()).filter(Boolean),
        references: [],
        cover: 1,
      }))
    const seedSlugs = new Set(PUBLICATIONS.map((p) => p.slug))
    return [...published.filter((p) => !seedSlugs.has(p.slug)), ...PUBLICATIONS]
  }, [db.submissions])

  const actions = useMemo<Actions>(
    () => ({ signUp, signIn, signOut, updateProfile, submitResearch, requestCitation, createOrder, payOrder, applyCollaboration, sendMessage, setSubmissionStatus, setCollaborationStatus, setCitationStatus, setRole, resetDemo }),
    [signUp, signIn, signOut, updateProfile, submitResearch, requestCitation, createOrder, payOrder, applyCollaboration, sendMessage, setSubmissionStatus, setCollaborationStatus, setCitationStatus, setRole, resetDemo],
  )

  const value = useMemo<Store>(() => ({ db, user, isStaff: user?.role === 'editor' || user?.role === 'admin', publications, actions }), [db, user, publications, actions])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useSite() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useSite must be used inside SiteProvider')
  return ctx
}

export const money = (n: number) => `£${n.toLocaleString('en-GB')}`
export const shortDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export const longDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
