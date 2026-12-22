import type { HTMLAttributes } from 'react'

import { cx } from '../lib/cx'

export type CardTone = 'white' | 'soft' | 'night' | 'accent'

const tones: Record<CardTone, string> = {
  white: 'bg-card text-ink',
  soft: 'bg-soft text-ink',
  night: 'on-dark bg-night text-white',
  accent: 'on-dark bg-accent text-ink',
}

/** The panel every section sits on. `as="section"` for landmarks. */
export function Card({
  tone = 'white',
  size = 'lg',
  as: Tag = 'div',
  className,
  ...rest
}: HTMLAttributes<HTMLElement> & { tone?: CardTone; size?: 'sm' | 'lg'; as?: 'div' | 'section' | 'article' | 'header' | 'aside' | 'figure' }) {
  return (
    <Tag
      className={cx(
        'relative overflow-hidden',
        size === 'lg' ? 'rounded-[var(--radius-card)]' : 'rounded-[var(--radius-card-sm)]',
        tones[tone],
        className,
      )}
      {...rest}
    />
  )
}
