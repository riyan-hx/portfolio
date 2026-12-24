'use client'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import s from './Cursor.module.css'

/** The handwritten note beside the arrow. Give any element data-cursor="have a look" and the note shows those words over it.
 *  The arrow itself is plain CSS (styles/cursor.css). Nothing runs on touch screens. */
export function Cursor() {
  const tag = useRef<HTMLDivElement>(null)
  const path = usePathname()

  useEffect(() => { tag.current?.removeAttribute('data-on') }, [path])

  useEffect(() => {
    const el = tag.current!
    const mouse = matchMedia('(hover: hover) and (pointer: fine)')
    let x = 0, y = 0, frame = 0, wide = 0

    const draw = () => {
      frame = 0
      // Near the right edge the note moves to the other side of the arrow.
      const left = x + 20 + wide > document.documentElement.clientWidth - 8 ? x - wide - 8 : x + 20
      el.style.transform = `translate3d(${left}px, ${y + 16}px, 0)`
    }
    const hide = () => el.removeAttribute('data-on')
    const over = (e: PointerEvent) => {
      const word = e.pointerType === 'mouse' && (e.target as Element).closest?.<HTMLElement>('[data-cursor]')?.dataset.cursor
      if (!word) return hide()
      x = e.clientX
      y = e.clientY
      if (el.firstChild!.textContent !== word) el.firstChild!.textContent = word
      wide = el.offsetWidth
      draw()
      el.dataset.on = ''
    }
    // The note only follows the mouse while it can be seen.
    const move = (e: PointerEvent) => {
      if (!el.hasAttribute('data-on')) return
      x = e.clientX
      y = e.clientY
      frame ||= requestAnimationFrame(draw)
    }
    const root = document.documentElement
    const stop = () => {
      hide()
      cancelAnimationFrame(frame)
      frame = 0
      removeEventListener('pointerover', over)
      removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', hide)
    }
    const start = () => {
      stop()
      if (!mouse.matches) return
      addEventListener('pointerover', over, { passive: true })
      addEventListener('pointermove', move, { passive: true })
      root.addEventListener('pointerleave', hide)
    }
    start()
    mouse.addEventListener('change', start)
    return () => { stop(); mouse.removeEventListener('change', start) }
  }, [])

  // The words here load the handwriting early, so the first note never changes font on screen.
  return <div ref={tag} className={s.tag} aria-hidden="true"><span>have a look</span></div>
}
