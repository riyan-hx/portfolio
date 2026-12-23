import { inr, price } from './prices'

export const faq = [
  { q: 'How do I pay?', a: '50% to start, and 50% before I send the final files.' },
  { q: 'How many changes can I ask for?', a: 'Two rounds are included. I’ll tell you the cost before any extra work.' },
  { q: 'Is it design only, or do you build it?', a: `Either. ${inr(price.landing)} covers design and build for a simple site. If you only want the UI/UX design, I do that too.` },
  { q: 'Who owns the design?', a: 'You do, once the final payment is made.' },
]
