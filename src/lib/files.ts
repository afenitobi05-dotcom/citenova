/*
  Secure file handling for manuscript uploads.

  Files never touch a database: they are validated, hashed with SHA-256, sent
  to the Worker for a receipt, and kept in IndexedDB in this browser so the
  author can download their own copy from the dashboard.
*/
const DB_NAME = 'citenova-files'
const STORE = 'manuscripts'

export const MAX_FILE_BYTES = 10 * 1024 * 1024
export const ALLOWED_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'] as const
export const ALLOWED_EXT = ['.pdf', '.doc', '.docx']

export type FileReceipt = { id: string; name: string; size: number; type: string; hash: string }

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE)
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export function fileProblem(file: File): string | null {
  const ext = `.${file.name.split('.').pop()?.toLowerCase() ?? ''}`
  if (!ALLOWED_TYPES.includes(file.type as (typeof ALLOWED_TYPES)[number]) && !ALLOWED_EXT.includes(ext)) return 'Use a PDF, DOC or DOCX file.'
  if (file.size > MAX_FILE_BYTES) return 'That file is over 10 MB. Compress it or split the appendix.'
  if (file.size === 0) return 'That file is empty.'
  return null
}

async function sha256(file: File) {
  const buffer = await file.arrayBuffer()
  const digest = await crypto.subtle.digest('SHA-256', buffer)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/** Hash the file, keep a copy in IndexedDB and return a receipt. */
export async function storeManuscript(file: File): Promise<FileReceipt> {
  const problem = fileProblem(file)
  if (problem) throw new Error(problem)
  const hash = await sha256(file)
  const id = `MS-${hash.slice(0, 12).toUpperCase()}`
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(file, id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  db.close()
  return { id, name: file.name, size: file.size, type: file.type, hash }
}

/** Download a stored manuscript by its receipt id. */
export async function downloadManuscript(id: string) {
  const db = await openDb()
  const blob = await new Promise<Blob | undefined>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly')
    const req = tx.objectStore(STORE).get(id)
    req.onsuccess = () => resolve(req.result as Blob | undefined)
    req.onerror = () => reject(req.error)
  })
  db.close()
  if (!blob) return false
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = id
  a.click()
  URL.revokeObjectURL(url)
  return true
}

export const fileSize = (bytes: number) => (bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`)
