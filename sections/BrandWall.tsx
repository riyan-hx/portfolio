import { Img } from '@/components/ui/Img'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './BrandWall.module.css'

export function BrandWall() {
  return (
    <section className={`wrap ${s.section}`} data-section="top">
      <SectionHead h1 title="One look, everywhere you show up" text="Logos, brochures, posters and event designs, from the person who designs your website." className={s.head} />
      <figure>
        <div className={s.wall}>
          <div className={s.stage}><Img name="future-calicut-stage" alt="Future Calicut logo on a stage screen" sizes="(max-width: 1079px) 100vw, 842px" priority /></div>
          <div className={s.shirt}><Img name="brand-shirt" alt="Future Calicut logo on a white T-shirt" sizes="(max-width: 1079px) 50vw, 421px" /></div>
          <div className={s.flags}><Img name="brand-flags" alt="Future Calicut flags along a path" sizes="(max-width: 1079px) 50vw, 512px" /></div>
          <div className={s.kit}><Img name="brand-kit" alt="Future Calicut bag, badge, notebook and pen" sizes="(max-width: 1079px) 100vw, 512px" /></div>
          <div className={s.stripes} aria-hidden="true"><i /><i /><i /><i /></div>
        </div>
        <figcaption><b>Future Calicut</b> Logo and event branding</figcaption>
      </figure>
    </section>
  )
}
