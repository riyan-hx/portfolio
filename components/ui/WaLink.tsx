'use client'
import type { AnchorHTMLAttributes } from 'react'
import { track } from '@/lib/analytics'
import { wa } from '@/lib/whatsapp'

type Props = { message: string; place: string } & AnchorHTMLAttributes<HTMLAnchorElement>

export function WaLink({ message, place, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      href={wa(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        track('whatsapp_click', { place, page: location.pathname })
        onClick?.(e)
      }}
    />
  )
}
