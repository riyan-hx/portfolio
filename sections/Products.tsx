import { products as c } from '@/content/home'
import { Img } from '@/components/ui/Img'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Products.module.css'

export function Products() {
  return (
    <section className={`wrap ${s.section}`} data-section="products">
      <SectionHead title={c.title} text={c.text} />
      <div className={s.grid}>
        <article className={`${s.card} ${s.dashboard}`}>
          <Img name="lumid-dashboard-backdrop" sizes="(max-width: 639px) 520px, 977px" className={s.backdrop} />
          <div className={s.screen}><Img name="lumid-dashboard-screen" alt="Lumid Dashboard, the day of a psychologist on one screen" sizes="(max-width: 639px) 516px, 800px" /></div>
          <div className={s.pop} aria-hidden="true"><Img name="lumid-dashboard-screen" sizes="1200px" /></div>
          <div className={s.text}><h3>{c.dashboard.name}</h3><p>{c.dashboard.text}</p></div>
          <span className={s.note} aria-hidden="true">{c.dashboard.note}</span>
        </article>
        <article className={`${s.card} ${s.evo}`}>
          <Img name="lumid-evo-backdrop" sizes="530px" className={s.backdrop} />
          <div className={`${s.phone} ${s.back}`}><Img name="lumid-evo-phone-1" sizes="156px" /></div>
          <div className={`${s.phone} ${s.front}`}><Img name="lumid-evo-phone-2" alt="Lumid Evo asking how you feel today" sizes="156px" /></div>
          <div className={s.text}><h3>{c.evo.name}</h3><p>{c.evo.text}</p></div>
          <span className={s.note} aria-hidden="true">{c.evo.note}</span>
        </article>
        <article className={`${s.card} ${s.liva}`}>
          <Img name="lumid-liva-backdrop" sizes="530px" className={s.backdrop} />
          <div className={s.screen}><Img name="lumid-liva-screen" alt="Lumid Liva week calendar" sizes="435px" /></div>
          <div className={s.text}><h3>{c.liva.name}</h3><p>{c.liva.text}</p></div>
          <span className={s.note} aria-hidden="true">{c.liva.note}</span>
        </article>
      </div>
    </section>
  )
}
