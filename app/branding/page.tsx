import { pageMeta } from '@/lib/seo'
import { TestPanel } from '@/components/ui/TestPanel'
import { Board } from '@/sections/Board'
import { BrandingPrices } from '@/sections/BrandingPrices'
import { BrandWall } from '@/sections/BrandWall'
import { Planex } from '@/sections/Planex'

export const metadata = pageMeta('branding')

export default function Branding() {
  return (
    <>
      <BrandWall />
      <Planex />
      <Board />
      <BrandingPrices />
      <TestPanel kind="branding" />
    </>
  )
}
