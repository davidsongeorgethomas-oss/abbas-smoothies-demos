# History: how the three sites came to be

A record of every round of feedback and every decision, so nobody has to re-ask.

## Background

- **Who:** Abbas' Smoothies, 531 Richmond St, London, ON. Layered smoothies in jars, thick shakes, croffles, crepes and Karak, open late (till 2 am Thu–Sat). Sister company of Shelby's Shawarma. Brand voice: Abbas' accent ("za", "zis", "Bistachio", "Don't be 3abeet", "Za best in za west").
- **Why:** a friend who works at Shelby's offered to show the owners a demo website. It's a warm lead for the website side business.
- **Brief:** `~/Downloads/CLAUDE_CLI_BRIEF.md`, plus reference videos in `~/Downloads/Website Reference Videos` (Maison croissant and Smash burger scroll-sequence sites, and "Blendy").
- **Ground rules:**
  - Don't fake data: prices stay "$ —" and the phone stays hidden until confirmed.
  - Use the owner's material only in the private demo.
  - Confirm before public deploys.
  - Change only what is asked.

## 2026-12-06: v1 and v2

- **v1 ("3D")**, now `sites/bw-retro`:
  - React Three Fiber hero: a procedural glass jar whose flavour changes on scroll, plus an interactive 3D croffle.
  - GSAP and Lenis motion, accent copy.
- The user chose **no Higgsfield** (paid AI video) for now. Buy it only after the owner likes a demo.
- The user found v1 "lame, cliche, AI-looking" with no action buttons, and asked for something **more realistic and cinematic** while keeping v1.
- **v2 ("cinematic")**, now `sites/cinematic`:
  - Dark, HUD-style, built from Abbas' own Instagram reels: scroll-scrubbed frame sequences and video loops.
  - A logo cut from their poster.
  - A real order drawer with Add buttons everywhere.
- Both were hosted on Vercel (account davidsongeorgethomas-oss) as public links with `noindex`, so the friend could open them on a phone:
  - v1: abbas-demo-3d.vercel.app
  - v2: abbas-demo-cinematic.vercel.app

## 2026-12-07: more colour, real imagery

- "Make these a lil more active, less AI-generated, more colour, engaging and user friendly."
- v1 got real photos and footage instead of illustrations, the drizzle sequence instead of the 3D croffle, real polaroids, the real badge and a cart.
- The colourful v1 at this point is the one the friend reviewed. Its deployment was later restored as site 3.
- The friend sent feedback as a Malayalam WhatsApp video. Hugging Face is blocked on this network, so it couldn't be transcribed locally; the user summarised it: fewer videos, more moving 3D and photos, less "AI-ish" feel, fewer colours, and a first impression that's "extra amazing".

## 2026-12-08: the clarified brief, and site 3

**Friend's written feedback:**
- **Cinematic:** replace the opening scroll video with a realistic jar filling with liquid as you scroll. Keep everything else and change nothing else. Add more photos and reduce the AI feel.
- **3D site:** make it a black-and-white retro scheme with less AI look, fewer videos and more photos.

**What was done:**
- **Restore first.** The cinematic site had been redesigned before this brief arrived. The exact live source was restored from Vercel (`scripts/vercel-restore.mjs`), verified identical, and then only the hero was changed. Lesson recorded: change only what is asked.
- **Cinematic hero:** `JarFillStage.tsx`.
  - The owner's studio photo of a full Abbas Mix is split into three layers: clear empty jar, full jar and lid (`scripts/media/make-fill-layers.py`).
  - As you scroll, the jar fills bottom-up behind a moving liquid surface, with a pour stream and a gauge. The real lid lands at the end.
  - Fill levels match the photo's real layer boundaries, so the chapter labels stay in sync.
  - The REC/timecode HUD was removed.
- **Cinematic lineup:** 12 items, using the owner's studio cut-outs instead of AI-looking posters. Biscoff, Karak, a Nutella crepe and a Bistachio croffle were added.
- **v1 became B&W retro:**
  - Newsprint palette (the colour tokens remapped), Abril Fatface + Libre Franklin.
  - The hero is a CSS 3D ring of studio cut-outs that turns on scroll.
  - Videos removed; real cut-outs and photos added; a printed-menu style with dotted leaders.
- The user liked both: **"Keep them as it is."**
- **Site 3, classic:**
  - The user suggested keeping the old colourful 3D site too, with a hero like the Blendy reference.
  - The Dec 7 deployment was restored into `sites/classic-3d`. The new hero has flat pastel slides per flavour, a giant sliding white word, and the real jar cut-outs as planes inside the three.js fruit scene.
  - Flavour → jar: Mango → Abbas Mix, Dragon → Tornado, Strawberry → Strawberry Vanilla, Bistachio → Bistachio shake.
  - Live at abbas-demo-classic.vercel.app.
- **Classic "less AI-ish" pass:** the menu became printed-menu style with real photos only, the Shakes became real jars plus a ruled list, and the marquee became level and plain.
- **Cinematic:**
  - The bright yellow "Real jars" band and pink "Made in-house" band got retro options to review.
  - The croffles scroll was shortened from 380svh to 200svh of scrolling, about 3.8 down to 2 screen heights (`heightVh`).
- **Colour chooser on all three:** light retro palettes plus two dark ones each, readable in every palette (contrast fixes for the dark modes). See [COLOUR-CHOOSER.md](COLOUR-CHOOSER.md).
- **Design skills:**
  - The user asked for the taste-skill, impeccable and Emil Kowalski skills.
  - All three were security-reviewed before install, and impeccable's closed-source engine binary was left out.
  - They were used as reviewers, not rebuilders. See [DESIGN-REVIEW.md](DESIGN-REVIEW.md).
- **Round 1 (small cleanup):** labels above headings, section numbers and ✦ glyphs removed, browser surfaces themed, buttons press on tap. The user couldn't see a difference, so a highlighted comparison was made.
- **Round 2 (bigger changes, as previews):**
  1. Cinematic: the mono "tech HUD" labels became serif italic and buttons went sentence case.
  2. All three: a new **"Zis is za shop."** section with four real stills from Abbas' own clips.
  3. Classic: the hard offset "sticker" shadows became soft shadows, and the hero counter and labels were removed.
- A section-by-section live-vs-preview comparison (`docs/compare/index.html`) was reviewed. The user said "The preview versions are good", so **all three went live** on the same links.

## Showcase

The friend showed all three to the owners. They liked them and are waiting on something before finalising. Everything was saved to this repo while we wait.
