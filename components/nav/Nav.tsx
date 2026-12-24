'use client'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { pages, type PageKey } from '@/content/site'
import { messages } from '@/content/messages'
import { peeks } from '@/content/nav'
import { useHover } from '@/lib/hooks'
import { Img } from '../ui/Img'
import { WhatsApp } from '../ui/Icons'
import { PageLink } from '../ui/PageLink'
import { WaLink } from '../ui/WaLink'
import { look } from '../ui/Button'
import s from './Nav.module.css'

export function Nav() {
  const path = usePathname()
  const current = pages.find((p) => path.startsWith(p.href))?.key
  // On a project page Work looks selected but still leads to the Work page.
  const mark = (p: { key: PageKey; href: string }) => (p.key !== current ? undefined : path === p.href ? 'page' as const : true)
  const canHover = useHover()

  // Desktop peek
  const [armed, arm] = useState(false)
  const [peek, setPeek] = useState<PageKey | null>(null)
  const [over, setOver] = useState<PageKey | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const list = useRef<HTMLUListElement>(null)
  const [box, setBox] = useState<{ x: number; w: number } | null>(null)

  const target = over ?? current
  useLayoutEffect(() => {
    const place = () => {
      const a = list.current?.querySelector<HTMLElement>(`[data-key='${target}']`)
      setBox(a ? { x: a.offsetLeft, w: a.offsetWidth } : null)
    }
    place()
    document.fonts?.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [target])

  const enter = (key: PageKey) => {
    if (!canHover) return
    arm(true)
    setOver(key)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPeek(pages.some((p) => p.key === key && p.href === path) ? null : key), peek ? 0 : 80)
  }
  const leave = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { setPeek(null); setOver(null) }, 150)
  }

  // Phone and tablet menu
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const close = useCallback((back = false) => { setOpen(false); if (back) button.current?.focus() }, [])

  useEffect(() => { setOpen(false); setPeek(null); setOver(null); clearTimeout(timer.current) }, [path])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setPeek(null); if (open) close(true) }
      if (e.key !== 'Tab' || !open) return
      // Move focus by hand: Safari skips links on Tab, and does not focus a button that was tapped.
      e.preventDefault()
      const all = [...nav.current!.querySelectorAll<HTMLElement>('[data-trap]')]
      const at = Math.max(0, all.indexOf(document.activeElement as HTMLElement))
      all[(at + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus()
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open, close])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    const wide = matchMedia('(min-width: 1080px)')
    const f = () => wide.matches && setOpen(false)
    wide.addEventListener('change', f)
    return () => { root.style.overflow = ''; wide.removeEventListener('change', f) }
  }, [open])

  return (
    <header className={s.header}>
      {open && <div className={s.away} onClick={() => close()} />}
      <nav ref={nav} className={s.nav} aria-label="Main">
        <PageLink href="/" className={s.home} aria-label="Riyan, home" aria-current={path === '/' ? 'page' : undefined}>Riyan</PageLink>

        <div className={s.middle} onPointerLeave={leave}>
          <ul ref={list} className={`${s.links} ${s.glass}`} data-measured={box ? '' : undefined}>
            <li aria-hidden="true" className={s.highlight} style={box ? { transform: `translateX(${box.x}px)`, width: box.w, opacity: 1 } : undefined} />
            {pages.map((p) => (
              <li key={p.key}>
                <PageLink href={p.href} data-key={p.key} aria-current={mark(p)} onPointerEnter={() => enter(p.key)}>{p.label}</PageLink>
              </li>
            ))}
          </ul>
          {armed && canHover && pages.map((p) => (
            <div key={p.key} className={s.peek} data-page={p.key} data-open={peek === p.key ? '' : undefined} aria-hidden="true"
              onPointerEnter={() => { clearTimeout(timer.current); setOver(p.key) }}>
              {peeks[p.key].cards.map((c, i) => (
                <PageLink key={i} href={p.href} tabIndex={-1} className={`${s.card} ${c.price ? s.priced : ''}`} style={{ background: c.colour }}>
                  {c.back && <Img name={c.back} sizes="180px" />}
                  {c.img && <Img name={c.img} sizes="220px" className={c.back ? s.screen : undefined} />}
                  {c.price && <><span>{c.title}</span><b>{c.price}</b></>}
                </PageLink>
              ))}
              <span className={s.note}>{peeks[p.key].note}</span>
            </div>
          ))}
        </div>

        <div className={s.right}>
          <WaLink message={messages.hello} place="nav" className={`${s.whatsapp} ${s.glass}`} aria-label="WhatsApp me">
            <span className={s.circle}><WhatsApp /></span>
            <span className={s.label}>WhatsApp me</span>
          </WaLink>
          <button ref={button} data-trap className={`${s.menu} ${s.glass}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <i /><i />
          </button>
        </div>

        <div id="menu" className={s.panel} data-open={open ? '' : undefined} inert={!open}>
          <ul>
            {pages.map((p) => {
              const c = peeks[p.key].menu
              return (
                <li key={p.key}>
                  <PageLink href={p.href} data-trap aria-current={mark(p)} onClick={() => close()}>
                    <span className={s.tile}>
                      {c.img && open ? <Img name={c.img} sizes="180px" /> : c.price ? <><span>{c.title}</span><b>{c.price}</b></> : null}
                    </span>
                    {p.label}
                  </PageLink>
                </li>
              )
            })}
          </ul>
          <WaLink message={messages.hello} place="menu" data-trap className={look('primary', s.big)} onClick={() => close()}>WhatsApp me</WaLink>
        </div>
      </nav>
    </header>
  )
}
