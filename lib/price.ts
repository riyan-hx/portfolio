import { COMBO, SITE, price, inr, rowText, sizes, type Need, type Size } from '@/content/prices'
import { messages } from '@/content/messages'

export type Quote = Record<Need, boolean> & { size: Size; build: boolean }

export const start: Quote = {
  website: true, size: 'simple', build: true,
  app: false, logo: false, brochure: false, social: false, buildOnly: false,
}

/** Website and Build only can never both be ticked. */
export function toggle(q: Quote, need: Need): Quote {
  const next = { ...q, [need]: !q[need] }
  if (next[need] && need === 'website') next.buildOnly = false
  if (next[need] && need === 'buildOnly') next.website = false
  return next
}

export type Row = { text: string; amount: number; from: boolean }

export function rows(q: Quote): Row[] {
  const out: Row[] = []
  if (q.website) {
    const kind = q.build ? 'build' : 'design'
    const name = sizes.find((s) => s.key === q.size)!.name
    out.push({ text: `${name}, ${rowText[kind]}`, amount: SITE[q.size][kind], from: q.size === 'shop' })
  }
  for (const key of ['app', 'logo', 'brochure', 'social', 'buildOnly'] as const) {
    if (q[key]) out.push({ text: rowText[key], amount: price[key], from: false })
  }
  return out
}

const sum = (q: Quote) => rows(q).reduce((s, r) => s + r.amount, 0)
/** Rupees off: a share of everything except the biggest item. */
export const saving = (q: Quote) => {
  const list = rows(q)
  return list.length < 2 ? 0 : Math.round(((sum(q) - Math.max(...list.map((r) => r.amount))) * COMBO) / 100)
}
export const total = (q: Quote) => sum(q) - saving(q)
export const isFrom = (q: Quote) => rows(q).some((r) => r.from)
export const money = (amount: number, from = false) => (from ? 'From ' : '') + inr(amount)
export const totalText = (q: Quote) => money(total(q), isFrom(q))

export const quoteMessage = (q: Quote) =>
  [messages.quote, '', ...rows(q).map((r) => `${r.text}: ${money(r.amount, r.from)}`), ...(saving(q) ? [`Combo discount: −${inr(saving(q))}`] : []), `Total: ${totalText(q)}`].join('\n')
