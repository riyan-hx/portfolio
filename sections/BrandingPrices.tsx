import { brandingPrices } from '@/content/branding'
import { COMBO } from '@/content/prices'
import { messages } from '@/content/messages'
import { SectionHead } from '@/components/ui/SectionHead'
import { WaLink } from '@/components/ui/WaLink'
import s from './BrandingPrices.module.css'

export function BrandingPrices() {
  return (
    <section className={`wrap ${s.section}`} data-section="costs">
      <SectionHead title="What branding costs" text={`Take one, or put them together: ${COMBO}% off everything after the biggest.`} />
      <div className={s.grid}>
        {brandingPrices.map((p) => (
          <WaLink key={p.title} message={messages.need(p.title)} place={`branding ${p.title}`} className={s.card}>
            <h3>{p.title}</h3>
            <span className={s.text}>{p.text}</span>
            <b>{p.price}</b>
            <span className={s.ask}>Ask on WhatsApp</span>
          </WaLink>
        ))}
      </div>
    </section>
  )
}
