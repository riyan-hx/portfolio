'use client'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import { links, pages } from '@/content/site'
import { messages } from '@/content/messages'
import { track } from '@/lib/analytics'
import { look } from '../ui/Button'
import { Img } from '../ui/Img'
import { PageLink } from '../ui/PageLink'
import { WaLink } from '../ui/WaLink'
import s from './Footer.module.css'

const Postmark = () => (
  <svg viewBox="0 0 190 110" className={s.postmark} fill="none" stroke="#5f574e" strokeWidth="1.5" aria-hidden="true">
    <circle cx="51" cy="55" r="49" /><circle cx="51" cy="55" r="35" />
    {[35, 55, 75].map((y) => <path key={y} d={`M${y === 55 ? 100 : 96} ${y}q11-10 22 0t22 0 22 0 22 0`} />)}
    <text x="51" y="60" textAnchor="middle" fill="#5f574e" stroke="none" fontSize="15" fontWeight="500">2026</text>
  </svg>
)

export function Footer() {
  const path = usePathname()
  const [over, setOver] = useState(false)
  const front = useRef<HTMLButtonElement>(null)
  const back = useRef<HTMLButtonElement>(null)

  const turn = (to: boolean) => {
    setOver(to)
    // The new side is still inert until React has drawn it.
    requestAnimationFrame(() => requestAnimationFrame(() => (to ? back : front).current?.focus({ preventScroll: true })))
  }

  const other = [
    { label: 'Book a call', href: links.call, track: () => track('call_click', { page: path }) },
    { label: 'Email', href: links.email, track: () => track('email_click', { page: path }) },
    { label: 'LinkedIn', href: links.linkedin },
    { label: 'Instagram', href: links.instagram },
    { label: 'GitHub', href: links.github },
    { label: 'Dribbble', href: links.dribbble },
    { label: 'X', href: links.x },
    { label: 'Contra', href: links.contra },
    { label: 'Freelancer', href: links.freelancer },
  ].filter((l) => l.href)

  return (
    <footer className={s.footer} data-section="footer">
      <div className={s.scene}>
        <div className={s.card} data-over={over ? '' : undefined}>
          <div className={s.front} inert={over}>
            <div className={s.message}>
              <p>Hi!</p>
              <p>You made it to the end.<br />Send me your website, or your Instagram if you don’t have one. I’ll tell you what a stranger sees in five seconds.</p>
            </div>
            <p className={s.sign}>Riyan</p>
            <span className={s.fold} />
            <Postmark />
            <span className={s.stamp}><Img name="card-future-calicut" sizes="122px" /></span>
            <dl className={s.address}>
              <div><dt>To</dt><dd>You</dd></div>
              <div><dt>At</dt><dd>Your business</dd></div>
              <div><dt>From</dt><dd>Riyan Saffeekh, Kerala<span className="only-desktop">, INDIA</span></dd></div>
            </dl>
            <div className={s.buttons}>
              <WaLink message={messages.postcard} place="postcard" className={look('primary')}>Write back on WhatsApp</WaLink>
              <button ref={front} className={look('secondary')} onClick={() => turn(true)}>Turn it over</button>
            </div>
          </div>
          <div className={s.picture} inert={!over}>
            <div>
              <Img name="brand-flags" sizes="(max-width: 719px) 90vw, 1100px" alt="Future Calicut flags along a path lined with palm trees" />
              <p>Hello from Kozhikode</p>
              <button ref={back} className={look('secondary')} onClick={() => turn(false)}>Read the message</button>
            </div>
          </div>
        </div>
      </div>
      <nav className={s.links} aria-label="Footer">
        <ul>
          {pages.map((p) => (
            <li key={p.key}>{path === p.href ? <span aria-current="page">{p.label}</span> : <PageLink href={p.href} aria-current={path.startsWith(p.href) ? true : undefined}>{p.label}</PageLink>}</li>
          ))}
        </ul>
        <ul>
          {other.map((l) => (
            <li key={l.label}><a href={l.href} onClick={l.track} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label}</a></li>
          ))}
        </ul>
      </nav>
    </footer>
  )
}
