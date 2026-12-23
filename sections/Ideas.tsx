'use client'
import { useRef, useState } from 'react'
import { ideas } from '@/content/ideas'
import { links } from '@/content/site'
import { Button } from '@/components/ui/Button'
import { Note } from '@/components/ui/Note'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Ideas.module.css'

const N = ideas.length

export function Ideas() {
  const [front, setFront] = useState(0)
  const [leaving, setLeaving] = useState<number | null>(null)
  const busy = useRef(false)
  const now = ideas[front]

  const next = () => {
    if (busy.current) return
    busy.current = true
    setLeaving(front)
    setFront((f) => (f + 1) % N)
    setTimeout(() => { busy.current = false; setLeaving(null) }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500)
  }

  return (
    <section className={`wrap ${s.section}`} data-section="ideas">
      <div className={s.words}>
        <SectionHead title="How I think" text="Five things I learned building my own products, and what each one means for your site." className={s.head} />
        <div className="only-desktop"><Button href={links.linkedin} look="white" className={s.link}>Read my LinkedIn</Button></div>
      </div>
      <div className={s.deck}>
        {ideas.map((c, i) => (
          <div key={c.idea} className={s.card} data-place={(i - front + N) % N} data-leaving={leaving === i ? '' : undefined} aria-hidden="true">
            <span>{c.from}</span>
            <b>{c.idea}</b>
            <em>{c.client}</em>
          </div>
        ))}
        <button className={s.hit} onClick={next} aria-label="Next idea" aria-describedby="idea" />
        <p className="sr" id="idea" role="status">{now.from}. {now.idea} {now.client}</p>
        <Note className={s.note}>tap the card</Note>
      </div>
      <div className={`not-desktop ${s.more}`}><Button href={links.linkedin} look="secondary">Read more on LinkedIn</Button></div>
    </section>
  )
}
