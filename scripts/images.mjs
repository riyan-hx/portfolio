// Turns the large originals into resized AVIF and WebP files plus a size manifest.
// Usage: npm run images [-- folder folder ...]
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const folders = process.argv.length > 2 ? process.argv.slice(2) : ['../portfolio-handoff/images', '../portfolio-project-pages/images']
const out = path.resolve('public/img')
await mkdir(out, { recursive: true })
sharp.concurrency(2)

const widthsFor = (name, w) => {
  let steps = [320, 640, 960, 1280, 1600]
  // Shown up to 1120 wide on the project pages, so sharp screens need more.
  if (/^(mockup-|medco-dashboard|future-calicut-stage|planex-brochure-mockup|game-site-3)/.test(name)) steps.push(2240)
  if (/^(logo-|laurel-)/.test(name)) steps = [320]
  else if (/^site-/.test(name)) steps = [400, 720]
  else if (name === 'popees-full-page') steps = [320, 640, 960, 1440]
  else if (/^(popees-|app-screen|planner-.*-phone|kit-|hackathon)/.test(name)) steps = [320, 640, 960]
  const fit = steps.filter((s) => s < w)
  if (fit.length < steps.length) fit.push(w)
  return [...new Set(fit)]
}

const exists = (f) => stat(f).then(() => true, () => false)
const manifest = {}
const jobs = []
const files = (await Promise.all(folders.map(async (f) => (await readdir(f)).map((file) => ({ src: path.resolve(f), file }))))).flat()
for (const { src, file } of files.sort((a, b) => (a.file < b.file ? -1 : 1))) {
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
