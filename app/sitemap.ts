import type { MetadataRoute } from 'next'
import { projectHref, projects } from '@/content/projects'
import { seo, site } from '@/content/site'

export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.values(seo).map((s) => s.path), ...projects.map(projectHref)].map((path) => ({ url: new URL(path, site.url).href }))
}
