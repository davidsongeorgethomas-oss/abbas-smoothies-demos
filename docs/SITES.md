# The three sites, section by section

All three are single-page Next.js apps. `src/app/page.tsx` lists the sections in order, and `src/lib/data.ts` holds every piece of content.

## Shared building blocks

| Piece | Where | What it does |
|---|---|---|
| Content | `src/lib/data.ts` | Brand facts (`BRAND`: address, email, Instagram, Shelby's link, phone, delivery links), `HOURS`, `MENU` (categories → items with desc/quote), signatures, croffle toppings, `PRICE_PLACEHOLDER` ("$ —"). |
| Order list | cinematic `src/lib/order.tsx` + `OrderDrawer.tsx`; others `src/lib/cart.tsx` + `OrderSheet.tsx` | Context + localStorage cart. Add / quantity steppers, a floating Order button with a count, and a drawer with Copy order, Directions and delivery slots (shown as "coming soon" until links exist). Nothing is sent anywhere. |
| Open/closed | cinematic `src/lib/status.ts`; others inside `Visit.tsx` | Computes "Open now" or "Opens today at 4:30 pm" from `HOURS` in the visitor's clock. Late nights are marked. |
| Scroll engine | `SmoothScroll.tsx` (Lenis) + GSAP ScrollTrigger | Smooth scrolling and pinned sections. Pins created late call a sorted `ScrollTrigger.refresh()` so later sections measure correctly. |
| Frame sequences | `ScrollSequence.tsx` | Draws WebP frames from `public/media/seq/<name>/{d,m}` to a canvas as you scroll. Phones use the smaller `m` frames and skip every 2nd frame. |
| Video loops | `LoopVideo.tsx` | Muted, inline, poster first; loads only near the viewport. |
| Colour chooser | `ColourChooser.tsx` + end of `globals.css` | See [COLOUR-CHOOSER.md](COLOUR-CHOOSER.md). |
| Shop photos | `ShopPhotos.tsx` | "Zis is za shop.": four real stills (counter, crew, first bite, hand-drawn jar), styled per site. |
| Privacy | `src/app/layout.tsx` | `robots: { index: false, follow: false }` on every site. |
| Accessibility | throughout | Skip link, labelled controls, keyboard-operable menu tabs (arrow keys), visible focus rings, `prefers-reduced-motion` respected (animations rest, nothing stays hidden). |

## 1. Cinematic (`sites/cinematic`)

Dark film look in Anton (headlines), Instrument Serif italic (labels, captions, nav) and Inter Tight (body).

| # | Section | Component | Notes |
|---|---|---|---|
| 0 | Preloader | `Preloader.tsx` | Real logo, short intro. |
| 1 | Hero: "Zis is za Abbas Mix" | `Hero.tsx` + `JarFillStage.tsx` | Scroll fills a real clear jar bottom-up with the real Abbas Mix: mango chunks → creamy mango → creamy strawberry → sour strawberry, then the lid lands. Background colour, giant word, chapter text and side gauge follow the layer. Layers come from `public/media/cut/fill-*.webp`. Constants: `TOP=190/1352`, `BOTTOM=1345/1352`, `FRAMES=139`, `STOPS` = measured layer boundaries. Scrolling up empties it. |
| 2 | Ticker | `Sections.tsx → Ticker` | Address, hours, slogan, "A Shelby's brozer company". Separator dots, not glyphs. |
| 3 | "Real jars. Real fruit. No filters." | `Lineup` | 12 products (`FEATURED`) with Add. Studio cut-outs sit in padded frames, photos fill theirs. Band colour = `--lineup-bg` (palette). |
| 4 | "Made in-house. Every jar. Every croffle." | `Film` | Triptych of brand-film loops: Pressed / Poured / Devoured. Band colour = `--film-bg` (palette). |
| 5 | "What's your favourite colour?" | `Colour` | Their reel joke ("Me: Dragonfruit pink. Mango gold…") with the pour loop and Add. |
| 6 | Croffles | `Croffles` | Drizzle frame sequence (86 frames, `heightVh=200`) with chapters, then all 15 croffles as chips with Add. |
| 7 | "Za Bistachio" | `Bistachio` | "Abbas's favourite nut is…" reveal with the hand-drawn jar loop. |
| 8 | "What are we having, my friend?" | `Menu` | Full menu: tabs (Abbas Favourite, Za Shakes, Ice Cream in Za Middle, Herbal Jasmine Iced Teas, Classic / Signature / Cheesecake Croffles, plus crepes and hot drinks), every row has Add or a stepper. |
| 9 | "Zis is za shop." | `ShopPhotos.tsx` | Four real stills, rounded, zoom 1.03 on hover. |
| 10 | "Open late. Come through." | `Visit` | Store footage, live status, hours table, dark Google map, Get directions / Email us / "Phone coming soon". |
| 11 | @abbassmoothies + footer | `Footer` | Six Instagram tiles, links, address, Shelby's link. |

Always on screen (`Chrome.tsx`): a header that hides on scroll down (links + Order with count), a full-screen mobile menu, a mobile bottom bar (Menu / Directions / Order), and a custom cursor on mouse devices.

## 2. B&W retro (`sites/bw-retro`)

Newsprint black and white: Abril Fatface (display) and Libre Franklin (text), thin rules, double rules, dotted price leaders. Product photos are the only colour.

| # | Section | Component | Notes |
|---|---|---|---|
| 0 | Loader | `Loader.tsx` | Also triggers the sorted ScrollTrigger refresh. |
| 1 | Hero: "Legendary smoozies." | `Hero.tsx` | A CSS 3D ring (`perspective`, `preserve-3d`) of the owner's jar cut-outs (`JARS` in data.ts) that turns with scroll. The front jar's name and description update; the thumbnails pick a jar; Add to order. The doodle pattern background (`pattern.webp`) is the owner's. |
| 2 | Marquee | `Marquee.tsx` | Catchphrases. |
| 3 | "Abbas is not just a guy who makes smoothies…" | `Story.tsx` | Word-by-word reveal and a three-step story (Shelby's → experiments → own shop) with the store photo. |
| 4 | "Za Bistachio" | `DrumRoll.tsx` | Pinned drum roll: "Abbas's favourite nut is…", then the letters drop and polaroids land. |
| 5 | "Abbas' favourites" | `Signatures.tsx` | Horizontal row of cards: photo, quote, Add. |
| 6 | "Za Shakes" | `Shakes.tsx` | Real jar cut-outs with scroll-driven 3D tilt plus a ruled list. Add buttons invert on the dark ground. |
| 7 | "Za Croffles" + crepes | `Croffles.tsx` | Croffle photos + the full topping list; a dark crepes block with the crepe and Karak cut-outs. |
| 8 | "What are we having?" | `Menu.tsx` | Printed-menu tabs, ruled rows, dotted leaders, real thumbnails where they exist. |
| 9 | "Zis is za shop." | `ShopPhotos.tsx` | Four real stills in thin black frames. |
| 10 | "Come see Abbas" | `Visit.tsx` | Hours card with today highlighted, live status, map, Directions / Email. |
| 11 | @abbassmoothies, footer | `InstaFooter.tsx` | Instagram tiles, marquee, newsletter form (demo only), contact. |

The `src/components/three/` folder is from the earlier 3D version and isn't used any more (no imports). It's kept so that version can be brought back.

## 3. Classic 3D (`sites/classic-3d`)

Bright pop style: Lilita One + DM Sans, cream/mango/dragonfruit/pistachio palette, soft shadows (the hard "sticker" offsets were removed on 2026-12-08).

| # | Section | Component | Notes |
|---|---|---|---|
| 0 | Loader | `Loader.tsx` | |
| 1 | Hero: flavour slides | `Hero.tsx` + `three/HeroScene.tsx` | Pinned for 420svh. Four flavours (Mango, Dragon, Strawberry, Bistachio) slide sideways. Each has a flat pastel background, a giant white word, and the real jar photo as a plane in the three.js scene (`JarPlanes`) with 40 3D fruit pieces. Fruit shows only for the current flavour and passes in front of and behind the jar. Mobile shows the jar photo until the first touch. |
| 2 | Marquee | `Marquee.tsx` | Plain, level ticker. |
| 3 | Story | `Story.tsx` | Same story as B&W, in pop styling. |
| 4 | "Za Bistachio" | `DrumRoll.tsx` | Drum roll on pistachio green with polaroids. |
| 5 | "Abbas' favourites" | `Signatures.tsx` | Colour cards per drink with photo, quote, Add. |
| 6 | "Za Shakes" | `Shakes.tsx` | Chocolate ground with drips (they follow the palette via `--page-vanilla`), video loop, real jars and the shakes list. |
| 7 | "Za Croffles" | `Croffles.tsx` | Drizzle frame sequence (86 frames, 320svh) with sticker captions and topping chips. |
| 8 | "What are we having?" | `Menu.tsx` | Printed-menu tabs and rows with real photos only. |
| 9 | "Zis is za shop." | `ShopPhotos.tsx` | Four real stills, rounded, soft shadow. |
| 10 | "Come see Abbas" | `Visit.tsx` | Mango ground, hours card, map, Directions / Email. |
| 11 | @abbassmoothies, footer | `InstaFooter.tsx` | Colour Instagram tiles, marquee, footer. |

3D quality (`src/lib/store.ts`): desktop gets 3D right after the loader. Phones start with the jar photo and switch to 3D on first touch or scroll. Reduced motion, no WebGL, or software-only WebGL keep the photo.
