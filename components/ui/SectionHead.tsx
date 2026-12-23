import type { ReactNode } from 'react'
import s from './SectionHead.module.css'

/** Section title, one line of text and an optional handwritten note at the end of the row. */
export function SectionHead({ title, text, children, id, h1, className = '' }: { title: ReactNode; text?: string; children?: ReactNode; id?: string; h1?: boolean; className?: string }) {
  const H = h1 ? 'h1' : 'h2'
  return (
    <div className={`${s.head} ${h1 ? s.page : ''} ${className}`}>
      <div>
        <H id={id}>{title}</H>
        {text && <p>{text}</p>}
      </div>
      {children}
    </div>
  )
}
