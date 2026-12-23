import type { Metadata } from 'next'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = { title: 'This page isn’t here. Riyan', robots: { index: false } }

export default function NotFound() {
  return (
    <section className="wrap missing" data-section="missing">
      <h1>This page isn’t here.</h1>
      <Button href="/">Go home</Button>
    </section>
  )
}
