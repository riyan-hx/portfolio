import type { Kind } from './projects'

export const filters: { key: 'all' | Kind; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'websites', label: 'Websites' },
  { key: 'apps', label: 'Apps' },
  { key: 'branding', label: 'Branding' },
  { key: 'dashboards', label: 'Dashboards' },
]
