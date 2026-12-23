import type { PageKey } from './site'
import { inr, price } from './prices'

type Card = { img?: string; back?: string; title?: string; price?: string; colour?: string }

export const peeks: Record<PageKey, { cards: Card[]; note: string; menu: Card }> = {
  work: {
    cards: [{ img: 'mockup-popees' }, { img: 'lumid-dashboard-screen', back: 'lumid-dashboard-backdrop' }, { img: 'mockup-wildora' }],
    note: 'have a look', menu: { img: 'mockup-popees' },
  },
  branding: {
    cards: [{ img: 'planex-brochure-mockup' }, { img: 'future-calicut-stage' }, { img: 'print-psycon-kit' }],
    note: 'logos, brochures, events', menu: { img: 'planex-brochure-mockup' },
  },
  prices: {
    cards: [
      { title: 'Logo', price: inr(price.logo), colour: '#ffe08a' },
      { title: 'Landing page', price: inr(price.landing), colour: '#dbe6ff' },
      { title: 'App design', price: inr(price.app), colour: '#ffd0da' },
    ],
    note: 'what things cost', menu: { title: 'Landing page', price: inr(price.landing) },
  },
  about: {
    cards: [{ img: 'hackathon-photo-3' }, { img: 'hackathon-photo-1' }, { img: 'psycon-group-photo' }],
    note: 'nice to meet you', menu: { img: 'hackathon-photo-3' },
  },
}
