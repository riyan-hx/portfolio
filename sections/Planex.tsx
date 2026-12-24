'use client'
import { useRef, useState, type KeyboardEvent } from 'react'
import { planexPages as pages } from '@/content/branding'
import { CrossFade } from '@/components/ui/CrossFade'
import { Img } from '@/components/ui/Img'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Planex.module.css'

export function Planex() {
  const [n, setN] = useState(0)
  const [warm, setWarm] = useState<string | null>(null)
  const tabs = useRef<HTMLDivElement>(null)
  const page = pages[n]

  const keys = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    const to = step ? (n + step + pages.length) % pages.length : e.key === 'Home' ? 0 : e.key === 'End' ? pages.length - 1 : null
    if (to === null) return
    e.preventDefault()
    setN(to)
    tabs.current?.querySelectorAll<HTMLElement>('[role=tab]')[to].focus()
  }

  return (
    <section className={s.section} data-section="planex">
      <div className="wrap">
        <SectionHead title="A 19-page brochure for PlaneX" text="A structural engineering firm in Calicut. Tap a page to open it." className={s.head} />
        <div className={s.viewer}>
          <div id="planex-page" role="tabpanel" aria-label={page.label} className={s.big} data-portrait={page.portrait ? '' : undefined}>
            <CrossFade name={page.img} warm={warm} alt={page.alt} ms={300} sizes="(max-width: 1079px) 100vw, 960px" className={s.fade} />
          </div>
          <div ref={tabs} role="tablist" aria-label="Brochure pages" className={s.tabs} onKeyDown={keys}>
            {pages.map((p, i) => (
              <button key={p.label} role="tab" aria-selected={i === n} aria-controls="planex-page" tabIndex={i === n ? 0 : -1} onClick={() => setN(i)} onPointerEnter={() => setWarm(p.img)} onFocus={() => setWarm(p.img)}>
                <Img name={p.img} sizes="140px" />
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
