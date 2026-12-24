'use client'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useOnScreen } from '@/lib/hooks'
import s from './Loop.module.css'

const COPIES = 5

/** A row that moves left forever. The copies hide the seam, and there are enough of them to fill very wide screens. */
export function Loop({ children, seconds, className = '', label }: { children: ReactNode; seconds: number; className?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const on = useOnScreen(ref, '100px')
  return (
    <div ref={ref} className={`${s.loop} ${className}`} role="group" aria-label={label} tabIndex={0}>
      <div className={s.track} style={{ '--copies': COPIES, animationDuration: `${seconds}s`, animationPlayState: on ? undefined : 'paused' } as CSSProperties}>
        <ul>{children}</ul>
        {Array.from({ length: COPIES - 1 }, (_, i) => <ul key={i} aria-hidden="true">{children}</ul>)}
      </div>
    </div>
  )
}
