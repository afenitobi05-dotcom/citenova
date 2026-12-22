// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
import { COLLABORATION, CONTACT, PACKAGES, PUBLICATION_CATEGORIES, SERVICES } from '../data'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ORCID = /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/
const DOI = /^10\.\d{4,9}\/\S+$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const list = (v: unknown) => (Array.isArray(v) ? v.map((x) => String(x)) : [])

function person(input: Record<string, unknown>, errors: FieldErrors) {
  const name = str(input.name)
  if (name.length < 2) errors.name = 'Enter your name.'
  else if (name.length > 120) errors.name = 'Keep your name under 120 characters.'
  const email = str(input.email)
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address.'
  else if (email.length > 200) errors.email = 'That email address is too long.'
}

const optionalDoi = (v: unknown, key: string, errors: FieldErrors) => {
  const doi = str(v)
  if (doi && !DOI.test(doi)) errors[key] = 'Enter a DOI in the form 10.1234/abcde.'
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Enter a valid email address.' }
}

export function validateContact(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (!(CONTACT.inquiryTypes as readonly string[]).includes(str(input.type))) errors.type = 'Choose what this is about.'
  person(input, errors)
  const message = str(input.message)
  if (message.length < 30) errors.message = 'Add a little more detail (at least 30 characters).'
  else if (message.length > 3000) errors.message = 'Keep it under 3,000 characters.'
  if (str(input.institution).length > 160) errors.institution = 'Keep it under 160 characters.'
  return errors
}

export type SubmissionInput = {
  title: string
  authors: string
  category: string
  abstract: string
  keywords: string
  doi: string
  fileName: string
  fileHash: string
  consent: boolean
}

export function validateSubmission(input: Record<string, unknown>, forUpload = false): FieldErrors {
  const errors: FieldErrors = {}
  const title = str(input.title)
  if (title.length < 8) errors.title = 'Enter the research title (at least 8 characters).'
  else if (title.length > 240) errors.title = 'Keep the title under 240 characters.'
  const authors = str(input.authors)
  if (authors.length < 3) errors.authors = 'List the authors, separated by commas.'
  else if (authors.length > 400) errors.authors = 'Keep the author list under 400 characters.'
  if (!(PUBLICATION_CATEGORIES as readonly string[]).includes(str(input.category))) errors.category = 'Choose a research category.'
  const abstract = str(input.abstract)
  if (abstract.length < 120) errors.abstract = 'The abstract needs at least 120 characters.'
  else if (abstract.length > 2500) errors.abstract = 'Keep the abstract under 2,500 characters.'
  optionalDoi(input.doi, 'doi', errors)
  const keywords = str(input.keywords)
  if (keywords.length > 200) errors.keywords = 'Keep keywords under 200 characters.'
  if (!forUpload && !str(input.fileName)) errors.fileName = 'Attach your manuscript (PDF or Word, up to 10 MB).'
  if (!forUpload && input.consent !== true) errors.consent = 'Please confirm the manuscript is your work and the citations are authentic.'
  return errors
}

export type CitationInput = {
  publicationTitle: string
  doi: string
  services: string[]
  notes: string
  name: string
  email: string
  institution: string
}

const CITATION_SERVICES = SERVICES.map((s) => s.title)

export function validateCitation(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const title = str(input.publicationTitle)
  if (title.length < 5) errors.publicationTitle = 'Enter the paper or project title.'
  else if (title.length > 300) errors.publicationTitle = 'Keep the title under 300 characters.'
  optionalDoi(input.doi, 'doi', errors)
  const services = list(input.services)
  if (!services.length) errors.services = 'Choose at least one service.'
  else if (services.some((s) => !CITATION_SERVICES.includes(s))) errors.services = 'Choose services from the list.'
  const notes = str(input.notes)
  if (notes.length < 20) errors.notes = 'Tell us what you need (at least 20 characters).'
  else if (notes.length > 1500) errors.notes = 'Keep it under 1,500 characters.'
  person(input, errors)
  return errors
}

export function validateCollaboration(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  person(input, errors)
  if (str(input.affiliation).length < 2) errors.affiliation = 'Enter your institution or organisation.'
  const orcid = str(input.orcid)
  if (!orcid) errors.orcid = 'Enter your ORCID iD.'
  else if (!ORCID.test(orcid)) errors.orcid = 'Use the format 0000-0002-1825-0097.'
  const areas = list(input.areas)
  if (!areas.length) errors.areas = 'Choose at least one contribution area.'
  else if (areas.some((a) => !COLLABORATION.roles.includes(a))) errors.areas = 'Choose areas from the list.'
  const contribution = str(input.contribution)
  if (contribution.length < 80) errors.contribution = 'Describe your contribution (at least 80 characters).'
  else if (contribution.length > 2000) errors.contribution = 'Keep it under 2,000 characters.'
  if (input.consent !== true) errors.consent = 'Please confirm you have read the authorship policy.'
  return errors
}

export function validateAuth(mode: 'login' | 'register', input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const email = str(input.email)
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address.'
  const password = str(input.password)
  if (mode === 'register') {
    if (!str(input.name)) errors.name = 'Enter your name.'
    if (password.length < 8) errors.password = 'Use at least 8 characters.'
    if (password.length > 200) errors.password = 'That password is too long.'
    if (str(input.affiliation).length < 2) errors.affiliation = 'Enter your institution or organisation.'
    if (input.terms !== true) errors.terms = 'Please accept the terms to create an account.'
  } else if (!password) {
    errors.password = 'Enter your password.'
  }
  return errors
}

export function validateOrder(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (!PACKAGES.some((p) => p.id === str(input.packageId))) errors.packageId = 'Choose a package.'
  if (!['card', 'invoice'].includes(str(input.method))) errors.method = 'Choose how you would like to pay.'
  person(input, errors)
  if (str(input.institution).length > 160) errors.institution = 'Keep it under 160 characters.'
  if (str(input.poNumber).length > 60) errors.poNumber = 'Keep the reference under 60 characters.'
  if (input.terms !== true) errors.terms = 'Please accept the service terms and the integrity policy.'
  return errors
}
