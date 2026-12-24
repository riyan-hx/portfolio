import { messages } from '@/content/messages'
import { cards, nextProjects, priceLines, type Project, type Wide } from '@/content/projects'
import { Button } from '@/components/ui/Button'
import { Img } from '@/components/ui/Img'
import { Note } from '@/components/ui/Note'
import { Opened } from '@/components/ui/Opened'
import { PageLink } from '@/components/ui/PageLink'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Swipe } from '@/components/ui/Swipe'
import s from './ProjectPage.module.css'

const FULL = '(max-width: 639px) 92vw, (max-width: 1199px) 94vw, 1280px'

const TwoLines = ({ lines }: { lines: string[] }) => <><span>{lines[0]}</span> <span className={s.second}>{lines[1]}</span></>

function WideBlock({ title, wide }: { title: string; wide: Wide }) {
  const [first] = wide.items
  switch (wide.type) {
    case 'scroll-window':
      return (
        <div className={s.window}>
          <div>
            <i className={s.bar} />
            <div className={s.scroll} tabIndex={0} role="region" aria-label={`${title} full page, scrollable`}>
              <Img name={first.image} alt={first.alt} sizes="(max-width: 639px) 86vw, (max-width: 1079px) 84vw, 1100px" />
            </div>
          </div>
        </div>
      )
    case 'wide-picture':
      return <div className={s.picture}><Img name={first.image} alt={first.alt} sizes={FULL} /></div>
    case 'picture-in-panel':
      return <div className={s.inPanel}><Img name={first.image} alt={first.alt} sizes={FULL} /></div>
    case 'picture-grid':
      return <div className={s.pictures}>{wide.items.map((w) => <span key={w.image}><Img name={w.image} alt={w.alt} sizes="(max-width: 639px) 92vw, 826px" /></span>)}</div>
    case 'three-phones':
      return (
        <Swipe label={wide.title} className={s.phones}>
          {wide.items.map((w) => (
            <li key={w.image}>
              <span><Img name={w.image} alt={w.alt} sizes="280px" /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </Swipe>
      )
    case 'page-strip':
      return (
        <Swipe label={`${title} brochure pages`} className={s.strip}>
          {wide.items.map((w) => <li key={w.image}><Img name={w.image} alt={w.alt} sizes="320px" /></li>)}
        </Swipe>
      )
  }
}

export function ProjectPage({ p }: { p: Project }) {
  const { wide } = p
  const next = nextProjects(p)
  return (
    <>
      <Opened project={p.slug} />
      <section className={`wrap ${s.top}`} data-section="top">
        <nav aria-label="Breadcrumb" className={s.crumbs}>
          <PageLink href="/work">Work</PageLink><i /><span aria-current="page">{p.title}</span>
        </nav>
        <h1><TwoLines lines={p.headline} /></h1>
        <p>{p.intro}</p>
        <div className={s.main}><Img name={p.main} alt={p.alt} sizes={FULL} priority /></div>
        <dl className={s.facts}>
          {Object.entries(p.facts).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>

      <section className={`wrap ${s.section} ${s.idea}`} data-section="idea">
        <div>
          <h2><TwoLines lines={p.idea.title} /></h2>
          <p>{p.idea.text}</p>
        </div>
        <div>
          <p className={s.stranger}><span>what a stranger gets in 5 seconds</span></p>
          <ul className={s.seconds}>
            {p.fiveSeconds.map((f) => <li key={f.time}><span>{f.time}</span><div><b>{f.title}</b><p>{f.text}</p></div></li>)}
          </ul>
        </div>
      </section>

      {wide && (
        <section className={`wrap ${s.section}`} data-section="wide">
          <div className={`${s.head} ${wide.handwritten ? s.withNote : ''}`}>
            <h2>{wide.title}</h2>
            {wide.handwritten && <Note className={s.note}>{wide.handwritten}</Note>}
          </div>
          <WideBlock title={p.title} wide={wide} />
          {!p.details.length && p.note && <p className={s.small}>{p.note}</p>}
        </section>
      )}

      {p.details.length > 0 && (
        <section className={`wrap ${s.section} ${s.details}`} data-section="details">
          {p.details.map((d) => (
            <div key={d.title} className={s.detail}>
              <div
                className={`${s.frame} ${d.background ? s.panel : ''}`} data-bare={d.width === '100%' ? '' : undefined} data-cut={d.top ? '' : undefined}
                style={{ background: d.background, '--w': d.width, '--h': d.height, '--top': d.top } as React.CSSProperties}
              >
                <Img name={d.image} alt={d.alt} sizes="(max-width: 639px) 92vw, (max-width: 1079px) 58vw, 750px" />
              </div>
              <div className={s.words}><h3>{d.title}</h3><p>{d.text}</p></div>
            </div>
          ))}
          {p.note && <p className={s.small}>{p.note}</p>}
        </section>
      )}

      <section className={`wrap ${s.section}`} data-section="want">
        <div className={s.want}>
          <h2>Want one like this?</h2>
          <p>{priceLines[p.priceLine]}</p>
          <div>
            <Button look="gradient" message={messages.project(p.title)} place="project" page={p.slug}>WhatsApp me about it</Button>
            <Button look="white" href="/prices" className={s.prices}>See prices</Button>
          </div>
        </div>
      </section>

      <section className={`wrap ${s.section} ${s.more}`} data-section="more">
        <div className={s.head}>
          <h2>Keep looking</h2>
          <PageLink href="/work" className={s.all}>All work</PageLink>
        </div>
        <div className={s.cards}>{cards.filter((c) => next.some((n) => n.slug === c.slug)).sort((a, b) => next.findIndex((n) => n.slug === a.slug) - next.findIndex((n) => n.slug === b.slug)).map((c) => <ProjectCard key={c.slug} p={c} />)}</div>
      </section>
    </>
  )
}
