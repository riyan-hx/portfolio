// The one place prices live. Change a number here and it changes everywhere.
export const price = {
  landing: 15000,
  app: 35000,
  logo: 12000,
  brochure: 8000,
  social: 8000,
  buildOnly: 10000,
  poster: 1500,
  firstScreen: 4000,
}

export const SITE = {
  simple: { design: 10000, build: 15000 },
  business: { design: 20000, build: 30000 },
  shop: { design: 35000, build: 50000 },
}

// Picking two or more things: the biggest one is full price and every other one is this much off.
// Kept this way round so adding something can never make the total go down.
export const COMBO = 10

export const inr = (n: number) => '₹' + new Intl.NumberFormat('en-IN').format(n)

export type Size = keyof typeof SITE
export type Need = 'website' | 'app' | 'logo' | 'brochure' | 'social' | 'buildOnly'

export const needs: { key: Need; icon: string; title: string; text: string; price: string }[] = [
  { key: 'website', icon: 'website', title: 'Website', text: 'UI/UX only, or built too', price: `From ${inr(SITE.simple.design)}` },
  { key: 'app', icon: 'app', title: 'App or dashboard', text: 'UI/UX design', price: inr(price.app) },
  { key: 'logo', icon: 'logo', title: 'Logo', text: 'With a starter brand kit', price: inr(price.logo) },
  { key: 'brochure', icon: 'brochure', title: 'Brochure', text: 'Up to 8 pages', price: inr(price.brochure) },
  { key: 'social', icon: 'social', title: 'Social posts', text: 'Set of 8', price: inr(price.social) },
  { key: 'buildOnly', icon: 'buildOnly', title: 'Build only', text: 'I have a design', price: inr(price.buildOnly) },
]

export const sizes: { key: Size; title: string; text: string; name: string }[] = [
  { key: 'simple', title: 'Simple', text: 'One page, or a small site', name: 'Simple website' },
  { key: 'business', title: 'Business', text: 'Up to 6 pages', name: 'Business website' },
  { key: 'shop', title: 'Shop or booking', text: 'With login or payments', name: 'Shop or booking site' },
]

export const rowText = {
  build: 'designed and built',
  design: 'UI/UX design',
  app: 'App or dashboard UI/UX',
  logo: 'Logo and brand kit',
  brochure: 'Brochure, up to 8 pages',
  social: '8 social posts',
  buildOnly: 'Build only',
}

export const extras = [
  { text: 'Start here: homepage/app first screen in 3 days — WhatsApp me', price: inr(price.firstScreen) },
  { text: 'One poster', price: inr(price.poster) },
]

export const compare = {
  title: 'Three ways to work with me',
  text: 'Prices for a simple one-page site. Bigger work is in the tool above.',
  columns: [
    { key: 'design', title: 'Design only', price: inr(SITE.simple.design), pick: 'You have a developer', phonePick: 'Pick this if you have a developer' },
    { key: 'both', title: 'Design and build', price: inr(SITE.simple.build), pick: 'You want it all done for you', phonePick: 'Pick this if you want it all done for you' },
    { key: 'build', title: 'Build only', price: inr(price.buildOnly), pick: 'You already have a design', phonePick: 'Pick this if you already have a design' },
  ] as { key: 'design' | 'both' | 'build'; title: string; price: string; pick: string; phonePick: string }[],
  rows: [
    { label: 'A plan of what the page says', has: [true, true, false] },
    { label: 'Design for phone and laptop', has: [true, true, false] },
    { label: 'The Figma file, yours to keep', has: [true, true, false] },
    { label: 'Two rounds of changes', has: [true, true, true] },
    { label: 'Site built and put live', has: [false, true, true] },
  ],
}

export const week = [
  { day: 'Day 1', step: 'Talk', text: 'You tell me about your customers. I send a price.', icon: 'talk', x: 962, y: 232 },
  { day: 'Days 2 and 3', step: 'Plan', text: 'We agree what the page says, and in what order.', icon: 'plan', x: 432, y: 402 },
  { day: 'Days 4 and 5', step: 'Design and build', text: 'You see the first version and tell me what’s off.', icon: 'design', x: 922, y: 572 },
  { day: 'Day 6', step: 'Adjust', text: 'I make your changes.', icon: 'adjust', x: 462, y: 752 },
  { day: 'Day 7', step: 'Yours', text: 'Your site goes live, and every file is yours.', icon: 'yours', x: 842, y: 922 },
] as const
