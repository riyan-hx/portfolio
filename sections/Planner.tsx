'use client'
import { useState, type FocusEvent } from 'react'
import { businesses, type GoalNumber } from '@/content/planner'
import { track } from '@/lib/analytics'
import { find, NAME_LIMIT, start, view, type Plan } from '@/lib/planner'
import { look } from '@/components/ui/Button'
import { CrossFade } from '@/components/ui/CrossFade'
import { AlertIcon } from '@/components/ui/Icons'
import { SectionHead } from '@/components/ui/SectionHead'
import { WaLink } from '@/components/ui/WaLink'
import s from './Planner.module.css'

export function Planner() {
  const [p, set] = useState<Plan>(start)
  const [warm, setWarm] = useState<string | null>(null)
  const v = view(p)
  const choose = (x: Partial<Plan>) => set({ ...p, ...x, tapped: false })
  const heat = (key: string) => ({ onPointerEnter: () => setWarm(key), onFocus: (_: FocusEvent) => setWarm(key) })
  const hot = warm ? find(warm) : null

  return (
    <section className={`wrap ${s.section}`} data-section="planner">
      <SectionHead title="What would yours look like?" text="Pick your business and what you want more of. Then tap the phone." />
      <div className={s.panel}>
        <div className={s.pick}>
          <p className={s.sentence} aria-live="polite">
            <span>I {'run '}{v.run.split(' ')[0]} <b key={v.run}>{v.run.split(' ').slice(1).join(' ')}</b></span>{' '}
            <span>I want more <b key={v.want}>{v.want}</b></span>
          </p>
          <h3 id="p-business">Your business</h3>
          <div role="group" aria-labelledby="p-business" className={s.chips}>
            {businesses.filter((b) => b.key !== 'other').map((b) => (
              <button key={b.key} aria-pressed={p.business === b.key} {...heat(b.key)} onClick={() => choose({ business: b.key })}>{b.label}</button>
            ))}
            <label htmlFor="p-other" className="sr">Something else? Type your business</label>
            <input
              id="p-other" type="text" maxLength={NAME_LIMIT} value={p.typed} placeholder="Something else? Type it here" autoComplete="off" data-on={p.business === 'other' ? '' : undefined}
              onFocus={() => setWarm('other')}
              onChange={(e) => choose({ business: 'other', typed: e.target.value })}
            />
          </div>
          <h3 id="p-goal">What you want more of</h3>
          <div role="group" aria-labelledby="p-goal" className={s.chips}>
            {v.chips.map((c, i) => (
              <button key={c} aria-pressed={p.goal === i + 1} onClick={() => choose({ goal: (i + 1) as GoalNumber })}>{c}</button>
            ))}
          </div>
        </div>

        <div className={s.scene}>
          <CrossFade name={v.b.scene} warm={hot?.scene} sizes="(max-width: 639px) 100vw, 608px" className={s.photo} />
          <div className={s.alerts} role="status">
            {p.tapped && v.alerts.map((a, i) => (
              <div key={a.title} className={s.alert} style={{ animationDelay: `${i * 90}ms` }}>
                <i><AlertIcon title={a.title} /></i>
                <span><b>{a.title}</b>{a.detail}</span>
              </div>
            ))}
          </div>
          <div className={s.phone} data-tapped={p.tapped ? '' : undefined}>
            <span className={s.camera} />
            <div key={v.b.key} className={s.screen}>
              <p className={s.name}>{v.b.name}<i /></p>
              <div className={s.pic}><CrossFade name={v.b.phone} warm={hot?.phone} sizes="230px" /></div>
              <p className={s.headline}>{v.b.headline}</p>
              <p className={s.line}>{v.b.text}</p>
              <button className={s.tap} style={{ background: v.b.colour }} aria-pressed={p.tapped} onClick={() => set({ ...p, tapped: !p.tapped })}>{v.button}</button>
            </div>
          </div>
          <span key={String(p.tapped)} className={s.hint} aria-hidden="true">{p.tapped ? 'and you see this' : 'tap it like a customer'}</span>
        </div>

        <div className={s.plan}>
          <h3>What I’d build</h3>
          <p><strong>{v.plan}</strong><br />{v.price}</p>
          <WaLink message={v.message} place="planner" className={look('primary', s.send)} onClick={() => track('planner_send', { business: p.business, goal: p.goal })}>Send this plan on WhatsApp</WaLink>
        </div>
      </div>
    </section>
  )
}
