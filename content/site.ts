export const site = {
  name: 'Riyan',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://riyan.lumid.in',
  whatsappNumber: '918590174679',
  city: 'Kozhikode',
  jobTitle: 'UI/UX and brand designer',
}

export const links = {
  call: 'https://cal.com/riyan/discovery-meet',
  email: 'mailto:riyan@lumid.in',
  linkedin: 'https://www.linkedin.com/in/riyan-saffeekh',
  reel: 'https://www.instagram.com/lumid.ai/reel/DhNjiOfTYsP/',
  // Add the address here and the footer link appears.
  instagram: '',
}

export type PageKey = 'work' | 'branding' | 'prices' | 'about'

export const pages: { key: PageKey; href: string; label: string }[] = [
  { key: 'work', href: '/work', label: 'Work' },
  { key: 'branding', href: '/branding', label: 'Branding' },
  { key: 'prices', href: '/prices', label: 'Prices' },
  { key: 'about', href: '/about', label: 'About' },
]

export const seo = {
  home: { path: '/', title: 'Riyan, UI/UX and brand designer for startups', description: 'Landing pages, apps and dashboards for startups. Landing pages from ₹15,000, designed and built.' },
  work: { path: '/work', title: 'Work by Riyan: websites, apps and branding', description: 'Websites, apps, dashboards and branding by Riyan, a designer in Kozhikode.' },
  branding: { path: '/branding', title: 'Logos, brochures and event design by Riyan', description: 'Logos, brochures, posters and event designs. Logo with a starter brand kit from ₹12,000.' },
  prices: { path: '/prices', title: 'Prices for websites, apps and logos, Riyan', description: 'Tick what you need and see the price. No form, no waiting.' },
  about: { path: '/about', title: 'About Riyan, designer in Kozhikode', description: 'A designer who studies engineering and runs a startup, Lumid AI.' },
}
export type SeoKey = keyof typeof seo
