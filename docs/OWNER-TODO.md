# What we still need from Abbas

Nothing on the sites is invented. Where we don't know something, the site shows a placeholder or hides it.

| Item | Current state on the sites | Where to change it |
|---|---|---|
| **Which site and colours** | All three live, each with the Colours button | [COLOUR-CHOOSER.md](COLOUR-CHOOSER.md) → make one permanent |
| **Prices** | "$ —" everywhere. The only known price is Biscuit Crème Carrot Cake $5.99, from their own post. | `PRICE_PLACEHOLDER` and items in `src/lib/data.ts` |
| **Phone number** | Hidden, shown as "Phone coming soon". Two numbers were found online, (519) 931-2161 and (226) 667-5569, so it needs confirming. | `BRAND.phone` in `data.ts` |
| **Delivery links** (Uber Eats, DoorDash, SkipTheDishes…) | The order drawer shows "link coming soon" and offers Copy order + Directions | `BRAND.delivery` in `data.ts` |
| **Hours** | Taken from their public listings; worth confirming | `HOURS` in `data.ts` |
| **Raw footage without captions** | The Abbas Mix clip has a faint smear where captions were covered | Re-run `scripts/media/make-sequences.sh` / `make-stills.sh` |
| **Logo as SVG** | PNG from the owner (`cut/logo.png`) plus a cut-out fallback | `src/components/Logo.tsx` / `public/media/` |
| **Photos of the shop, crew and Abbas** | "Zis is za shop." uses stills from 720p video | `public/media/img/real-*.webp` (keep the names, or edit `ShopPhotos.tsx`) |
| **Newsletter provider** | B&W and classic footers have a demo-only form | `InstaFooter.tsx` |
| **Domain** | None connected, on purpose | Vercel → Project → Domains |
| **Permission to go public** | All sites are `noindex` | `src/app/layout.tsx` |

## Phase 2 ideas (only if they want more)

- **Higgsfield (paid AI video):** add shots their reels don't have, such as slow-motion fruit bursts or macro pours, as extra scroll sequences. Drop the frames into `public/media/seq/<name>/{d,m}` and add a `ScrollSequence` section.
- **Online ordering:** connect the existing order list to a real provider. It's localStorage only today.
