// On Windows, Next writes out/work/__next.work/__PAGE__.txt but the site asks for
// out/work/__next.work.__PAGE__.txt. Put the files where they are asked for.
// On Linux and Mac there is nothing to move.
import { readFileSync, readdirSync, renameSync, rmdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

function flatten(folder) {
  for (const e of readdirSync(folder, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === '_next' || e.name === 'img') continue
    const at = join(folder, e.name)
    flatten(at)
    if (!e.name.startsWith('__next.')) continue
    for (const f of readdirSync(at)) renameSync(join(at, f), join(folder, `${e.name}.${f}`))
    rmdirSync(at)
  }
}
flatten('out')

// The preview lives under a folder, so pictures and icons need that folder in front.
const base = process.env.NEXT_PUBLIC_BASE
if (base) {
  const asset = /(["'`(\s,])\/(?=(?:img|icons)\/|(?:favicon\.ico|icon-192\.png|apple-icon\.png))/g
  for (const f of readdirSync('out', { recursive: true })) {
    if (!/\.(html|txt|js|css)$/.test(f)) continue
    const at = join('out', f)
    writeFileSync(at, readFileSync(at, 'utf8').replace(asset, `$1${base}/`))
  }
}
