import type { Project } from '@/content/projects'
import { Diagonal } from './Icons'
import { Img } from './Img'
import { PageLink } from './PageLink'
import s from './ProjectCard.module.css'

export function ProjectCard({ p, href, level = 'h3', first }: { p: Project; href?: string; level?: 'h2' | 'h3'; first?: boolean }) {
  const H = level
  const inside = (
    <>
      <span className={`${s.side} ${s.left} ${p.crops ? s.cropLeft : ''}`}><Img name={p.left} sizes="(max-width: 639px) 160px, 210px" /></span>
      <span className={`${s.side} ${s.right} ${p.crops ? s.cropRight : ''}`}><Img name={p.right} sizes="(max-width: 639px) 160px, 210px" /></span>
      <span className={s.main}><Img name={p.main} alt={p.alt} sizes="(max-width: 639px) 70vw, 380px" priority={first} /></span>
      <span className={s.sleeve}>
        <span><H>{p.title}</H><span>{p.subtitle}</span></span>
        {/* The design has an arrow on every card but this one. */}
        {p.id !== 'medco' && <i className={href ? undefined : s.plain}><Diagonal size={20} /></i>}
      </span>
    </>
  )
  return <div className={s.box}>{href ? <PageLink href={href} className={s.card}>{inside}</PageLink> : <div className={s.card}>{inside}</div>}</div>
}
