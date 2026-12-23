import type { ReactNode } from 'react'
import s from './Note.module.css'

/** A handwritten hint. `mouse` shows only with a mouse, `touch` only without one. */
export function Note({ children, on, tilt = -3, className = '' }: { children: ReactNode; on?: 'mouse' | 'touch'; tilt?: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`${s.note} ${on ?? ''} ${className}`} style={{ rotate: `${tilt}deg` }}>
      {children}
    </span>
  )
}
