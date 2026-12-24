import { cards } from '@/content/projects'
import { pageMeta } from '@/lib/seo'
import { TestPanel } from '@/components/ui/TestPanel'
import { Products } from '@/sections/Products'
import { Websites } from '@/sections/Websites'
import { WorkFilter } from '@/sections/WorkFilter'

export const metadata = pageMeta('work')

export default function Work() {
  return (
    <>
      <WorkFilter projects={cards} />
      <div className="room" style={{ '--room': '113px' } as React.CSSProperties}><Websites /></div>
      <div className="room" style={{ '--room': '66px' } as React.CSSProperties}><Products /></div>
      <TestPanel kind="work" />
    </>
  )
}
