import { talk } from '@/content/home'
import { messages } from '@/content/messages'
import { Button } from '@/components/ui/Button'
import { Faq } from '@/components/ui/Faq'
import s from './Talk.module.css'

export function Talk() {
  return (
    <section className={`wrap ${s.talk}`} data-section="talk">
      <h2>You’ll talk to me, <br className="only-desktop" />start to finish</h2>
      <div>
        <p>{talk.text}</p>
        <Button message={messages.hello} place="talk" look="gradient" className={s.button}>WhatsApp me</Button>
      </div>
    </section>
  )
}

export function Questions({ top }: { top?: boolean }) {
  return (
    <section className={`wrap ${s.questions} ${top ? s.top : ''}`} data-section="questions">
      <h2>Common <br className="only-desktop" />questions</h2>
      <Faq />
    </section>
  )
}
