import { describe, expect, it } from 'vitest'
import { messages } from '@/content/messages'
import { reply, rounds, whenWrong } from '@/content/game'
import { businesses, plans } from '@/content/planner'
import { brandingPrices } from '@/content/branding'
import { filters } from '@/content/filters'
import images from '@/lib/images.json'
import { nextProjects, projectCount, projects } from '@/content/projects'
import { game, start as gameStart, type Game } from '@/lib/game'
import { start as planStart, view, withArticle } from '@/lib/planner'
import { quoteMessage, rows, saving, start, toggle, total, totalText, type Quote } from '@/lib/price'
import { clean, testMessage, wa } from '@/lib/whatsapp'

const q = (x: Partial<Quote>): Quote => ({ ...start, ...x })
const four = { app: true, logo: true, brochure: true, social: true }

describe('price tool', () => {
  it.each([
    ['default', q({}), '₹15,000'],
    ['simple, design only', q({ build: false }), '₹10,000'],
    ['business and logo', q({ size: 'business', logo: true }), '₹40,800'],
    ['four without a site', q({ website: false, ...four }), '₹60,200'],
    ['business and four', q({ size: 'business', ...four }), '₹87,200'],
    ['shop and four', q({ size: 'shop', ...four }), 'From ₹1,06,700'],
    ['default, then build only', toggle(start, 'buildOnly'), '₹10,000'],
  ])('%s', (_, state, sum) => expect(totalText(state)).toBe(sum))

  it('never has Website and Build only together', () => {
    const b = toggle(start, 'buildOnly')
    expect(b.website).toBe(false)
    const w = toggle(b, 'website')
    expect([w.website, w.buildOnly]).toEqual([true, false])
  })
  it('keeps size and switch when Website is unticked', () => {
    const s = toggle(toggle(q({ size: 'shop', build: false }), 'website'), 'website')
    expect([s.size, s.build]).toEqual(['shop', false])
  })
  it('names each row', () => {
    expect(rows(q({ size: 'shop', build: false, app: true })).map((r) => r.text)).toEqual(['Shop or booking site, UI/UX design', 'App or dashboard UI/UX'])
  })
  it('puts the choices in the message', () => {
    expect(quoteMessage(q({ logo: true }))).toBe(
      'Hi Riyan, I picked what I need on your site. Can we talk about the price?\n\nSimple website, designed and built: ₹15,000\nLogo and brand kit: ₹12,000\nCombo discount: −₹1,200\nTotal: ₹25,800')
  })
  it('never gets cheaper when something is added, and one item has no discount', () => {
    const keys = ['app', 'logo', 'brochure', 'social'] as const
    for (const size of ['simple', 'business', 'shop'] as const)
      for (const build of [true, false])
        for (const base of [{ website: true }, { website: false }, { website: false, buildOnly: true }])
          for (let m = 0; m < 16; m++) {
            const s = q({ size, build, ...base, ...Object.fromEntries(keys.map((k, i) => [k, Boolean(m & (1 << i))])) })
            if (rows(s).length === 1) expect(saving(s)).toBe(0)
            for (const k of keys) if (!s[k]) expect(total(toggle(s, k))).toBeGreaterThan(total(s))
          }
  })
})

describe('game', () => {
  const play = (pick: (r: number) => number, early = false) => {
    let s: Game = game(gameStart, { type: 'begin' })
    for (let r = 0; r < 3; r++) {
      expect([s.phase, s.round]).toEqual(['look', r])
      if (!early) {
        s = game(s, { type: 'timeUp' })
        expect(s.phase).toBe('ask')
      }
      s = game(s, { type: 'answer', pick: pick(r), ms: 1500 })
      expect(s).toMatchObject({ phase: 'result', ms: 1500 })
      // The clock can still run out after an early answer. Nothing may change.
      expect(game(s, { type: 'timeUp' })).toBe(s)
      // A second tap must not score twice.
      expect(game(s, { type: 'answer', pick: pick(r), ms: 1600 })).toBe(s)
      s = game(s, { type: 'next' })
    }
    return s
  }
  it('gives 3 of 3', () => expect(play((r) => rounds[r].right)).toMatchObject({ phase: 'end', score: 3 }))
  it('takes answers before the time is up', () => expect(play((r) => rounds[r].right, true)).toMatchObject({ phase: 'end', score: 3 }))
  it.each([[999, 'Under 1 second!'], [1000, 'Under 2 seconds!'], [1999, 'Under 2 seconds!'], [2000, 'Yes, under 3 seconds'], [4999, 'Yes, under 5 seconds'], [5000, 'Yes, you got it'], [7000, 'Yes, you got it']])('right after %i ms', (ms, title) => {
    const r = reply(0, rounds[0].right, ms)
    expect(r.title).toBe(title)
    expect(r.text.includes('impressive')).toBe(ms < 2000)
  })
  it('never praises a wrong answer', () => {
    expect(reply(0, 0, 500)).toEqual({ title: 'Not this one', text: 'It’s a drone company. That was a quick guess, so take another look.' })
    expect(reply(0, 0, 3000).text).toBe(whenWrong('A drone company'))
  })
  it('gives 0 of 3', () => expect(play((r) => (rounds[r].right + 1) % 3)).toMatchObject({ phase: 'end', score: 0 }))
  it('starts again from 0', () => expect(game(play((r) => rounds[r].right), { type: 'again' })).toEqual(gameStart))
  it('explains a wrong answer', () => expect(whenWrong('An adventure park')).toMatch(/^It’s an adventure park\. If/))
})

describe('planner', () => {
  const all = businesses.flatMap((b) => ([1, 2, 3, 4] as const).map((goal) => [b, goal] as const))
  it('has 40 combinations', () => expect(all).toHaveLength(40))
  it.each(all)('$key, goal %#', (b, goal) => {
    const v = view({ business: b.key, typed: '', goal, tapped: false })
    const chosen = b.goals[goal === 4 ? 1 : goal - 1]
    expect(v.button).toBe(chosen.button)
    expect(v.chips).toEqual([...b.goals.map((x) => x.chip), 'All of these'])
    expect(v.alerts).toHaveLength(goal === 4 ? 3 : 1)
    expect(v.plan).toBe(goal === 4 ? b.all : plans[chosen.plan])
    expect(v.price).toBe(b.key === 'startup' ? 'App UI/UX design from ₹35,000.' : goal === 4 ? 'From ₹30,000, designed and built.' : 'From ₹15,000, designed and built.')
    expect(v.want).toBe(goal === 4 ? 'of everything' : chosen.chip.toLowerCase())
    expect(v.message).toContain(`I want more ${v.want}. Can you plan my page?`)
  })
  it('opens on a startup that wants downloads', () => {
    expect(view(planStart)).toMatchObject({ run: 'a startup', want: 'downloads', button: 'Get the app', plan: 'App screens people want to download.' })
    expect(view(planStart).message).toBe('Hi Riyan, I run a startup and I want more downloads. Can you plan my page?')
  })
  it('uses the typed business', () => {
    expect(withArticle('')).toBe('a business')
    expect(withArticle('ice cream cart')).toBe('an ice cream cart')
    expect(view({ business: 'other', typed: ' bakery ', goal: 1, tapped: true })).toMatchObject({
      run: 'a bakery', button: 'Done', message: 'Hi Riyan, my business is: bakery. I want more calls. Can you plan my page?' })
  })
})

describe('whatsapp', () => {
  it.each(['a & b # c?', 'ചായക്കട ☕️', '100% 😀 + more'])('survives %s', (t) => {
    const url = new URL(wa(testMessage(t)))
    expect(url.origin + url.pathname).toBe('https://wa.me/918590174679')
    expect(url.searchParams.get('text')).toBe(`Hi Riyan, please test my website: ${t}`)
  })
  it('works with nothing typed', () => {
    expect(testMessage('  ')).toBe('Hi Riyan, please test my website.')
    expect(testMessage('', true)).toBe('Hi Riyan, I need branding.')
  })
  it('cuts long text without breaking an emoji', () => {
    expect(() => wa(clean('😀'.repeat(300)))).not.toThrow()
    expect(Array.from(clean('😀'.repeat(300)))).toHaveLength(200)
  })
})

describe('content', () => {
  it('counts 14 projects', () => expect(projectCount).toBe(14))
  it('counts the filters', () =>
    expect(filters.map((f) => projects.filter((p) => f.key === 'all' || p.kind === f.key).length)).toEqual([8, 3, 1, 2, 2]))
  it('has every project picture', () => {
    const names = projects.flatMap((p) => [p.left, p.main, p.right, ...p.details.map((d) => d.image), ...(p.wide?.items ?? []).map((w) => w.image)])
    expect(names.filter((n) => !(n in images))).toEqual([])
  })
  it('starts again at the first project after the last', () =>
    expect(nextProjects(projects[7]).map((p) => p.slug)).toEqual(['popees', 'aviera']))
  it('leaves the WhatsApp message open to finish', () =>
    expect(wa(messages.project('Popees'))).toContain('it%20for%20'))
  it('has the four branding prices', () => expect(brandingPrices.map((p) => p.price)).toEqual(['₹12,000', '₹8,000', '₹8,000', '₹1,500']))
})
