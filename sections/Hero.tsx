import { Fragment } from 'react'
import { fan, hero } from '@/content/home'
import { messages } from '@/content/messages'
import { Img } from '@/components/ui/Img'
import { Next, Sparkle } from '@/components/ui/Icons'
import { WaLink } from '@/components/ui/WaLink'
import s from './Hero.module.css'

const lines = (l: string[]) => l.map((x, i) => <Fragment key={x}>{i > 0 && <br />}{x}</Fragment>)

export function Hero() {
  return (
    <>
      <section className={`wrap ${s.hero}`} data-section="hero">
        <div className={s.title}>
          <h1 aria-label={hero.title.desktop.join(' ')}>
            <span className="not-phone" aria-hidden="true">{lines(hero.title.desktop)}</span>
            <span className="only-phone" aria-hidden="true">{lines(hero.title.phone)}</span>
          </h1>
          <Sparkle className={s.one} /><Sparkle className={s.two} /><Sparkle className={s.three} />
        </div>
        <p>{hero.text}</p>
        <div className={s.actions}>
          <WaLink message={messages.firstScreen} place="hero first screen" className={s.split}>
            <span>{hero.test}</span><i><Next size={20} /></i>
          </WaLink>
          <a href="#work" className={s.see}>{hero.see}</a>
        </div>
      </section>

      <section className={s.fanWrap} data-section="fan" aria-label="Some of my work">
        <ul className={s.fan}>
          {fan.map((c, i) => (
            <li key={c.img} style={{ '--x': c.x - 160, '--y': c.y, '--h': c.h, '--from': 560 + i * 26 - c.x, order: c.swipe } as React.CSSProperties}>
              <Img name={c.img} alt={`${c.name}, ${c.kind.toLowerCase()}`} sizes="(max-width: 1079px) 240px, 240px" priority={i > 0 && i < 4} />
              <span><b>{c.name}</b> {c.kind}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
