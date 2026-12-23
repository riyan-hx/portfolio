'use client'
import { useState } from 'react'
import { faq } from '@/content/faq'
import { Plus } from './Icons'
import s from './Faq.module.css'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className={s.list}>
      {faq.map((f, i) => (
        <div key={f.q} className={s.item} data-open={open === i ? '' : undefined}>
          <div className={s.back}>
            <h3>
              <button aria-expanded={open === i} aria-controls={`answer-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span>{f.q}</span>
                <i><Plus size={18} /></i>
              </button>
            </h3>
            {/* The answer opens above its question. */}
            <div id={`answer-${i}`} className={s.answer} aria-hidden={open !== i}>
              <div><p>{f.a}</p></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
