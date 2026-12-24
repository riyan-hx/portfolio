'use client'
import { useRef, useState } from 'react'
import { story, storyHead } from '@/content/story'
import { useHover } from '@/lib/hooks'
import { Img } from '@/components/ui/Img'
import { Note } from '@/components/ui/Note'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Story.module.css'

export function Story() {
  const [open, setOpen] = useState(story.length - 1)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const canHover = useHover()
  return (
    <section className={`wrap ${s.section}`} data-section="story">
      <SectionHead title={storyHead.title} text={storyHead.text}><Note className="only-desktop">{storyHead.note}</Note></SectionHead>
      <div className={s.row}>
        {story.map((y, i) => (
          <article
            key={y.year} className={s.card} data-open={open === i ? '' : undefined} style={{ '--shift': y.shift } as React.CSSProperties}
            onPointerEnter={() => { if (canHover) timer.current = setTimeout(() => setOpen(i), 100) }}
            onPointerLeave={() => clearTimeout(timer.current)}
          >
            <div className={s.photo}><Img name={y.img} alt={y.alt} sizes="(max-width: 639px) 100vw, 590px" /></div>
            <div className={s.meta}>
              <p>{y.year}</p>
              <h3><button aria-expanded={open === i} aria-controls={`story-${y.year}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>{y.title}</button></h3>
            </div>
            <div id={`story-${y.year}`} className={s.more}><p>{y.text}</p><p className={s.means}>{y.means}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
