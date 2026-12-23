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
      <div className="room" style={{ '--room': '76px' } as React.CSSProperties}><Story /></div>
      <div className="room" style={{ '--room': '43px' } as React.CSSProperties}><Psycon /></div>
      <div className="room" style={{ '--room': '110px' } as React.CSSProperties}><Recognition /></div>
      <Ideas />
      <TestPanel />
    </>
  )
}
