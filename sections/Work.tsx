import { projectCount, projects } from '@/content/projects'
import { Button } from '@/components/ui/Button'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Work.module.css'

export function Work() {
  return (
    <section id="work" className={`wrap ${s.section}`} data-section="work">
      <SectionHead title="Work that explains itself" />
      <div className={s.grid}>
        {projects.filter((p) => p.homeHref).map((p) => <ProjectCard key={p.id} p={p} href={p.homeHref} />)}
      </div>
      <Button href="/work" look="secondary" className={s.all}>See all {projectCount} projects</Button>
    </section>
  )
}
