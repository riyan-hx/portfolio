// On Windows, Next writes out/work/__next.work/__PAGE__.txt but the site asks for
// out/work/__next.work.__PAGE__.txt. Put the files where they are asked for.
// On Linux and Mac there is nothing to move.
import { readdirSync, renameSync, rmdirSync } from 'node:fs'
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
