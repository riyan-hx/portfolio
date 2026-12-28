import { messages } from '@/content/messages'
import { links } from '@/content/site'
import { Button } from '@/components/ui/Button'
import { Img } from '@/components/ui/Img'
import { Note } from '@/components/ui/Note'
import s from './AboutMe.module.css'

export function AboutMe() {
  return (
    <section className={`wrap ${s.section}`} data-section="top">
      <div className={s.words}>
        <h1>Hi, I’m Riyan Saffeekh</h1>
        <p className={s.lead}>I study engineering, design for clients and run my own startup, Lumid AI.</p>
        <p className={s.body}>I’m a freelance UI/UX and brand designer in Kozhikode (Calicut), Kerala. I know what it’s like to launch on a small budget, so I’ll tell you what to pay for now and what can wait.</p>
        <p className={s.promise}>You’ll talk to me, start to finish.</p>
        <div className={s.buttons}>
          <Button message={messages.hello} place="about me">WhatsApp me</Button>
          <Button href={links.linkedin} look="secondary">See my LinkedIn</Button>
        </div>
      </div>
      <div className={s.photo}>
        <Img name="riyan-at-psycon" alt="Riyan Saffeekh at PSYCON 2026" sizes="(max-width: 639px) 100vw, 522px" priority />
        <Note tilt={-3} className={s.note}>me, at our event PSYCON</Note>
      </div>
    </section>
  )
}
