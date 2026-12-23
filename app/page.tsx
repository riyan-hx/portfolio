import { pageMeta } from '@/lib/seo'
import { Brands } from '@/sections/Brands'
import { Closer } from '@/sections/Closer'
import { Game } from '@/sections/Game'
import { Hero } from '@/sections/Hero'
import { Laurels } from '@/sections/Laurels'
import { Planner } from '@/sections/Planner'
import { Products } from '@/sections/Products'
import { Psycon } from '@/sections/Psycon'
import { PriceStrip, Recognition } from '@/sections/Recognition'
import { Statement } from '@/sections/Statement'
import { Story } from '@/sections/Story'
import { Questions, Talk } from '@/sections/Talk'
import { Websites } from '@/sections/Websites'
import { Work } from '@/sections/Work'
import { TestPanel } from '@/components/ui/TestPanel'

export const metadata = pageMeta('home')

export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <Laurels />
      <Statement />
      <Work />
      <Websites />
      <Products />
      <Recognition />
      <PriceStrip />
      <Game />
      <Planner />
      <Psycon />
      <Story />
      <Talk />
      <Questions />
      <Closer />
      <TestPanel />
    </>
  )
}
