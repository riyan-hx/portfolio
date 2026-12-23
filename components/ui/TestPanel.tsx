'use client'
import { useId, useState } from 'react'
import { testPanel, type TestKind } from '@/content/home'
import { track } from '@/lib/analytics'
import { testMessage, wa } from '@/lib/whatsapp'
import { look } from './Button'
import s from './TestPanel.module.css'

export function TestPanel({ kind = 'default' }: { kind?: TestKind }) {
  const t = testPanel[kind]
  const id = useId()
  const [typed, setTyped] = useState('')
  return (
    <section className={s.section} data-section="test">
      <div className={`wrap ${s.panel}`}>
        <h2>{t.title[0]}<br />{t.title[1]}</h2>
        <p>{t.text}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            track('test_site_submit', { page: location.pathname })
            window.open(wa(testMessage(typed, kind === 'branding')), '_blank', 'noopener,noreferrer')
          }}
        >
          <label htmlFor={id} className="sr">{t.label}</label>
          <input
            id={id} type="text" value={typed} maxLength={200} placeholder={t.field} autoComplete="off"
            onChange={(e) => setTyped(e.target.value)}
            {...(t.url ? { inputMode: 'url' as const, autoCapitalize: 'none', autoCorrect: 'off', spellCheck: false } : {})}
          />
          <button className={look('gradient', s.send)}>{t.button}</button>
        </form>
        <small>{t.small}</small>
      </div>
    </section>
  )
}
