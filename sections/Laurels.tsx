'use client'
import { useEffect, useRef, useState } from 'react'
import { laurels } from '@/content/home'
import { Img } from '@/components/ui/Img'
import { Note } from '@/components/ui/Note'
import { Sparkle } from '@/components/ui/Icons'
import s from './Laurels.module.css'

export function Laurels() {
  const [open, setOpen] = useState<number | null>(null)
  const ref = useRef<HTMLUListElement>(null)
  // Safari's click event does not say what kind of pointer made it.
  const pointer = useRef('')

  useEffect(() => {
    if (open === null) return
    const away = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', away)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', away) }
  }, [open])

  return (
    <section className={`wrap ${s.section}`} data-section="laurels" aria-label="About me in numbers">
      <div className={s.hint}>
        <Note on="mouse" tilt={-4}>psst, hover on these!</Note>
        <Note on="touch" tilt={-4}>psst, tap these!</Note>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/hand-arrow.svg" alt="" width={60} height={74} />
      </div>
      <ul ref={ref} className={s.list}>
        {laurels.map((l, i) => {
          const row = l.pics.length === 4
          return (
            <li key={l.words}>
              <button
                className={`${s.laurel} ${row ? s.row : ''}`}
                data-open={open === i ? '' : undefined}
                aria-expanded={open === i}
                aria-label={`${l.number} ${l.words}, show pictures`}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
                onFocus={(e) => e.target.matches(':focus-visible') && setOpen(i)}
                onBlur={() => setOpen(null)}
                onPointerDown={(e) => { pointer.current = e.pointerType }}
                onClick={() => { if (pointer.current !== 'mouse') setOpen(open === i ? null : i); pointer.current = '' }}
              >
                <span className={s.pics}>{l.pics.map((p) => <i key={p}><Img name={p} sizes={row ? '184px' : '120px'} /></i>)}</span>
                <Img name="laurel-gold-left" sizes="90px" className={s.left} />
                <Img name="laurel-gold-right" sizes="90px" className={s.right} />
                <Sparkle size={18} className={s.spark} />
                <span className={s.text}><b>{l.number}</b>{l.words}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
