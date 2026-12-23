import { businesses, plans, priceLines, ALL, type Business, type GoalNumber } from '@/content/planner'
import { clean } from './whatsapp'

export type Plan = { business: string; typed: string; goal: GoalNumber; tapped: boolean }
export const start: Plan = { business: 'startup', typed: '', goal: 2, tapped: false }
export const NAME_LIMIT = 40

export const find = (key: string): Business => businesses.find((b) => b.key === key)!

export const withArticle = (typed: string) => {
  const name = clean(typed, NAME_LIMIT) || 'business'
  return `${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}`
}

/** Everything the planner shows, worked out from the four things it remembers. */
export function view(p: Plan) {
  const b = find(p.business)
  const all = p.goal === 4
  const goal = b.goals[all ? 1 : p.goal - 1]
  const run = b.key === 'other' ? withArticle(p.typed) : b.sentence
  const want = all ? 'of everything' : goal.chip.toLowerCase()
  const typed = clean(p.typed, NAME_LIMIT)
  return {
    b,
    run,
    want,
    chips: [...b.goals.map((x) => x.chip), ALL],
    button: p.tapped ? 'Done' : goal.button,
    alerts: (all ? b.goals : [goal]).map((x) => ({ title: x.title, detail: x.detail })),
    plan: all ? b.all : plans[goal.plan],
    price: b.key === 'startup' ? priceLines.app : all ? priceLines.all : priceLines.one,
    message:
      b.key === 'other' && typed
        ? `Hi Riyan, my business is: ${typed}. I want more ${want}. Can you plan my page?`
        : `Hi Riyan, I run ${run} and I want more ${want}. Can you plan my page?`,
  }
}
