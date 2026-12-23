'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, type ComponentProps } from 'react'

let arrived: (() => void) | null = null

/** Sits in the layout and tells the dissolve when the new page is in place. */
export function PageWatcher() {
  const path = usePathname()
  useEffect(() => { arrived?.(); arrived = null }, [path])
  return null
}

/** A link to another page of the site. The old page dissolves into the new one. */
export function PageLink({ href, onClick, ...rest }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const router = useRouter()
  const path = usePathname()
  return (
    <Link
      {...rest}
      href={href}
      onClick={(e) => {
        onClick?.(e)
        const plain = !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
        if (!plain || href === path || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        e.preventDefault()
        document.startViewTransition(() => new Promise<void>((done) => {
          arrived = done
          // Never hold the old page for long on a slow network.
          setTimeout(done, 1500)
          router.push(href)
        })).finished.catch(() => {})
      }}
    />
  )
}
