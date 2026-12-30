'use client'
import { useEffect, useRef, useState } from 'react'
import { psycon as c } from '@/content/home'
import { messages } from '@/content/messages'
import { links } from '@/content/site'
import { useOnScreen, useReducedMotion } from '@/lib/hooks'
import { Button } from '@/components/ui/Button'
import { Img } from '@/components/ui/Img'
import { Note } from '@/components/ui/Note'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Psycon.module.css'

const COUNT = 8

function Reel() {
  const ref = useRef<HTMLAnchorElement>(null)
  const on = useOnScreen(ref)
  const calm = useReducedMotion()
  const [n, setN] = useState(0)
  const [seen, setSeen] = useState(1)

  useEffect(() => {
    if (!on || calm) return
    const id = setInterval(() => setN((x) => {
      // Wait on the same picture until the next one has arrived.
      const next = ref.current?.querySelectorAll('img')[(x + 1) % COUNT]
      return next?.complete && next.naturalWidth ? (x + 1) % COUNT : x
    }), 1300)
    return () => clearInterval(id)
  }, [on, calm])
  useEffect(() => { if (on && !calm) setSeen((x) => Math.max(x, Math.min(COUNT, n + 3))) }, [n, on, calm])

  return (
    <a ref={ref} href={links.reel} target="_blank" rel="noopener noreferrer" className={s.reel} data-cursor="press play">
      {Array.from({ length: Math.max(seen, 1) }, (_, i) => (
        <span key={i} className={s.frame} data-on={i === n ? '' : undefined}>
          <Img name={`psycon-reel-${i + 1}`} alt="PSYCON 2026 in Kozhikode" sizes="(max-width: 639px) 100vw, 343px" priority={i > 0} />
        </span>
      ))}
      <span className={s.bars} aria-hidden="true">{Array.from({ length: COUNT }, (_, i) => <i key={i} data-on={i <= n ? '' : undefined} />)}</span>
      <span className={s.words}><b>{c.reelTitle}</b>{c.reelAction}</span>
    </a>
  )
}

export function Psycon() {
  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'PSYCON 2026',
    description: c.text,
    startDate: '2026-12-20',
    location: { '@type': 'Place', name: 'Kozhikode' },
    organizer: { '@type': 'Organization', name: 'Lumid AI' },
  };

  return (
    <section className={`wrap ${s.section}`} data-section="psycon">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      <SectionHead title={c.title} text={c.text}><Note on="mouse">hover the designs</Note></SectionHead>
      <div className={s.grid}>
        <Reel />
        <figure className={s.photo}>
          <Img name="psycon-group-photo" alt="The Lumid team and guests at PSYCON 2026" sizes="(max-width: 639px) 100vw, 919px" />
          <figcaption>{c.photoLabel}</figcaption>
        </figure>
        <div className={s.panel}>
          <div className={s.text}><h3>{c.panelTitle}</h3><p>{c.panelText}</p></div>
          <Button message={messages.event} place="psycon" className={s.button}>{c.button}</Button>
          <ul>
            {c.pieces.map((p) => (
              <li key={p.img}><Img name={p.img} sizes="(max-width: 639px) 45vw, 156px" alt={`PSYCON ${p.label}`} /><span>{p.label}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
