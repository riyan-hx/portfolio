import { messages } from '@/content/messages'
import { compare as c } from '@/content/prices'
import { Button } from '@/components/ui/Button'
import { Dash, Tick } from '@/components/ui/Icons'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Compare.module.css'

const Mark = ({ yes }: { yes: boolean }) => (
  <>
    {yes ? <Tick size={24} className={s.yes} /> : <Dash size={24} className={s.no} />}
    <span className="sr">{yes ? 'Yes' : 'No'}</span>
  </>
)
const Ask = ({ col }: { col: (typeof c.columns)[number] }) => (
  <Button message={messages[col.key]} place={`compare ${col.title}`} look={col.key === 'both' ? 'primary' : 'secondary'}>
    Ask for this<span className="sr">: {col.title}</span>
  </Button>
)

export function Compare() {
  return (
    <section className={`wrap ${s.section}`} data-section="compare">
      <SectionHead title={c.title} text={c.text} className={s.head} />
      <table className={`only-desktop ${s.table}`}>
        <thead>
          <tr>
            <th scope="col">What you get</th>
            {c.columns.map((col) => <th key={col.key} scope="col"><span>{col.title}</span><b>{col.price}</b></th>)}
          </tr>
        </thead>
        <tbody>
          {c.rows.map((r) => (
            <tr key={r.label}><th scope="row">{r.label}</th>{r.has.map((yes, i) => <td key={i}><Mark yes={yes} /></td>)}</tr>
          ))}
          <tr className={s.pick}><th scope="row">Pick this if</th>{c.columns.map((col) => <td key={col.key}>{col.pick}</td>)}</tr>
          <tr className={s.ask}><td />{c.columns.map((col) => <td key={col.key}><Ask col={col} /></td>)}</tr>
        </tbody>
      </table>
      <div className={`not-desktop ${s.stack}`}>
        <div className={s.cards}>
          {c.columns.map((col, i) => (
            <article key={col.key} data-both={col.key === 'both' ? '' : undefined}>
              <h3>{col.title}</h3>
              <b>{col.price}</b>
              <ul>{c.rows.map((r) => <li key={r.label} data-no={r.has[i] ? undefined : ''}><Mark yes={r.has[i]} />{r.label}</li>)}</ul>
              <p>{col.phonePick}</p>
              <Ask col={col} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
