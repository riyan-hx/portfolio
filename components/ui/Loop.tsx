'use client'
import { useRef, type ReactNode } from 'react'
import { useOnScreen } from '@/lib/hooks'
import s from './Loop.module.css'

/** A row that moves left forever. The second copy only hides the seam. */
export function Loop({ children, seconds, className = '', label }: { children: ReactNode; seconds: number; className?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const on = useOnScreen(ref, '100px')
  return (
    <div ref={ref} className={`${s.loop} ${className}`} role="group" aria-label={label} tabIndex={0}>
      <div className={s.track} style={{ animationDuration: `${seconds}s`, animationPlayState: on ? undefined : 'paused' }}>
        <ul>{children}</ul>
        <ul aria-hidden="true">{children}</ul>
      </div>
    </div>
  )
}
