# Abbas' Smoothies v2 (cinematic): handoff notes

This is the realistic version, built from Abbas' own Instagram footage and photos. v1 (the playful 3D one) lives in `../abbas` and is unchanged.
Private demo: `noindex` is set in `src/app/layout.tsx`. Don't publish or connect a domain until the owner approves.

## Run
```
npm run build && npx next start -p 3200   # http://localhost:3200
```

## What's on the page
1. Preloader showing the real logo.
2. **Hero**: the Abbas Mix built layer by layer from their reel, scrubbed frame by frame with scroll (139 frames). HUD shows timecode, frame counter and layer chapters (mango chunks → creamy mango → creamy strawberry → sour strawberry → lid on).
3. Ticker.
4. **Lineup**: 8 real products with Add buttons. Cards land one by one in a stepped, stop-motion style.
5. **Made in-house**: triptych of loops from their brand film (pressed / poured / devoured).
6. **"What's your favourite colour?"**: their reel joke, with a video loop.
7. **Croffles**: drizzle footage scrubbed by scroll (86 frames), then all 15 croffles with Add buttons.
8. **Za Bistachio**: drum-roll reveal plus the hand-drawn jar video.
9. **Full menu**: tabs, every item has Add or a quantity stepper.
10. **Visit**: store footage, live open/closed status, hours, dark map, Directions / Email.
11. Instagram strip and footer.

Action buttons: header Order (with count), Add on every product, an order drawer (quantity, copy order, directions, delivery slots), a mobile sticky bar (Menu / Directions / Order), Get directions and Email.

## 2026-12-08 update (friend's feedback)
- Hero: the scroll video is replaced by `JarFillStage.tsx`, built from the owner's studio photo. A clear empty jar (`fill-empty.webp`, derived from the photo with the printed badge kept) fills bottom-up with the real Abbas Mix (`fill-full.webp`) behind a moving liquid surface, with a pour stream while scrolling. The real lid (`fill-lid.webp`) lands at the end. Fill levels match the measured layer boundaries, so the chapter text and gauge stay in sync. Scrolling up empties it.
- REC/timecode HUD removed. The lineup now has 12 items, using studio cut-outs instead of AI-looking posters (Dragon Vanilla render → Strawberry Vanilla photo).
- Everything else is unchanged (restored byte-for-byte from the live deployment first).

## Media pipeline
Source reels are in `~/Downloads`. Outputs are in `public/media`:
- `seq/<name>/d` (720 px) and `seq/<name>/m` (432 px): WebP frames. Phones load every 2nd frame.
- `video/*.mp4`: muted loops, each with a `.webp` poster. They load only when near the viewport.
- `img/`: product stills plus the logo, cut from their poster (`logo-white.png`, `logo-badge.png`).
- The Abbas Mix reel had burned-in captions. They were removed with ffmpeg `delogo`, which leaves a faint smear band. **Ask the owner for the raw, caption-free footage.**

## Still needed from the owner
- Raw footage without captions, plus the logo as SVG.
- Prices. Only the carrot cake ($5.99) is known, from their own post. Everything else shows "$ —".
- Phone number (hidden until set in `src/lib/data.ts`).
- Delivery links (`BRAND.delivery`). Until then the drawer offers Copy order and Directions.

## Lighthouse (mobile, local)
Performance 73 · Accessibility 100 · Best practices 100. CLS 0, blocking time about 0.5 s. LCP is about 3.5 s, mostly from the intro preloader. Dropping or shortening it is the main lever if we need 85+.

## Phase 2 (after owner says yes)
Higgsfield can add shots their reels don't have (slow-motion fruit bursts, macro pours) as extra scroll sequences. The engine is `src/components/ScrollSequence.tsx`: drop frames into `public/media/seq/<name>/{d,m}` and add a section.

## Colour chooser (2026-12-08)
A "Colours" pill at the bottom-left opens the palette list, and the choice is remembered on that device. `?palette=<key>` applies a palette from a link, and `?nocolours` hides the chooser.
Palettes are `html[data-palette]` rules at the end of src/app/globals.css. To make one permanent, copy its values into the defaults and remove <ColourChooser /> from page.tsx.
