import { useEffect } from 'react'

import { SITE } from '../data'

/** Keys for everything the site keeps in the browser. */
export const KEYS = {
  database: 'citenova:v1:database',
  session: 'citenova:v1:session',
  contactDraft: 'citenova:v1:contact-draft',
  newsletter: 'citenova:v1:newsletter',
} as const

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable (private mode) */
  }
}

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`
  }, [title])
}
