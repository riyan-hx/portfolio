'use client'
import { useEffect, useRef, type ReactNode, type RefObject } from 'react'

/** A row that scrolls sideways: by touch or wheel, by dragging with a mouse, and with the arrow keys.
 *  With `wheel`, an ordinary up and down mouse wheel moves the row too. */
export function Swipe({ label, className, children, rowRef, wheel, cursor }: { label: string; className: string; children: ReactNode; rowRef?: RefObject<HTMLUListElement | null>; wheel?: boolean; cursor?: string }) {
  const own = useRef<HTMLUListElement>(null)
  const row = rowRef ?? own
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

  useEffect(() => {
    const el = row.current
    if (!wheel || !el) return
    let frame = 0, idle = 0, target = 0, at = 0, way = 1, page = -1e9

    const finish = () => {
      cancelAnimationFrame(frame)
      clearTimeout(idle)
      frame = idle = 0
      if (!drag.current) el.style.removeProperty('scroll-snap-type')
    }
    const step = () => {
      // Something else moved the row (an arrow button, a drag), so leave it alone.
      if (Math.abs(el.scrollLeft - at) > 2) return finish()
      const left = target - el.scrollLeft
      if (Math.abs(left) < 1.5) {
        el.scrollLeft = target
        at = el.scrollLeft
        frame = 0
        if (!idle) finish()
        return
      }
      el.scrollLeft += Math.sign(left) * Math.max(1, Math.abs(left) * .16)
      at = el.scrollLeft
      frame = requestAnimationFrame(step)
    }
    const run = () => { if (!frame) { at = el.scrollLeft; frame = requestAnimationFrame(step) } }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
      const max = el.scrollWidth - el.clientWidth
      const from = idle ? target : el.scrollLeft
      const box = el.getBoundingClientRect()
      const seen = box.top >= 0 && box.bottom <= innerHeight
      const done = e.deltaY > 0 ? from >= max - 2 : from <= 2
      // Someone already scrolling the page keeps scrolling the page, and both ends hand back to it.
      if (!idle && (e.timeStamp - page < 400 || !seen) || done) {
        page = e.timeStamp
        return
      }
      e.preventDefault()
      way = Math.sign(e.deltaY)
      const size = e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? el.clientWidth : 1
      target = Math.max(0, Math.min(max, from + e.deltaY * size))
      el.style.scrollSnapType = 'none'
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) el.scrollLeft = target
      else run()
      clearTimeout(idle)
      // When the wheel rests, line up with the next card in that direction, so one click is one card.
      idle = window.setTimeout(() => {
        idle = 0
        const all = stops().map((x) => Math.min(max, x))
        target = way > 0 ? all.find((x) => x >= target - 40) ?? max : all.findLast((x) => x <= target + 40) ?? 0
        run()
      }, 180)
    }
    const elsewhere = (e: WheelEvent) => { if (!el.contains(e.target as Node)) page = e.timeStamp }

    el.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('wheel', elsewhere, { passive: true })
    // A press or an arrow button takes over from the wheel.
    el.addEventListener('pointerdown', finish, true)
    window.addEventListener('click', finish, true)
    return () => { finish(); el.removeEventListener('wheel', onWheel); window.removeEventListener('wheel', elsewhere); el.removeEventListener('pointerdown', finish, true); window.removeEventListener('click', finish, true) }
  }, [wheel])

  return (
    <ul
      ref={row} className={className} tabIndex={0} aria-label={label} data-cursor={cursor}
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
