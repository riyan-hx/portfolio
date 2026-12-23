'use client'
import { useEffect, useRef } from 'react'
import { week } from '@/content/prices'
import { StepIcon } from '@/components/ui/Icons'
import s from './Week.module.css'

const LINE = 'M 290 0 C 300 130 530 130 530 270 C 530 380 0 330 0 440 C 0 560 230 570 230 490 C 230 430 140 440 155 510 C 175 600 490 520 490 610 C 490 720 30 680 30 790 C 30 900 410 850 410 960 C 410 1050 230 1050 220 1120'
const SAMPLES = 400

export function Week() {
  const root = useRef<HTMLElement>(null)
  const curve = useRef<SVGPathElement>(null)
  const straight = useRef<HTMLSpanElement>(null)

  // The tip of the line stays level with one height on the screen while the page moves.
  useEffect(() => {
    const el = root.current!, path = curve.current!, bar = straight.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const steps = [...el.querySelectorAll<HTMLElement>('li')]

    // The path loops back on itself, so keep the lowest point reached for each length.
    const full = path.getTotalLength()
    const reach: number[] = []
    for (let i = 0, low = 0; i <= SAMPLES; i++) reach.push((low = Math.max(low, path.getPointAtLength((full * i) / SAMPLES).y)))
    const lengthAt = (y: number) => {
      if (y <= 0) return 0
      const i = reach.findIndex((r) => r >= y)
      if (i < 1) return i === 0 ? 0 : full
      const part = (y - reach[i - 1]) / (reach[i] - reach[i - 1] || 1)
      return (full * (i - 1 + part)) / SAMPLES
    }

    let now: number | null = null, frame = 0, seen = false
    let height = 1, wide = true, barTop = 0, barHeight = 1, dots: number[] = []
    const measure = () => {
      const top = el.getBoundingClientRect().top
      height = el.offsetHeight
      wide = innerWidth >= 1080
      const b = bar.parentElement!.getBoundingClientRect()
      barTop = b.top - top
      barHeight = b.height
      dots = steps.map((li) => { const c = li.querySelector('i')!; return li.offsetTop + c.offsetTop + c.offsetHeight / 2 })
    }
    const draw = () => {
      frame = 0
      const eye = Math.min(innerWidth >= 1080 ? 560 : innerWidth >= 640 ? 680 : 520, innerHeight * .7)
      const want = eye - el.getBoundingClientRect().top
      now = now === null ? want : now + (want - now) * .22
      if (Math.abs(want - now) < .5) now = want
      if (wide) path.style.strokeDashoffset = String(full - lengthAt((now / height) * 1120))
      else bar.style.transform = `scaleY(${Math.min(1, Math.max(0, (now - barTop) / barHeight))})`
      steps.forEach((li, i) => li.toggleAttribute('data-in', now! >= dots[i]))
      if (now !== want && seen) next()
    }
    const next = () => { frame ||= requestAnimationFrame(draw) }
    const move = () => { if (seen) next() }
    const resize = () => { measure(); next() }

    path.style.strokeDasharray = `${full}`
    measure()
    el.setAttribute('data-live', '')
    draw()
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; next() })
    const ro = new ResizeObserver(resize)
    io.observe(el)
    ro.observe(el)
    addEventListener('scroll', move, { passive: true })
    addEventListener('resize', resize)
    return () => {
      io.disconnect(); ro.disconnect(); cancelAnimationFrame(frame)
      removeEventListener('scroll', move); removeEventListener('resize', resize)
      el.removeAttribute('data-live')
      path.style.strokeDasharray = path.style.strokeDashoffset = bar.style.transform = ''
    }
  }, [])

  return (
    <section ref={root} className={s.section} data-section="week">
      <h2 className={s.title}>A simple website <br className="only-desktop" />in about a week</h2>
      <svg className={s.line} viewBox="0 0 530 1120" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="week" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1120">
            <stop stopColor="#2f62ff" /><stop offset=".6" stopColor="#7f83ff" /><stop offset="1" stopColor="#ff9a76" />
          </linearGradient>
        </defs>
        <path d={LINE} stroke="#1d43d8" strokeOpacity=".12" />
        <path ref={curve} d={LINE} stroke="url(#week)" />
      </svg>
      <div className={s.body}>
      <span className={s.bar} aria-hidden="true"><span ref={straight} /></span>
      <ol>
        {week.map((w, i) => (
          <li key={w.step} data-left={i % 2 ? '' : undefined} style={{ '--x': w.x, '--y': w.y } as React.CSSProperties}>
            <i data-last={w.icon === 'yours' ? '' : undefined}><StepIcon name={w.icon} /></i>
            <div>
              <span>{w.day}</span>
              <h3>{w.step}</h3>
              <p>{w.text}</p>
            </div>
          </li>
        ))}
      </ol>
      </div>
    </section>
  )
}
