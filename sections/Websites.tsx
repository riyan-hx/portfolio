'use client'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { websites } from '@/content/websites'
import { services } from '@/content/home'
import { Img } from '@/components/ui/Img'
import { Loop } from '@/components/ui/Loop'
import { Next } from '@/components/ui/Icons'
import { Note } from '@/components/ui/Note'
import { SectionHead } from '@/components/ui/SectionHead'
import { Swipe } from '@/components/ui/Swipe'
import s from './Websites.module.css'

export function Websites() {
  const row = useRef<HTMLUListElement>(null)
  const [end, setEnd] = useState({ start: true, end: false })

  useEffect(() => {
    const el = row.current!
    const f = () => setEnd({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 })
    f()
    el.addEventListener('scroll', f, { passive: true })
    window.addEventListener('resize', f)
    return () => { el.removeEventListener('scroll', f); window.removeEventListener('resize', f) }
  }, [])

  const move = (by: 1 | -1) => {
    const el = row.current!
    const [a, b] = el.children as unknown as HTMLElement[]
    el.scrollBy({ left: by * (b.offsetLeft - a.offsetLeft), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  // The page picture scrolls exactly to its end, whatever its height.
  const scroll = (e: PointerEvent<HTMLElement>, down: boolean) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const img = e.currentTarget.querySelector('img')!
    img.style.transform = down ? `translateY(${Math.min(0, img.parentElement!.parentElement!.clientHeight - img.offsetHeight)}px)` : ''
  }

  return (
    <section className={s.section} data-section="websites">
      <div className="wrap">
        <SectionHead title="Scroll through a few more" className={s.head}>
          <div className={`only-desktop ${s.controls}`}>
            <Note>there’s more, keep going</Note>
            <button aria-label="Previous websites" disabled={end.start} onClick={() => move(-1)}><Next /></button>
            <button aria-label="Next websites" disabled={end.end} onClick={() => move(1)}><Next /></button>
          </div>
        </SectionHead>
      </div>
      <Swipe rowRef={row} className={s.row} label="More websites" cursor="pull me along" wheel>
        {websites.map((w) => (
          <li key={w.title} onPointerEnter={(e) => scroll(e, true)} onPointerLeave={(e) => scroll(e, false)}>
            <div className={s.window}>
              <span className={s.bar}><i /><i /><i /></span>
              <div style={{ '--time': `${w.seconds}s` } as React.CSSProperties}><Img name={w.img} alt={`${w.title} home page`} sizes="(max-width: 639px) 280px, 408px" /></div>
            </div>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </li>
        ))}
      </Swipe>
      <Loop seconds={26} className={s.strip} label="What I design">
        {services.map((x) => <li key={x}>{x}</li>)}
      </Loop>
    </section>
  )
}
