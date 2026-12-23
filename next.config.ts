import type { NextConfig } from 'next'
import path from 'node:path'

const config: NextConfig = {
  output: 'export',
  // Set only for the GitHub Pages preview, which lives under /portfolio.
  basePath: process.env.NEXT_PUBLIC_BASE || '',
  images: { unoptimized: true },
  devIndicators: false,
  turbopack: { root: path.resolve('.') },
}
export default config
