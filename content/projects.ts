export type Kind = 'websites' | 'apps' | 'branding' | 'dashboards'

export type Project = {
  id: string; title: string; subtitle: string; kind: Kind
  left: string; main: string; right: string; alt: string
  /** Where the card goes on the Work page. Without one it is not a link. */
  href?: string
  /** Where it goes from Home, for the four shown there. */
  homeHref?: string
  /** All three pictures come from the same file, cropped differently. */
  crops?: boolean
}

export const projects: Project[] = [
  { id: 'popees', title: 'Popees', subtitle: 'Website for a brand owner', kind: 'websites', left: 'popees-left', main: 'mockup-popees', right: 'popees-right', alt: 'Popees website on a laptop', homeHref: '/work' },
  { id: 'wildora', title: 'Wildora', subtitle: 'Website for an adventure park', kind: 'websites', left: 'app-screen-1', main: 'mockup-wildora', right: 'app-screen-2', alt: 'Wildora adventure park website', homeHref: '/work' },
  { id: 'trail', title: 'Trail booking', subtitle: 'App for sunrise walks', kind: 'apps', left: 'app-screen-2', main: 'mockup-trail-booking', right: 'app-screen-1', alt: 'Trail booking app on a phone', homeHref: '/work' },
  { id: 'future-calicut', title: 'Future Calicut', subtitle: 'Logo and event branding', kind: 'branding', left: 'future-calicut-event-pass', main: 'future-calicut-stage', right: 'card-future-calicut', alt: 'Future Calicut logo on an event stage', href: '/branding', homeHref: '/branding' },
  { id: 'planex', title: 'PlaneX', subtitle: '19-page company brochure', kind: 'branding', left: 'planex-page-front', main: 'planex-brochure-mockup', right: 'planex-page-inside', alt: 'PlaneX brochure, open and closed', href: '/branding' },
  { id: 'medco', title: 'MedCo', subtitle: 'Clinic dashboard', kind: 'dashboards', left: 'mockup-medco', main: 'mockup-medco', right: 'mockup-medco', alt: 'MedCo clinic dashboard', crops: true },
]

export const filters: { key: 'all' | Kind; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'websites', label: 'Websites' },
  { key: 'apps', label: 'Apps' },
  { key: 'branding', label: 'Branding' },
  { key: 'dashboards', label: 'Dashboards' },
]

export const websites = [
  { title: 'IPS Industrial', text: 'Website for industrial equipment', img: 'site-ips-industrial-full', seconds: 4.15 },
  { title: 'Gritway', text: 'Website for a group of companies', img: 'site-gritway-full', seconds: 2.8 },
  { title: 'Educkshetra', text: 'Redesign for an IT training institute', img: 'site-educkshetra-full', seconds: 4.15 },
  { title: 'Drone services', text: 'Website design for a drone company', img: 'site-drone-services-full', seconds: 4.15 },
  { title: 'Luzid', text: 'Website for a design agency', img: 'site-luzid-full', seconds: 4 },
  { title: 'Lumid AI', text: 'Website for my own product', img: 'site-lumid-ai-full', seconds: 4.15 },
]

export const projectCount = projects.length + websites.length
