import type { Metadata } from 'next'
import { projectHref, type Project } from '@/content/projects'
import { seo, site, type SeoKey } from '@/content/site'

// A new file name makes WhatsApp fetch a new picture instead of its saved one.
export const pageMeta = (key: SeoKey) => meta(key === 'home' ? 'home-customers' : key, seo[key])
export const projectMeta = (p: Project) => meta(`work-${p.slug}`, { path: projectHref(p), title: p.seoTitle, description: p.intro })

function meta(picture: string, { path, title, description }: { path: string; title: string; description: string }): Metadata {
  const image = { url: `/og/${picture}.jpg`, width: 1200, height: 630, alt: title }
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: 'en_IN', type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}
