import { Img } from '@/components/ui/Img'
import s from './Statement.module.css'

const Mark = ({ children, icon }: { children: string; icon: string }) => (
  <strong className={s.mark} style={{ '--i': `url(/icons/marker-${icon}.svg)` } as React.CSSProperties}>{children}</strong>
)

/* eslint-disable @next/next/no-img-element */
export function Statement() {
  return (
    <section className={`wrap ${s.section}`} data-section="statement">
      <p>
        I study <Mark icon="engineering">engineering,</Mark> design for <strong className={s.keep}><Mark icon="startup">clients</Mark>
        <span className={s.pics} aria-hidden="true">
          {['card-ips-industrial', 'card-trail-booking', 'mockup-popees'].map((n) => <Img key={n} name={n} sizes="60px" />)}
        </span></strong>{' '}
        <br className="not-phone" />and run my own <strong className={s.keep}><Mark icon="startup">startup,</Mark>
        <img src="/icons/logo-lumid-colour.svg" alt="Lumid AI" className={s.logo} loading="lazy" /></strong>
      </p>
    </section>
  )
}
