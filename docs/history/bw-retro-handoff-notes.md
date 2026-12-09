# Abbas' Smoothies demo: handoff notes

Private demo. `robots: noindex` is set in `src/app/layout.tsx`. Don't connect a domain or publish until the owner approves.

## Run
```
npm run build && npx next start -p 3100   # http://localhost:3100
npm run dev                               # dev mode
```

## Edit content in one place
`src/lib/data.ts` holds the menu, flavours, hours, address, phone, delivery links and croffle toppings.

## 2026-12-07 update: real imagery and ordering
- The illustrated jars are gone. Favourites, shakes, menu thumbnails, the Instagram strip and the story card now use Abbas' real photos and footage (`public/media`, shared with v2).
- The croffle section is the real drizzle footage, scrubbed by scroll (`ScrollSequence`), replacing the 3D croffle. Topping chips add croffles to the order.
- The drum roll ends with real polaroids plus Add buttons. The logo is the real badge (`public/media/img/logo-badge.png`).
- The cart (`src/lib/cart.tsx`, drawer in `OrderSheet.tsx`) gives Add / quantity everywhere, a floating Order button with a count, Copy order and Directions.
- Late-created pins trigger a sorted `ScrollTrigger.refresh()` (`Loader.tsx`). Without it, sections below them mis-measure.
- Live: https://abbas-demo-3d.vercel.app

## 2026-12-08 update: black & white retro (friend's feedback)
- Palette: newsprint paper and ink only, done by remapping the colour tokens in `globals.css`. Product photos are the only colour.
- Fonts: Abril Fatface (headlines) and Libre Franklin (text), replacing Lilita One and DM Sans. Buttons and cards use thin rules, with no hard shadows or bubbly radii.
- Hero: the procedural three.js jar is replaced by a CSS 3D ring of the owner's studio jar cut-outs (`public/media/cut`) that turns on scroll.
- Videos removed. Shakes and crepes use the real jar and plate cut-outs with scroll-driven 3D tilt, croffles use photos, and the menu uses real thumbnails only.
- Crepes and Karak were added to the menu from the owner's photos.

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
