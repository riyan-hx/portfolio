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
- `content/home.ts`, `projects.ts`, `story.ts`, `faq.ts` hold the words and brands.
- New pictures: run `npm run images` with the originals in `../portfolio-handoff`.
