// Turns the large originals into resized AVIF and WebP files plus a size manifest.
// Usage: npm run images [-- path/to/originals]
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = path.resolve(process.argv[2] ?? '../portfolio-handoff/images')
const out = path.resolve('public/img')
await mkdir(out, { recursive: true })
sharp.concurrency(2)

const widthsFor = (name, w) => {
  let steps = [320, 640, 960, 1280, 1600]
  if (/^(logo-|laurel-)/.test(name)) steps = [320]
  else if (/^site-/.test(name)) steps = [400, 720]
  else if (/^(popees-|app-screen|planner-.*-phone|kit-|hackathon)/.test(name)) steps = [320, 640, 960]
  const fit = steps.filter((s) => s < w)
  if (fit.length < steps.length) fit.push(w)
  return [...new Set(fit)]
}

const exists = (f) => stat(f).then(() => true, () => false)
const manifest = {}
const jobs = []
for (const file of (await readdir(src)).sort()) {
  const name = file.replace(/\.\w+$/, '')
  const { width, height } = await sharp(path.join(src, file)).metadata()
  const widths = widthsFor(name, width)
  manifest[name] = [width, height, widths]
  for (const w of widths) {
    const base = path.join(out, `${name}-${w}`)
    const img = () => sharp(path.join(src, file)).resize({ width: w })
    // Posters and pages carry small text, so quality stays high.
    jobs.push(async () => { if (!(await exists(`${base}.webp`))) await img().webp({ quality: 82 }).toFile(`${base}.webp`) })
    jobs.push(async () => { if (!(await exists(`${base}.avif`))) await img().avif({ quality: 62, effort: 3 }).toFile(`${base}.avif`) })
  }
}
await writeFile('lib/images.json', JSON.stringify(manifest))
const total = jobs.length
await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()() }))
console.log(`${Object.keys(manifest).length} pictures, ${total} files`)
