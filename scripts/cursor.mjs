// Draws the arrow and writes styles/cursor.css. Run with: npm run cursor
import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

const LEAN = 11 // 0 is the most tilted, 22 stands straight up
const SIZE = 32
const TIP = '5 5'

const svg = (fill) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 32 32"><path d="M5.2 4.6 26 12.4c1 .4 1 1.8 0 2.1l-8.2 2.9c-.3.1-.6.4-.7.7L14.2 26.2c-.4 1-1.8 1-2.1 0L3.8 6c-.4-.9.5-1.8 1.4-1.4Z" fill="${fill}" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" transform="rotate(${LEAN} ${TIP})"/></svg>`)
const png = async (fill, scale) => `url("data:image/png;base64,${(await sharp(svg(fill), { density: 72 * scale }).resize(SIZE * scale).png({ palette: true, compressionLevel: 9 }).toBuffer()).toString('base64')}") ${scale}x`
const set = async (fill) => `image-set(${await png(fill, 1)}, ${await png(fill, 2)}) ${TIP}`

const plain = await set('#10131f')
const link = await set('#1d43d8')

writeFileSync(new URL('../styles/cursor.css', import.meta.url), `/* Made by scripts/cursor.mjs. The arrow is a real system cursor with its own picture, so it never lags.
   Touch screens and older browsers keep their normal cursor. */
:root { --cursor: auto; --cursor-link: pointer; --cursor-drag: grab; --cursor-dragging: grabbing; }
@media (hover: hover) and (pointer: fine) {
  @supports (cursor: image-set(url("a.png") 1x) 0 0, auto) {
    :root {
      --cursor: ${plain}, auto;
      --cursor-link: ${link}, pointer;
      --cursor-drag: var(--cursor-link);
      --cursor-dragging: var(--cursor-link);
    }
  }
}
html { cursor: var(--cursor); }
a, button, label { cursor: var(--cursor-link); }
`)
