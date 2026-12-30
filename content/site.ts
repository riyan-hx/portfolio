export const site = {
  name: 'Riyan Saffeekh',
  // Google matches searches to this. The second spelling is on our pages too.
  fullName: 'Riyan Saffeekh',
  otherSpelling: 'Riyan Safeekh',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://riyan.lumid.in',
  whatsappNumber: '918590174679',
  city: 'Kozhikode',
  jobTitle: 'Product Designer',
}

export const links = {
  call: 'https://cal.com/riyan/discovery-meeting',
  email: 'mailto:riyan@lumid.in',
  linkedin: 'https://www.linkedin.com/in/riyan-saffeekh',
  dribbble: 'https://dribbble.com/riyan121',
  github: 'https://github.com/riyan-hx',
  x: 'https://x.com/riyansafeekh',
  instagram: 'https://www.instagram.com/_riynnn_/',
  contra: 'https://contra.com/riyan_87a1dorr',
  lumid: 'https://lumidai.in',
  lumidInstagram: 'https://www.instagram.com/lumid.ai/',
  freelancer: 'https://www.freelancer.com/u/riyan121',
  reel: 'https://www.instagram.com/lumid.ai/reel/DTuRz0dEn9h/',
}

export type PageKey = 'work' | 'branding' | 'design-system' | 'about' | 'contact' | 'prices'

export const pages: { key: PageKey; href: string; label: string }[] = [
  { key: 'work', href: '/work', label: 'Work' },
  { key: 'branding', href: '/branding', label: 'Branding' },
  { key: 'design-system', href: '/design-system', label: 'Design system' },
  { key: 'about', href: '/about', label: 'About' },
  { key: 'prices', href: '/prices', label: 'Prices' },
  { key: 'contact', href: '/contact', label: 'Contact' },
]

// What Google shows for each page. Keep the title under about 60 characters
// and the description under about 155, or Google cuts them off.
export const seo = {
  home: {
    path: '/',
    title: 'Riyan Saffeekh — Product & UI/UX Designer in Kozhikode, Kerala',
    description:
      'Riyan Saffeekh (also searched as Riyan Safeekh) is a product, UI/UX and website designer in Kozhikode, Kerala, founder of Lumid AI. Landing pages, apps and dashboards understood in five seconds. Work: riyan.lumid.in.',
  },
  work: {
    path: '/work',
    title: 'Work by Riyan Saffeekh — Product & UI/UX Designer in Kozhikode',
    description:
      'Landing pages, apps, dashboards and brands designed by Riyan Saffeekh, product and UI/UX designer in Kozhikode (Calicut), Kerala. See the work, the thinking and what changed.',
  },
  branding: {
    path: '/branding',
    title: 'Brand Identity Design by Riyan Saffeekh — Kozhikode, Kerala',
    description:
      'Brand identity design by Riyan Saffeekh, product and brand designer in Kozhikode, Kerala: logo, colour, type and voice, built for startups that want to be understood in five seconds.',
  },
  designSystem: {
    path: '/design-system',
    title: 'Design System by Riyan Saffeekh — Product Designer in Kozhikode',
    description:
      'The design system behind this site, by Riyan Saffeekh: colour, type, spacing and components, and the thinking behind each decision.',
  },
  about: {
    path: '/about',
    title: 'About Riyan Saffeekh — Designer in Kozhikode, Kerala',
    description:
      'Riyan Saffeekh — sometimes written Riyan Safeekh — is a product, UI/UX and website designer based in Kozhikode (Calicut), Kerala, India, working remotely worldwide. Founder of Lumid AI and Lumid Studio.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Riyan Saffeekh — Product Designer in Kozhikode, Kerala',
    description:
      'Contact Riyan Saffeekh, product and UI/UX designer in Kozhikode, Kerala, for landing pages, apps, dashboards and brand identity. Book a free discovery call.',
  },
  prices: {
    path: '/prices',
    title: 'Prices — Riyan Saffeekh, Product Designer in Kozhikode, Kerala',
    description:
      'What it costs to work with Riyan Saffeekh, product and UI/UX designer in Kozhikode, Kerala: landing pages, apps, dashboards and brand identity, with honest starting prices.',
  },
};

export type SeoKey = keyof typeof seo;
