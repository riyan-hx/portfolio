import { closer } from '@/content/home'
import { Img } from '@/components/ui/Img'
import { Next } from '@/components/ui/Icons'
import { PageLink } from '@/components/ui/PageLink'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Closer.module.css'

export function Closer() {
  return (
    <section className={`wrap ${s.section}`} data-section="closer">
      <SectionHead title={closer.title} text={closer.text} />
      <div className={s.grid}>
        {closer.cards.map((c) => (
          <PageLink key={c.href} href={c.href} className={s.card}>
            <span className={s.pic}>
              {c.img ? <Img name={c.img} sizes="(max-width: 639px) 140px, 342px" /> : <span className={s.tile}><span>{c.tile}</span><b>{c.price}</b></span>}
            </span>
            <span className={s.text}><h3>{c.title}</h3><span>{c.text}</span></span>
            <i><Next size={20} /></i>
          </PageLink>
        ))}
      </div>
    </section>
  )
}
