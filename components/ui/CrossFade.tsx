'use client'
import { useEffect, useState } from 'react'
import { Img } from './Img'
import s from './CrossFade.module.css'

/** Shows one picture and fades to the next once it has loaded. `warm` loads a picture ahead of time. */
export function CrossFade({ name, warm, sizes, alt, ms = 450, className = '' }: { name: string; warm?: string | null; sizes: string; alt?: string; ms?: number; className?: string }) {
  const [seen, setSeen] = useState([name])
  const [loaded, setLoaded] = useState<string[]>([name])
  const [shown, setShown] = useState(name)

  useEffect(() => { setSeen((l) => [...new Set([...l, name, ...(warm ? [warm] : [])])]) }, [name, warm])
  useEffect(() => { if (loaded.includes(name)) setShown(name) }, [name, loaded])

  return (
    <span className={`${s.box} ${className}`}>
      {seen.map((n) => (
        <span key={n} data-on={n === shown ? '' : undefined} aria-hidden={n !== shown} style={{ transitionDuration: `${ms}ms` }}>
          <Img name={n} sizes={sizes} alt={n === name ? alt : ''} priority={n !== seen[0]} onLoad={() => setLoaded((l) => (l.includes(n) ? l : [...l, n]))} />
        </span>
      ))}
    </span>
  )
}
