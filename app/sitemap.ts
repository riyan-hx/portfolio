import type { MetadataRoute } from 'next'
import { seo, site } from '@/content/site'

export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(seo).map(({ path }) => ({ url: new URL(path, site.url).href }))
}
