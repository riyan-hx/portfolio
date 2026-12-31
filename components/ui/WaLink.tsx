'use client'
import type { AnchorHTMLAttributes } from 'react'
import { track } from '@/lib/analytics'
import { wa } from '@/lib/whatsapp'

type Props = { message: string; place: string; page?: string } & AnchorHTMLAttributes<HTMLAnchorElement>

export function WaLink({ message, place, page, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      href={wa(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        const q = new URLSearchParams(location.search); const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].filter((k) => q.get(k)).map((k) => `${k}=${q.get(k)}`).join(' ').slice(0, 160); if (utm) e.currentTarget.href = wa(`${message} [${utm}]`); track('whatsapp_click', { place, page: page ?? location.pathname })
        onClick?.(e)
      }}
    />
  )
}
