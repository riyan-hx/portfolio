import { pageMeta } from '@/lib/seo'
import { TestPanel } from '@/components/ui/TestPanel'
import { Compare } from '@/sections/Compare'
import { PriceTool } from '@/sections/PriceTool'
import { Questions } from '@/sections/Talk'
import { Week } from '@/sections/Week'

export const metadata = pageMeta('prices')

export default function Prices() {
  return (
    <>
      <PriceTool />
      <Compare />
      <Week />
      <Questions top />
      <TestPanel />
    </>
  )
}
