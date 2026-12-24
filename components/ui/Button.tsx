import type { ReactNode } from 'react'
import { PageLink } from './PageLink'
import { WaLink } from './WaLink'
import s from './Button.module.css'

export type Look = 'primary' | 'secondary' | 'gradient' | 'white'
export const look = (l: Look, extra = '') => `${s.btn} ${s[l]} ${extra}`

type Props = { children: ReactNode; look?: Look; className?: string }

/** A button that goes to a page, another site, or WhatsApp. */
export function Button({ children, look: l = 'primary', className, ...to }: Props & ({ href: string } | { message: string; place: string; page?: string })) {
  const c = look(l, className)
  if ('message' in to) return <WaLink message={to.message} place={to.place} page={to.page} className={c}>{children}</WaLink>
  if (to.href.startsWith('/')) return <PageLink href={to.href} className={c}>{children}</PageLink>
  return <a href={to.href} className={c} target="_blank" rel="noopener noreferrer">{children}</a>
}
