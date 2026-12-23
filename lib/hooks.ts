'use client'
import { useEffect, useState, type RefObject } from 'react'

/** Always false on the server, so the first paint matches. */
export function useMedia(query: string) {
  const [on, set] = useState(false)
  useEffect(() => {
    const m = window.matchMedia(query)
    const f = () => set(m.matches)
    f()
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [query])
  return on
}
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')
export const useHover = () => useMedia('(hover: hover) and (pointer: fine)')

/** True while the element is on screen and the tab is visible. */
export function useOnScreen(ref: RefObject<Element | null>, margin = '0px') {
  const [on, set] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let seen = false
    const f = () => set(seen && !document.hidden)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; f() }, { rootMargin: margin })
    io.observe(el)
    document.addEventListener('visibilitychange', f)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', f) }
  }, [ref, margin])
  return on
}
