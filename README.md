# Abbas' Smoothies: three demo websites

Three demo websites for **Abbas' Smoothies** (531 Richmond St, London, Ontario; Instagram [@abbassmoothies](https://www.instagram.com/abbassmoothies); sister brand of Shelby's Shawarma). They were built so a friend at Shelby's could show the owners three directions. The owners liked them and are deciding. This repo holds everything needed to pick the work back up: the source of all three sites, the media, the scripts that made the media, and the decision history.

> **Private demo.** Every site has `robots: noindex`. Abbas' logo, photos and footage are used with the friend's go-ahead for this pitch only. Don't connect a domain, make this repo public or reuse the media elsewhere until the owner approves.

## The three sites

| | Site | Live link | Folder | Vercel project | In one line |
|---|---|---|---|---|---|
| 1 | **Cinematic** | https://abbas-demo-cinematic.vercel.app | `sites/cinematic` | `abbas-demo-cinematic` | Dark, filmic, built from Abbas' own footage. The hero is a real jar that fills up as you scroll. |
| 2 | **B&W retro** | https://abbas-demo-3d.vercel.app | `sites/bw-retro` | `abbas-demo-3d` | Newsprint black and white with serif type. The hero is a turning 3D ring of the owner's studio jar photos. |
| 3 | **Classic 3D** | https://abbas-demo-classic.vercel.app | `sites/classic-3d` | `abbas-demo-classic` | Bright and playful. Pastel slides per flavour with real jar photos inside a three.js fruit scene. |

All three have:
- A pickup **order list**: Add buttons everywhere, a drawer with quantities, Copy order and Directions. It is stored in the browser; nothing is sent anywhere.
- The full **menu** with tabs, the **hours** with a live open/closed status, a **map** and **Get directions**.
- A **"Zis is za shop."** section with four real photos.
- A **colour chooser**. The "Colours" button at the bottom-left switches palettes (light and dark); see [docs/COLOUR-CHOOSER.md](docs/COLOUR-CHOOSER.md).

Link tricks for showing the sites:
- `?nocolours`: hides the Colours button, e.g. `https://abbas-demo-3d.vercel.app/?nocolours`
- `?palette=<key>`: opens in a palette, e.g. `?palette=midnight`. Add `&nocolours` to also hide the button.
- A device remembers the last palette picked. Choose the first option in the list to reset it.

## Repo layout

```
abbas-smoothies/
├── README.md                  ← you are here
├── sites/
│   ├── cinematic/             Next.js app → abbas-demo-cinematic.vercel.app
│   ├── bw-retro/              Next.js app → abbas-demo-3d.vercel.app
│   └── classic-3d/            Next.js app → abbas-demo-classic.vercel.app
├── scripts/
│   ├── deploy.sh              build + deploy one or all sites (preview or production)
│   ├── vercel-restore.mjs     download a deployment's source from Vercel (disaster recovery)
│   └── media/                 ffmpeg + Pillow scripts that made every image, frame and loop
├── source/owner-files/        the owner's original studio cut-outs and logo (inputs to the scripts)
└── docs/
    ├── HISTORY.md             what happened when, every piece of feedback and every decision
    ├── SITES.md               section-by-section tour of each site and how it works
    ├── COLOUR-CHOOSER.md      all palettes and how to make one permanent
    ├── MEDIA.md               every media file: where it came from and how it was made
    ├── DEPLOY.md              Vercel setup, deploying, rolling back, restoring
    ├── OWNER-TODO.md          what we still need from Abbas before going real
    ├── DESIGN-REVIEW.md       the anti-"AI look" review and the skills' security review
    ├── compare/index.html     live-vs-preview screenshots from the last design pass
    └── history/               the original handoff notes for each site
```

## Run a site locally

Needs Node 22+ (built with Next.js 16.5, React 19.3).

```bash
cd sites/cinematic        # or bw-retro, classic-3d
npm install
npm run dev               # http://localhost:3000, hot reload
# or, closer to production:
npm run build && npx next start -p 3200
```

Content (menu, prices, hours, address, phone, delivery links) lives in **`src/lib/data.ts`** in each site.

## Deploy

```bash
scripts/deploy.sh preview all        # preview links only, live sites untouched
scripts/deploy.sh prod cinematic     # put one site live
scripts/deploy.sh prod all           # put all three live
```

The site folders are linked to Vercel through `sites/<name>/.vercel/` (git-ignored). On a new machine, run `npx vercel link` in each site folder and pick the matching project. See [docs/DEPLOY.md](docs/DEPLOY.md) for rollback and restore.

## Stack

| | Cinematic | B&W retro | Classic 3D |
|---|---|---|---|
| Framework | Next.js 16.5 App Router, React 19.3, TypeScript | same | same |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`) | same | same |
| Scroll / motion | GSAP ScrollTrigger, Lenis, Motion | same | same |
| 3D | none (scroll-driven photo layers) | CSS 3D transforms | React Three Fiber, drei, three.js |
| Fonts | Anton, Instrument Serif, Inter Tight | Abril Fatface, Libre Franklin | Lilita One, DM Sans |
| Cart key (localStorage) | `abbas-order-v1` | `abbas-v1-cart` | `abbas-v1-cart` |
| Palette key (localStorage) | `abbas-cin-palette` | `abbas-bw-palette` | `abbas-classic-palette` |

## Status (2026-12-08)

- All three sites are live and approved by the user. They were shown to the owners, who liked them and are waiting on something before finalising.
- **Still placeholders:** prices ("$ —", only the carrot cake's $5.99 is real), the phone number (hidden: two different numbers were found online), delivery links, and the newsletter form (demo only). The full list is in [docs/OWNER-TODO.md](docs/OWNER-TODO.md).
- **Next steps once the owner decides:**
  1. Lock the chosen site and palette ([docs/COLOUR-CHOOSER.md](docs/COLOUR-CHOOSER.md)).
  2. Fill in the real data.
  3. Remove `noindex` and connect their domain.
  4. Optionally add AI-generated hero shots (Higgsfield, phase 2) as extra scroll sequences.
