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
      <Websites />
      <Products />
      <TestPanel kind="work" />
    </>
  )
}
