import type { Metadata } from 'next'
import { seo, site, type SeoKey } from '@/content/site'

export function pageMeta(key: SeoKey): Metadata {
  const { path, title, description } = seo[key]
  const image = { url: `/og/${key}.jpg`, width: 1200, height: 630, alt: title }
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: 'en_IN', type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}
