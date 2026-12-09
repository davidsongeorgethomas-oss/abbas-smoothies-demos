# Abbas' Smoothies: Classic 3D

Bright, playful version. The hero slides between four flavours on pastel backgrounds, with the real jar photos inside a three.js scene of floating fruit.

- **Live:** https://abbas-demo-classic.vercel.app (Vercel project `abbas-demo-classic`)
- **Private demo:** `noindex` is set; don't connect a domain until the owner approves.
- Part of the three-site repo; see the [root README](../../README.md) and [docs/SITES.md](../../docs/SITES.md) for the full tour.

## Run

```bash
npm install
npm run dev                                   # http://localhost:3000
npm run build && npx next start -p 3202       # production build locally
```

## Where things are

- `src/app/page.tsx`: section order
- `src/components/Hero.tsx` + `src/components/three/HeroScene.tsx`: flavour slides, jar planes, fruit
- `src/lib/store.ts`: when to switch on 3D (desktop, first touch on phones, never with reduced motion / no WebGL)
- `Story`, `DrumRoll`, `Signatures`, `Shakes`, `Croffles` (drizzle sequence), `Menu`, `ShopPhotos`, `Visit`, `InstaFooter`
- `src/components/OrderSheet.tsx` + `src/lib/cart.tsx`: order list
- `src/components/ColourChooser.tsx` + end of `src/app/globals.css`: palettes
- `src/lib/data.ts`: all content (incl. `FLAVOURS` for the hero)
- `public/media/`: real Abbas images, frames and loops (how each was made: [docs/MEDIA.md](../../docs/MEDIA.md))

## Common edits

- **Content, prices, hours, phone, delivery links:** `src/lib/data.ts`
- **Make a palette permanent:** [docs/COLOUR-CHOOSER.md](../../docs/COLOUR-CHOOSER.md)
- **Deploy:** `../../scripts/deploy.sh preview classic-3d` then `../../scripts/deploy.sh prod classic-3d` (run from the repo root)

The original handoff notes for this site are in [docs/history/classic-3d-handoff-notes.md](../../docs/history/classic-3d-handoff-notes.md).
