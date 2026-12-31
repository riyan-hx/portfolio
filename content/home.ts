import { inr, price } from './prices'

export const hero = {
  title: { desktop: ['Your startup, understood', 'in five seconds.'], phone: ['Your startup,', 'understood in', 'five seconds.'] },
  text: `I’m Riyan Saffeekh. I design landing pages, apps and dashboards for startups. Start with your homepage or app's first screen for ${inr(price.firstScreen)} in 3 days. Landing pages from ${inr(price.landing)}, designed and built.`,
  test: `Get my first screen — ${inr(price.firstScreen)}`,
  see: 'See my work',
}

// w and h are the card's size in the desktop fan, x and y its place, from the card on the left.
export const fan = [
  { img: 'card-luzid', name: 'Luzid', kind: 'Website', x: 160, y: 38, h: 264, swipe: 4 },
  { img: 'card-trail-booking', name: 'Trail booking', kind: 'App', x: 387.5, y: 24, h: 292, swipe: 1 },
  { img: 'card-future-calicut', name: 'Future Calicut', kind: 'Event branding', x: 615, y: 10, h: 320, swipe: 2 },
  { img: 'card-gritway', name: 'Gritway', kind: 'Website', x: 842.5, y: 24, h: 292, swipe: 3 },
  { img: 'card-ips-industrial', name: 'IPS Industrial', kind: 'Website', x: 1070, y: 38, h: 264, swipe: 5 },
]

// svg logos live in public/icons, the others in public/img.
export const brands: { name: string; file: string; svg?: boolean; single?: boolean }[] = [
  { name: 'PlaneX', file: 'planex' },
  { name: 'Popees', file: 'popees', svg: true },
  { name: 'Future Calicut', file: 'future-calicut' },
  { name: 'Wildora', file: 'wildora' },
  { name: 'IPS', file: 'ips' },
  { name: 'Gritway', file: 'gritway', svg: true },
  { name: 'Abstract', file: 'abstract' },
  { name: 'MedCo', file: 'medco', single: true },
  { name: 'PSYCON', file: 'psycon' },
  { name: 'Mockulzz', file: 'mockulzz' },
  { name: 'Ensyab', file: 'ensyab' },
  { name: 'Lumid AI', file: 'lumid', svg: true },
]

export const laurels = [
  { number: '50+', words: 'projects', pics: ['card-ips-industrial', 'mockup-popees', 'card-trail-booking'] },
  { number: '5', words: 'countries', pics: ['planex-brochure-mockup', 'future-calicut-stage', 'mockup-wildora'] },
  { number: '6+', words: 'national hackathon wins', pics: ['hackathon-photo-1', 'hackathon-photo-2', 'hackathon-photo-3', 'hackathon-photo-4'] },
  { number: '5+', words: 'years of experience', pics: ['poster-curalyn', 'poster-lumid-evo', 'future-calicut-event-pass'] },
]

export const services = ['Landing pages', 'Websites', 'App design', 'Dashboards', 'Logos', 'Brochures', 'Posters', 'Event branding']

export const products = {
  title: 'I build my own products too',
  text: 'So I know what it takes to launch one, not only to draw it.',
  dashboard: { name: 'Lumid Dashboard', text: 'Bookings, payments and follow-ups for psychologists.', note: 'one screen to run a practice' },
  evo: { name: 'Lumid Evo', text: 'An AI for emotional support. Top 5 at Healthacon 2026.', note: 'talk it out, any time' },
  liva: { name: 'Lumid Liva', text: 'Plan your day and keep your goals moving.', note: 'your week on one page' },
}

export const recognition = {
  title: 'Recognition for my own products',
  items: [
    { inside: 'Top 5', title: 'Healthacon 2026', text: 'Lumid Evo, ₹10,000 prize' },
    { inside: 'N&W', title: 'TinkerHub Nights & Weekends', text: 'Lumid AI selected, 2026' },
    { inside: 'KPH', title: 'KPH Hackathon, Kochi', text: 'Selected, 2026' },
  ],
}

export const priceStrip = [
  { price: inr(price.landing), title: 'Landing page', text: 'Designed and built in about a week' },
  { price: inr(price.app), title: 'App or dashboard design', text: 'Screens ready for your developer' },
]

export const psycon = {
  title: 'Our team ran an event',
  text: 'PSYCON 2026, a psychology conclave by our team at Lumid AI. Kozhikode, 20 December.',
  reelTitle: 'One morning at PSYCON',
  reelAction: 'Watch the reel',
  photoLabel: 'The Lumid team and our guests',
  panelTitle: 'We designed it too',
  panelText: 'Our posters, posts, ads and the planner on the table.',
  button: 'Design my event',
  pieces: [
    { img: 'kit-instagram-posts', label: 'Instagram posts' },
    { img: 'kit-free-seat-ad', label: 'Free seat ad' },
    { img: 'kit-poster', label: 'Poster' },
    { img: 'kit-45-day-planner', label: '45-day planner' },
  ],
}

export const talk = {
  text: 'I’m a UI/UX designer in Kozhikode, Kerala, and I’m building Lumid AI. I know what it’s like to launch on a small budget, so I’ll tell you what to pay for now and what can wait.',
}

export const closer = {
  title: 'Take a closer look',
  text: 'Three short pages, if you want to know more first.',
  cards: [
    { href: '/branding', title: 'Branding', text: 'Logos, brochures and events', img: 'brand-kit' },
    { href: '/prices', title: 'Prices', text: 'Tick what you need, see the price', tile: 'Landing page, designed and built', price: inr(price.landing) },
    { href: '/about', title: 'About me', text: 'My story, my startup and our event', img: 'psycon-group-photo' },
  ],
}

export const testPanel = {
  default: {
    title: ['Your turn.', 'Test your website.'],
    text: 'I’ll look for five seconds, then send you what I understood, what I missed and what to fix first.',
    field: 'yourbusiness.com', label: 'Your website address', button: 'Test it free',
    small: 'No website yet? Send your Instagram page.', url: true,
  },
  work: {
    title: ['Yours could be next.', 'Test your website.'],
    text: 'I’ll look for five seconds, then send you what I understood, what I missed and what to fix first.',
    field: 'yourbusiness.com', label: 'Your website address', button: 'Test it free',
    small: 'No website yet? Send your Instagram page.', url: true,
  },
  branding: {
    title: ['Have a name?', 'Let’s give it a look.'],
    text: 'Send me your business name and what you sell. I’ll reply with a price and when you’ll see the first idea.',
    field: 'Your business name', label: 'Your business name', button: 'Send it',
    small: 'Already have a logo? Send that too.', url: false,
  },
}
export type TestKind = keyof typeof testPanel
