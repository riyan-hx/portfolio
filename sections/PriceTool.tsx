'use client'
import { useState } from 'react'
import { COMBO, extras, inr, needs, price, SITE, sizes } from '@/content/prices'
import { NeedIcon, Tick } from '@/components/ui/Icons'
import { look } from '@/components/ui/Button'
import { SectionHead } from '@/components/ui/SectionHead'
import { messages } from '@/content/messages'
import { WaLink } from '@/components/ui/WaLink'
import { track } from '@/lib/analytics'
import { money, quoteMessage, rows, saving, start, toggle, total, totalText } from '@/lib/price'
import s from './PriceTool.module.css'

export function PriceTool() {
  const [q, setQ] = useState(start)
  const list = rows(q)
  const off = saving(q)

  return (
    <section className={`wrap ${s.section}`} data-section="top">
      <SectionHead h1 title="What do you need?" text={`Start with a homepage/app first screen for ${inr(price.firstScreen)} in 3 days, or tick what you need and see the price.`} className={s.head} />
      <div className={s.panel}>
        <div className={s.options}>
          <fieldset>
            <legend>Tick everything you need <span className={s.offer}>{COMBO}% off every extra</span></legend>
            <div className={s.tiles}>
              {needs.map((n) => (
                <label key={n.key} className={s.tile}>
                  <input type="checkbox" checked={q[n.key]} onChange={() => setQ((v) => toggle(v, n.key))} />
                  <NeedIcon name={n.icon} />
                  <i aria-hidden="true"><Tick size={16} /></i>
                  <b>{n.title}</b>
                  <span>{n.text}</span>
                  <em>{n.price}</em>
                </label>
              ))}
            </div>
          </fieldset>
          {q.website && (
            <div className={s.big}>
              <h2 id="size">How big is it?</h2>
              <div role="radiogroup" aria-label="Design only, or built too" className={s.switch} data-build={q.build ? '' : undefined}>
                {[false, true].map((build) => (
                  <label key={String(build)}>
                    <input type="radio" name="build" checked={q.build === build} onChange={() => setQ((v) => ({ ...v, build }))} />
                    <span>{build ? 'Design and build' : 'Design only'}</span>
                  </label>
                ))}
              </div>
              <div role="radiogroup" aria-labelledby="size" className={s.sizes}>
                {sizes.map((z) => (
                  <label key={z.key} className={s.size}>
                    <input type="radio" name="size" checked={q.size === z.key} onChange={() => setQ((v) => ({ ...v, size: z.key }))} />
                    <b>{z.title}</b>
                    <span>{z.text}</span>
                    <em>{money(SITE[z.key][q.build ? 'build' : 'design'], z.key === 'shop')}</em>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className={s.quote}>
          <h2>Your quote</h2>
          {list.length ? (
            <>
              <ul>
                {list.map((r) => <li key={r.text}><span>{r.text}</span><b>{money(r.amount, r.from)}</b></li>)}
                {off > 0 && <li key="combo" className={s.combo}><span>Combo discount</span><b>−{inr(off)}</b></li>}
              </ul>
              <p className={s.total} data-from={list.some((r) => r.from) ? '' : undefined}><span key={totalText(q)}>{totalText(q)}</span></p>
              <p className={s.hint}>{off > 0 ? `${COMBO}% off everything but the biggest item.` : `Add one more and get ${COMBO}% off the smaller one.`}</p>
              <p className={s.half}>Half to start, the rest when it’s ready.</p>
              <WaLink message={quoteMessage(q)} place="price tool" className={look('white', s.send)} onClick={() => track('quote_send', { total: total(q) })}>Talk about this on WhatsApp</WaLink>
            </>
          ) : (
            <p className={s.empty}>
              <span className="only-desktop">Tick something on the left and the price shows up here.</span>
              <span className="not-desktop">Tick something above and the price shows up here.</span>
            </p>
          )}
          <p className="sr" role="status">{list.length ? `Total: ${totalText(q)}${off ? `, with ${inr(off)} combo discount` : ''}` : 'Nothing ticked'}</p>
        </div>
      </div>
      <dl className={s.extras}>
        {extras.map((e, i) => <div key={e.text}><dt>{i === 0 ? <WaLink message={messages.firstScreen} place="prices first screen">{e.text}</WaLink> : e.text}</dt><dd>{e.price}</dd></div>)}
      </dl>
    </section>
  )
}
