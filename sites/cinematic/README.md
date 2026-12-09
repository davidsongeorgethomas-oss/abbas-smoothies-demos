# Abbas' Smoothies: Cinematic

Dark, filmic version built from Abbas' own footage. The hero fills a real clear jar with the real Abbas Mix as you scroll (`JarFillStage.tsx`).

- **Live:** https://abbas-demo-cinematic.vercel.app (Vercel project `abbas-demo-cinematic`)
- **Private demo:** `noindex` is set; don't connect a domain until the owner approves.
- Part of the three-site repo; see the [root README](../../README.md) and [docs/SITES.md](../../docs/SITES.md) for the full tour.

## Run

```bash
npm install
npm run dev                                   # http://localhost:3000
npm run build && npx next start -p 3200       # production build locally
```

## Where things are

- `src/app/page.tsx`: section order
- `src/components/Sections.tsx`: Ticker, Lineup, Film, Colour, Croffles, Bistachio, Menu, Visit, Footer
- `src/components/Hero.tsx` + `JarFillStage.tsx`: the scroll-driven jar fill
- `src/components/Chrome.tsx`: header, mobile menu and bottom bar, cursor
- `src/components/OrderDrawer.tsx` + `src/lib/order.tsx`: order list
- `src/components/ShopPhotos.tsx`: "Zis is za shop."
- `src/components/ColourChooser.tsx` + end of `src/app/globals.css`: palettes
- `src/lib/data.ts`: all content; `src/lib/status.ts`: open/closed
- `public/media/`: real Abbas images, frames and loops (how each was made: [docs/MEDIA.md](../../docs/MEDIA.md))

## Common edits

- **Content, prices, hours, phone, delivery links:** `src/lib/data.ts`
- **Make a palette permanent:** [docs/COLOUR-CHOOSER.md](../../docs/COLOUR-CHOOSER.md)
- **Deploy:** `../../scripts/deploy.sh preview cinematic` then `../../scripts/deploy.sh prod cinematic` (run from the repo root)

The original handoff notes for this site are in [docs/history/cinematic-handoff-notes.md](../../docs/history/cinematic-handoff-notes.md).
