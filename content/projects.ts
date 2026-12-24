import list from './projects.json'
import { inr, price } from './prices'
import { websites } from './websites'

export type Kind = 'websites' | 'apps' | 'branding' | 'dashboards'

type Picture = { image: string; alt: string }
type Detail = Picture & {
  title: string; text: string
  /** Without a colour the picture fills the frame. With one it sits inside a panel, at this width or height. */
  background?: string; width?: string; height?: string; top?: string
}
export type Wide = {
  type: 'scroll-window' | 'wide-picture' | 'three-phones' | 'picture-grid' | 'page-strip' | 'picture-in-panel'
  title: string; handwritten?: string
  items: (Picture & { title?: string; text?: string })[]
}

export type Project = {
  slug: string
  /** Set to false to hide a project everywhere. Counts follow. */
  published: boolean
  /** Shown on Home too. */
  home?: boolean
  title: string; subtitle: string; kind: Kind
  left: string; main: string; right: string
  /** All three card pictures come from the same file, cropped differently. */
  crops?: boolean
  headline: string[]; intro: string
  /** Describes the main picture. */
  alt: string
  facts: Record<string, string>
  idea: { title: string[]; text: string }
  fiveSeconds: { time: string; title: string; text: string }[]
  wide?: Wide; details: Detail[]; note?: string
  priceLine: keyof typeof priceLines
  seoTitle: string
}

export const priceLines = {
  website: `Websites start at ${inr(price.landing)}, designed and built.`,
  app: `App and dashboard design is ${inr(price.app)}, ready for your developer.`,
  logo: `A logo with a starter brand kit is ${inr(price.logo)}.`,
  brochure: `Brochures start at ${inr(price.brochure)}, for up to 8 pages.`,
}

// All the words and pictures of the projects are in projects.json.
export const projects = (list as unknown as Project[]).filter((p) => p.published)

/** The parts a card needs, so the browser does not download every word of every project. */
export type CardProject = Pick<Project, 'slug' | 'title' | 'subtitle' | 'kind' | 'left' | 'main' | 'right' | 'crops'>
export const cards: CardProject[] = projects.map(({ slug, title, subtitle, kind, left, main, right, crops }) => ({ slug, title, subtitle, kind, left, main, right, crops }))

export const projectHref = (p: Project) => `/work/${p.slug}`

/** The two projects after this one. After the last, it starts again at the first. */
export const nextProjects = (p: Project) => {
  const at = projects.indexOf(p)
  return [1, 2].map((n) => projects[(at + n) % projects.length]).filter((x, i, all) => x !== p && all.indexOf(x) === i)
}

export const projectCount = projects.length + websites.length
