import { pageMeta } from '@/lib/seo'
import { TestPanel } from '@/components/ui/TestPanel'
import { AboutMe } from '@/sections/AboutMe'
import { Ideas } from '@/sections/Ideas'
import { Psycon } from '@/sections/Psycon'
import { Recognition } from '@/sections/Recognition'
import { Story } from '@/sections/Story'

export const metadata = pageMeta('about')

export default function About() {
  return (
    <>
      <AboutMe />
      <Story />
      <Psycon />
      <Recognition />
      <Ideas />
      <TestPanel />
    </>
  )
}
