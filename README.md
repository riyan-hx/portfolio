# Riyan, portfolio

Five static pages: Home, Work, Branding, Prices, About. Next.js, TypeScript, CSS Modules.

```
npm install
npm run dev      # http://localhost:3100
npm test         # prices, planner, game and WhatsApp messages
npm run build    # writes the site to out/
```

## Where to change things

- `content/prices.ts` holds every price. `COMBO` is the discount for taking more than one thing: 10% off everything except the biggest item.
- `public/design-pitchdeck` and `public/pitch-deck` are the two decks used in outreach. Keep them: their links are already out there.
- `content/messages.ts` holds every WhatsApp message.
- `content/site.ts` holds the links, domain and page titles. Fill in `instagram` and the footer link appears.
- `content/projects.json` holds every project page: words, pictures, order, and which four show on Home. Set `published` to `false` to hide a project everywhere (page, cards, filters, count and sitemap).
- `content/home.ts`, `websites.ts`, `story.ts`, `faq.ts` hold the other words and brands.
- The mouse arrow: change its lean or colours in `scripts/cursor.mjs`, then run `npm run cursor`. The handwritten note beside it comes from `data-cursor="have a look"` on any element.
- New pictures: run `npm run images` with the originals in `../portfolio-handoff`.
