import type { CardProject } from '@/content/projects'
import { Diagonal } from './Icons'
import { Img } from './Img'
import { PageLink } from './PageLink'
import s from './ProjectCard.module.css'

export function ProjectCard({ p, level = 'h3', first }: { p: CardProject; level?: 'h2' | 'h3'; first?: boolean }) {
  const H = level
  const inside = (
    <>
      <span className={`${s.side} ${s.left} ${p.crops ? s.cropLeft : ''}`}><Img name={p.left} sizes="(max-width: 639px) 160px, 240px" /></span>
      <span className={`${s.side} ${s.right} ${p.crops ? s.cropRight : ''}`}><Img name={p.right} sizes="(max-width: 639px) 160px, 240px" /></span>
      <span className={s.main}><Img name={p.main} sizes="(max-width: 639px) 70vw, 435px" priority={first} /></span>
      <span className={s.sleeve}>
        <span><H>{p.title}</H><span>{p.subtitle}</span></span>
        <i><Diagonal size={20} /></i>
      </span>
    </>
  )
  const name = `${p.title}, ${p.subtitle[0].toLowerCase()}${p.subtitle.slice(1)}`
  return <div className={s.box}><PageLink href={`/work/${p.slug}?utm_source=portfolio&utm_medium=internal&utm_campaign=project&utm_content=${p.slug}`} className={s.card} data-cursor="have a look" aria-label={name}>{inside}</PageLink></div>
}
