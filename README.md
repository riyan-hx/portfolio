# Riyan, portfolio

Five static pages: Home, Work, Branding, Prices, About. Next.js, TypeScript, CSS Modules.

```
npm install
npm run dev      # http://localhost:3100
npm test         # prices, planner, game and WhatsApp messages
npm run build    # writes the site to out/
```

## Where to change things

- `content/prices.ts` holds every price.
- `content/messages.ts` holds every WhatsApp message.
- `content/site.ts` holds the links, domain and page titles. Fill in `instagram` and the footer link appears.
- `content/projects.json` holds every project page: words, pictures, order, and which four show on Home. Set `published` to `false` to hide a project everywhere (page, cards, filters, count and sitemap).
- `content/home.ts`, `websites.ts`, `story.ts`, `faq.ts` hold the other words and brands.
- The mouse arrow: change its lean or colours in `scripts/cursor.mjs`, then run `npm run cursor`. The handwritten note beside it comes from `data-cursor="have a look"` on any element.
- New pictures: run `npm run images` with the originals in `../portfolio-handoff`.
