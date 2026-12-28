import { inr, price } from './prices'

export const faq = [
  { q: 'How do I pay?', a: '50% to start, and 50% before I send the final files.' },
  { q: 'How many changes can I ask for?', a: 'Two rounds are included. I’ll tell you the cost before any extra work.' },
  { q: 'Is it design only, or do you build it?', a: `Either. ${inr(price.landing)} covers design and build for a simple site. If you only want the UI/UX design, I do that too.` },
  { q: 'Do you design logos and brochures too?', a: `Yes. A logo with a starter brand kit is ${inr(price.logo)}. Brochures start at ${inr(price.brochure)}, for up to 8 pages.` },
  { q: 'Who owns the design?', a: 'You do, once the final payment is made.' },
  { q: 'Where are you based?', a: 'In Kozhikode (Calicut), Kerala. I’m a freelance UI/UX and web designer, and we can do everything over WhatsApp and calls.' },
]
