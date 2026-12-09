# Site 3 · Abbas classic (2026-12-08)
This is the original colourful 3D site exactly as the friend reviewed it on Dec 7 (restored from Vercel deployment `abbas-demo-3d-69v2km1m4`). Only the opening changed, following the "Blendy" reference video (Downloads/WhatsApp Video 2026-12-07 at 8.55.47 PM (3).mp4):
- Flat pastel background per flavour, and a giant white word that slides sideways.
- The owner's real jar cut-outs are planes inside the three.js scene (`JarPlanes` in `three/HeroScene.tsx`), so the 3D fruit passes in front of and behind them. Jars slide horizontally between flavours.
- Only the current flavour's fruit shows, and some of it floats close to the camera.
- Flavour → jar: Mango → Abbas Mix, Dragon → Tornado, Strawberry → Strawberry Vanilla, Bistachio → Bistachio shake.
- Live: https://abbas-demo-classic.vercel.app (Vercel project abbas-demo-classic). Local: `npx next start -p 3300`.

# Abbas' Smoothies demo: handoff notes

Private demo. `robots: noindex` is set in `src/app/layout.tsx`. Don't connect a domain or publish until the owner approves.

## Run
```
npm run build && npx next start -p 3100   # http://localhost:3100
npm run dev                               # dev mode
```

## Edit content in one place
`src/lib/data.ts` holds the menu, flavours, hours, address, phone, delivery links and croffle toppings.

## Still needed from the owner (placeholders in the site)
| Item | Where it goes |
|---|---|
| Real logo (SVG/PNG) | `src/components/Logo.tsx` (currently a recreation) |
| Photo of Abbas | `src/components/Story.tsx` (the "photo goes here" card) |
| Prices | `PRICE_PLACEHOLDER` in `data.ts` (shows "$ —") |
| Correct phone number | `BRAND.phone` in `data.ts` (hidden until set) |
| Delivery app links | `BRAND.delivery` in `data.ts` (show "link coming soon") |
| Instagram post images | `TILES` in `src/components/InstaFooter.tsx` |
| Newsletter provider | Footer form is demo-only, not connected |

## How the 3D works
- Hero: `src/components/three/HeroScene.tsx`, a procedural glass jar with layered smoothie, label, lid and floating fruit (React Three Fiber). Scroll drives `heroStore.progress` (set in `Hero.tsx`).
- Croffle: `src/components/three/CroffleScene.tsx`, a waffle-pressed croissant. Toppings drop when a chip is clicked.
- Quality (`src/lib/store.ts`): desktop gets 3D right after the loader. Phones show the illustrated jar first and switch to 3D on first touch or scroll. Reduced motion, no WebGL, or software-only WebGL get the illustration only.

## Phase 2 (after owner says yes): Higgsfield
Swap the hero jar for photoreal scroll-scrubbed frame sequences (pour, fruit burst), and the croffle for a layered "croissant splits open" sequence like the Maison reference. Keep the current 3D as the fallback.

## Lighthouse (mobile, local, last run)
Performance 72 · Accessibility 97 · Best practices 100 · SEO 60 (only because of the intentional noindex).
LCP 1.0 s, CLS 0.001. Total blocking time is about 1.2 s. To reach 85+, the next steps are fewer motion components in Menu/Loader and lazy hydration below the fold.
## Phase 2 (after owner says yes)
Higgsfield can add shots their reels don't have (slow-motion fruit bursts, macro pours) as extra scroll sequences. The engine is `src/components/ScrollSequence.tsx`: drop frames into `public/media/seq/<name>/{d,m}` and add a section.

## Colour chooser (2026-12-08)
A "Colours" pill at the bottom-left opens the palette list, and the choice is remembered on that device. `?palette=<key>` applies a palette from a link, and `?nocolours` hides the chooser.
Palettes are `html[data-palette]` rules at the end of src/app/globals.css. To make one permanent, copy its values into the defaults and remove <ColourChooser /> from page.tsx.
