import { cx } from '../lib/cx'

/*
  Publication covers are drawn, not photographed: six deterministic editorial
  compositions in black, white and lime. Same input, same cover, no image
  weight. Swap in a real cover by replacing this component's body with an <img>.
*/
export function PublicationCover({ cover, className }: { cover: number; className?: string }) {
  const variant = ((cover - 1) % 6) + 1
  return (
    <svg viewBox="0 0 400 260" className={cx('block h-auto w-full', className)} role="img" aria-label={`Publication cover ${variant}`} preserveAspectRatio="xMidYMid slice">
      {variant === 1 && (
        <>
          <rect width="400" height="260" fill="#fff" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={40 + i * 40} y1="0" x2={40 + i * 40} y2="260" stroke="#0a0a0a" strokeWidth="1" opacity="0.22" />
          ))}
          <circle cx="286" cy="150" r="78" fill="#c9ff2f" />
          <rect x="40" y="40" width="34" height="34" fill="#0a0a0a" />
          <line x1="40" y1="214" x2="360" y2="214" stroke="#0a0a0a" strokeWidth="6" />
        </>
      )}
      {variant === 2 && (
        <>
          <rect width="400" height="260" fill="#080808" />
          {[70, 100, 130, 160].map((r) => (
            <circle key={r} cx="102" cy="130" r={r} fill="none" stroke="#fff" strokeWidth="1" opacity="0.35" />
          ))}
          <circle cx="102" cy="130" r="26" fill="#c9ff2f" />
          <rect x="256" y="86" width="9" height="88" fill="#c9ff2f" />
          <rect x="282" y="112" width="9" height="62" fill="#fff" opacity="0.7" />
          <rect x="308" y="64" width="9" height="110" fill="#fff" opacity="0.35" />
        </>
      )}
      {variant === 3 && (
        <>
          <rect width="400" height="260" fill="#c9ff2f" />
          <rect x="34" y="34" width="200" height="16" fill="#0a0a0a" />
          <rect x="34" y="62" width="140" height="16" fill="#0a0a0a" />
          <rect x="34" y="90" width="240" height="16" fill="#0a0a0a" opacity="0.55" />
          <path d="M0 260 L130 168 L230 260 Z" fill="#0a0a0a" />
          <circle cx="318" cy="196" r="42" fill="#fff" />
        </>
      )}
      {variant === 4 && (
        <>
          <rect width="400" height="260" fill="#fff" />
          <defs>
            <radialGradient id="pc4" cx="0.35" cy="0.3" r="0.75">
              <stop offset="0" stopColor="#555" />
              <stop offset="0.6" stopColor="#141414" />
              <stop offset="1" stopColor="#000" />
            </radialGradient>
          </defs>
          <circle cx="220" cy="120" r="92" fill="url(#pc4)" />
          <line x1="0" y1="196" x2="400" y2="196" stroke="#a3d800" strokeWidth="10" />
          <rect x="36" y="40" width="52" height="52" fill="none" stroke="#0a0a0a" strokeWidth="3" />
        </>
      )}
      {variant === 5 && (
        <>
          <rect width="400" height="260" fill="#0a0a0a" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={-40 + i * 40} y1="260" x2={60 + i * 40} y2="0" stroke="#fff" strokeWidth="1" opacity="0.28" />
          ))}
          <path d="M300 46 L368 174 L232 174 Z" fill="#c9ff2f" />
          <circle cx="90" cy="84" r="24" fill="#fff" />
        </>
      )}
      {variant === 6 && (
        <>
          <rect width="400" height="260" fill="#f4f4f1" />
          {Array.from({ length: 24 }).map((_, i) => (
            <rect key={i} x={28 + (i % 8) * 18} y={28 + Math.floor(i / 8) * 18} width="10" height="10" fill="#c9ff2f" />
          ))}
          <circle cx="260" cy="150" r="76" fill="none" stroke="#0a0a0a" strokeWidth="14" />
          <circle cx="260" cy="150" r="20" fill="#0a0a0a" />
          <line x1="0" y1="228" x2="400" y2="228" stroke="#0a0a0a" strokeWidth="2" />
        </>
      )}
    </svg>
  )
}
