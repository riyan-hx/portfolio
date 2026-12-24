'use client'
import { useEffect, useState } from 'react'
import { filters } from '@/content/filters'
import type { CardProject } from '@/content/projects'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './WorkFilter.module.css'

type Key = (typeof filters)[number]['key']

export function WorkFilter({ projects }: { projects: CardProject[] }) {
  const match = (key: Key) => projects.filter((p) => key === 'all' || p.kind === key)
  const [show, setShow] = useState<Key>('all')
  const [said, say] = useState('')

  useEffect(() => {
    const asked = new URLSearchParams(location.search).get('show')
    const found = filters.find((f) => f.key === asked)
    if (found) setShow(found.key)
  }, [])

  const choose = (key: Key) => {
    setShow(key)
    const n = match(key).length
    say(`${n} project${n === 1 ? '' : 's'}`)
    history.replaceState(history.state, '', key === 'all' ? location.pathname : `?show=${key}`)
  }

  return (
    <section className={`wrap ${s.section}`} data-section="top">
      <SectionHead h1 title="See the work first" text="Websites, apps, dashboards and branding. Pick the kind you need." className={s.head} />
      <div role="group" aria-label="Show" className={s.chips}>
        {filters.map((f) => (
          <button key={f.key} aria-pressed={show === f.key} onClick={() => choose(f.key)}>
            {f.label} <span>{match(f.key).length}</span>
          </button>
        ))}
      </div>
      <p className="sr" role="status">{said}</p>
      <div className={s.grid}>
        {projects.map((p, i) => {
          const off = show !== 'all' && p.kind !== show
          return (
            <div key={p.slug} className={s.cell} data-off={off ? '' : undefined} inert={off}>
              <ProjectCard p={p} level="h2" first={i === 0} />
            </div>
          )
        })}
      </div>
    </section>
  )
}
