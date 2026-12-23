import { recognition as r, priceStrip } from '@/content/home'
import { Button } from '@/components/ui/Button'
import s from './Recognition.module.css'

export function Recognition() {
  return (
    <section className={`wrap ${s.section}`} data-section="recognition">
      <h2>{r.title}</h2>
      <ul>
        {r.items.map((i) => (
          <li key={i.title}>
            <span className={s.laurel}>{i.inside}</span>
            <div><h3>{i.title}</h3><p>{i.text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PriceStrip() {
  return (
    <section className={`wrap ${s.stripWrap}`} data-section="strip" aria-label="Prices">
      <div className={s.strip}>
        {priceStrip.map((p) => (
          <div key={p.title} className={s.price}>
            <strong>{p.price}</strong>
            <div><h3>{p.title}</h3><p>{p.text}</p></div>
          </div>
        ))}
        <Button href="/prices"><span className="only-desktop">See all prices</span><span className="not-desktop">See prices</span></Button>
      </div>
    </section>
  )
}
