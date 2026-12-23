'use client'
import { useEffect, useReducer, useRef, useState } from 'react'
import { LOOK_MS, rounds, whenWrong } from '@/content/game'
import { messages } from '@/content/messages'
import { track } from '@/lib/analytics'
import { game, start } from '@/lib/game'
import { useOnScreen, useReducedMotion } from '@/lib/hooks'
import { Button, look } from '@/components/ui/Button'
import { Img } from '@/components/ui/Img'
import { Note } from '@/components/ui/Note'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Game.module.css'

export function Game() {
  const [g, go] = useReducer(game, start)
  const [loaded, setLoaded] = useState<Record<number, boolean>>({})
  const section = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const near = useOnScreen(section, '600px')
  const calm = useReducedMotion()
  const [wanted, want] = useState(false)
  useEffect(() => { if (near) want(true) }, [near])

  const site = rounds[g.round]
  const right = site.answers[site.right]
  const won = g.picked === site.right

  // A picture that was already in the cache never fires its load event.
  useEffect(() => {
    if (!wanted) return
    stage.current?.querySelectorAll<HTMLImageElement>('[data-site] img').forEach((img, i) => img.complete && img.naturalWidth && setLoaded((l) => ({ ...l, [i]: true })))
  }, [wanted])

  // The five seconds. They wait for the picture, and stop while the tab is hidden.
  const ready = !!loaded[g.round]
  useEffect(() => {
    if (g.phase !== 'look' || !ready) return
    const wait = (calm ? 0 : 450) + 500
    let frame = 0, last = performance.now(), gone = 0
    const tick = (now: number) => {
      if (!document.hidden) gone += Math.min(now - last, 100)
      last = now
      const left = 1 - Math.min(1, Math.max(0, gone - wait) / LOOK_MS)
      if (bar.current) bar.current.style.transform = `scaleX(${left})`
      if (gone >= wait + LOOK_MS + 400) go({ type: 'timeUp' })
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [g.phase, g.round, ready, calm])

  const moved = useRef(false)
  useEffect(() => {
    if (moved.current) title.current?.focus({ preventScroll: true })
    if (g.phase === 'end') track('game_finish', { score: g.score })
  }, [g.phase, g.round, g.score])

  const act = (a: Parameters<typeof go>[0]) => { moved.current = true; go(a) }
  const playing = g.phase === 'look' || g.phase === 'ask' || g.phase === 'result'
  const curtain = g.phase === 'start' || g.phase === 'ask' || g.phase === 'end'

  return (
    <section ref={section} className={`wrap ${s.section}`} data-section="game">
      <SectionHead title="Can you guess the business?" text="Three websites I designed, five seconds each." />
      <div className={s.panel}>
        <div ref={stage} className={s.stage}>
          {rounds.map((r, i) => (
            <div key={r.img} data-site className={s.site} data-on={i === g.round ? '' : undefined} aria-hidden={i !== g.round || curtain}>
              {wanted && <Img name={r.img} alt={`Website ${i + 1} of 3`} sizes="(max-width: 1079px) 100vw, 700px" onLoad={() => setLoaded((l) => ({ ...l, [i]: true }))} priority />}
            </div>
          ))}
          <div className={s.curtain} data-down={curtain ? '' : undefined} aria-hidden="true">
            {g.phase === 'end' ? (
              <div className={s.tiles}>{[0, 1, 2].map((i) => <span key={i}><Img name={rounds[i].img} sizes="280px" /></span>)}</div>
            ) : g.phase === 'start' ? <span className={s.five}>5</span> : <span className={s.up}>Time’s up</span>}
          </div>
        </div>

        <div key={`${g.phase}${g.round}`} className={s.column} data-phase={g.phase}>
          <div className={s.words}>
            {playing && (
              <div className={s.progress}>
                <span aria-hidden="true">{rounds.map((_, i) => <i key={i} data-now={i === g.round ? '' : undefined} data-done={i < g.round ? '' : undefined} />)}</span>
                <p>Website {g.round + 1} of 3</p>
              </div>
            )}
            <h3 ref={title} tabIndex={-1}>
              {g.phase === 'start' && <>You get<br />five seconds</>}
              {g.phase === 'look' && 'Look at it'}
              {g.phase === 'ask' && 'What was it?'}
              {g.phase === 'result' && (won ? 'Yes, you got it' : 'Not this one')}
              {g.phase === 'end' && <>You got <b>{g.score}</b> of 3</>}
            </h3>
            {g.phase === 'start' && <p>I show you a website for five seconds. Then you tell me what they do. Three rounds.</p>}
            {g.phase === 'look' && <p>What does this business do?</p>}
            {g.phase === 'end' && <p>Now think about your own site. Would a stranger get it in five seconds?</p>}
          </div>

          <div className={s.action}>
            {g.phase === 'start' && (
              <>
                <button className={look('primary', s.wide)} onClick={() => { track('game_start', {}); act({ type: 'begin' }) }}>Start</button>
                <Note className={s.note}>no peeking twice</Note>
              </>
            )}
            {g.phase === 'look' && (
              <>
                <span className={s.timer}><span ref={bar} /></span>
                <p className={s.small}>Five seconds</p>
              </>
            )}
            {g.phase === 'ask' && site.answers.map((a, i) => (
              <button key={a} className={s.answer} onClick={() => act({ type: 'answer', pick: i })}>{a}</button>
            ))}
            {g.phase === 'result' && (
              <>
                <p className={s.right}>{right}</p>
                <p className={s.why}>{won ? site.why : whenWrong(right)}</p>
                <button className={look('primary', `${s.wide} ${s.next}`)} onClick={() => act({ type: 'next' })}>{g.round === 2 ? 'See my score' : 'Next website'}</button>
              </>
            )}
            {g.phase === 'end' && (
              <>
                <Button message={messages.test} place="game" className={s.wide}>Test my website</Button>
                <button className={s.answer} onClick={() => act({ type: 'again' })}>Play again</button>
              </>
            )}
          </div>
        </div>
        <p className="sr" role="status">
          {g.phase === 'look' && ready && `Website ${g.round + 1} of 3. You have five seconds.`}
          {g.phase === 'ask' && 'Time’s up. What was it?'}
          {g.phase === 'result' && `${won ? 'Yes, you got it.' : 'Not this one.'} ${right}.`}
          {g.phase === 'end' && `You got ${g.score} of 3.`}
        </p>
      </div>
    </section>
  )
}
