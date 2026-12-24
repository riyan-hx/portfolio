import { prints } from '@/content/branding'
import { Img } from '@/components/ui/Img'
import { Note } from '@/components/ui/Note'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Board.module.css'

export function Board() {
  return (
    <section className={s.section} data-section="board">
      <div className="wrap">
        <SectionHead title="And a few more" text="The same designer as your website, so it all matches."><Note className="only-desktop">go on, pick one up</Note></SectionHead>
      </div>
      <ul className={s.board} aria-label="More designs" tabIndex={0}>
        {prints.map((p) => (
          <li key={p.img} data-wide={p.iw > 300 ? '' : undefined}
            style={{ '--x': p.x + (p.w - p.iw - 16) / 2, '--y': p.y + (p.h - p.ih - 16) / 2, '--w': p.iw + 16, '--h': p.ih + 16, '--tilt': `${p.tilt}deg`, '--tape': `${p.tape - p.tilt}deg`, order: p.swipe } as React.CSSProperties}>
            <figure>
              <Img name={p.img} alt={p.alt ?? p.label} sizes="(max-width: 1079px) 380px, 522px" />
              {p.label && <figcaption>{p.label}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      <div className="wrap"><Note className={`not-desktop ${s.swipe}`}>swipe through them</Note></div>
    </section>
  )
}
