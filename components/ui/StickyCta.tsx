import { messages } from '@/content/messages'
import { inr, price } from '@/content/prices'
import { WaLink } from './WaLink'
import styles from './StickyCta.module.css'

export function StickyCta() {
  return (
    <div className={styles.bar}>
      <span className={styles.text}>
        <strong>First screen {inr(price.firstScreen)}</strong>
        <small>Homepage/app · 3 days</small>
      </span>
      <WaLink className={styles.cta} message={messages.firstScreen} place="sticky mobile">
        WhatsApp me
      </WaLink>
    </div>
  )
}
