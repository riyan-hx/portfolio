'use client'
import { useRef, type ReactNode } from 'react'

/** A row that scrolls sideways: by touch or wheel, by dragging with a mouse, and with the arrow keys. */
export function Swipe({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null)
  const drag = useRef<{ x: number; left: number; moved: number } | null>(null)

  const stops = () => [...row.current!.children].map((c) => (c as HTMLElement).offsetLeft - (row.current!.firstElementChild as HTMLElement).offsetLeft)
  const go = (left: number) => row.current!.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  const nearest = (x: number) => stops().reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a))

  const drop = () => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const el = row.current!
    el.removeAttribute('data-drag')
    if (d.moved < 4) return el.style.removeProperty('scroll-snap-type')
    // Carry on in the direction of the drag, then let the row snap again.
    const pull = el.scrollLeft - d.left
    const step = stops()[1] ?? 0
    go(nearest(el.scrollLeft + Math.sign(pull) * Math.min(Math.abs(pull), step * .4)))
    setTimeout(() => { if (!drag.current) el.style.removeProperty('scroll-snap-type') }, 500)
  }

  return (
    <ul
      ref={row} className={className} tabIndex={0} aria-label={label}
      onKeyDown={(e) => {
        const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
        if (!by || e.ctrlKey || e.metaKey || e.altKey) return
        e.preventDefault()
        const all = stops()
        go(all[Math.max(0, Math.min(all.length - 1, all.indexOf(nearest(row.current!.scrollLeft)) + by))])
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0 || e.currentTarget.scrollWidth <= e.currentTarget.clientWidth) return
        e.currentTarget.setPointerCapture(e.pointerId)
        e.currentTarget.style.scrollSnapType = 'none'
        e.currentTarget.dataset.drag = ''
        drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: 0 }
      }}
      onPointerMove={(e) => {
        const d = drag.current
        if (!d) return
        d.moved = Math.max(d.moved, Math.abs(e.clientX - d.x))
        e.currentTarget.scrollLeft = d.left - (e.clientX - d.x)
      }}
      onPointerUp={drop} onPointerCancel={drop}
    >
      {children}
    </ul>
  )
}
