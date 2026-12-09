# Colour chooser

Each site has a small **"Colours"** button at the bottom-left. Tapping it opens a list split into **Light** and **Dark**, and the page recolours instantly. It was added on 2026-12-08 so the owners could try colours themselves during the showcase.

## How it works

- `src/components/ColourChooser.tsx` sets `<html data-palette="<key>">`. The first option ("current") removes the attribute.
- `src/app/globals.css` (at the end) has one `html[data-palette="…"]` rule per palette. Each rule overrides the Tailwind colour tokens (`--color-ink`, `--color-cream`, …) or, on the cinematic site, the two band variables `--lineup-bg` and `--film-bg`. Every utility like `bg-cream` reads those tokens, so the whole site follows.
- The choice is saved in localStorage (`abbas-cin-palette`, `abbas-bw-palette`, `abbas-classic-palette`) and written to the URL as `?palette=<key>`.
- `?palette=<key>` in a link applies a palette. `?nocolours` hides the button. `?review` opens the list straight away.
- Escape closes the list. The list's entrance animation is turned off under `prefers-reduced-motion`.

## Palettes

### Cinematic: changes the "Real jars" band and the "Made in-house" band

| Key | Name | "Real jars" band | "Made in-house" band |
|---|---|---|---|
| `current` | Current (bright) | `#ffb000` mango | `#ff4f9a` pink |
| `diner` | 50s Diner | `#e8b23a` | `#e06b5b` |
| `sunset` | 70s Sunset | `#e5a04a` | `#d08a62` |
| `sage` | Sage & Rose | `#b9c49a` | `#e3a8a0` |
| `teal` | Retro Teal | `#7fb8ae` | `#f0b65e` |
| `cola` | Cream & Cola | `#efe3c8` | `#e06b4e` |
| `mustard` | Mustard & Mint | `#d9a441` | `#8fae9b` |
| `oxblood` (dark) | Oxblood & Forest | `#5b1f24` | `#1f3a2e` |
| `midnight` (dark) | Midnight & Mustard | `#1b2638` | `#3a2a14` |

The dark options switch both bands to light text (`:is(#lineup, .band-film)` rules).

### B&W retro: changes the whole site's paper and ink

| Key | Name | Paper | Ink / accent |
|---|---|---|---|
| `current` | Black & White | `#f4f1ea` | `#121110` |
| `sepia` | Sepia Print | `#f1e4cc` | `#3a2a1e` |
| `red` | Paper & Diner Red | `#f4f1ea` | `#121110`, accents `#b3261e` |
| `navy` | Navy Newsprint | `#eee9dd` | `#1d2b4a` |
| `olive` | Olive & Cream | `#efe9d4` | `#2c3824` |
| `noir` (dark) | Noir (inverted) | `#141312` | `#f1ece2` |
| `midnight` (dark) | Midnight Navy | `#121a2b` | `#ece4d2`, accents `#e8b23a` |

In the dark options the hero's doodle pattern is inverted, and the footer stays dark so the white logo shows.

### Classic 3D: changes the page background and accents (the hero's flavour slides keep their pastels)

| Key | Name | Page | Mango / accent |
|---|---|---|---|
| `current` | Current (bright) | `#fff6e6` | `#ffb21a` / `#c70f6c` |
| `diner` | 50s Diner | `#f6ecd8` | `#e8b23a` / `#c4453a` |
| `sunset` | 70s Sunset | `#f3e6cf` | `#e5a04a` / `#b5562f` |
| `teal` | Seaside Teal | `#f2efe6` | `#f0b65e` / `#2f7f78` |
| `sage` | Sage & Rose | `#f4efe4` | `#c9b26a` / `#b0595c` |
| `night` (dark) | Night Shift | `#16120e` | `#ffb21a` / `#ff4f9a` |
| `plum` (dark) | Plum & Gold | `#2a1830` | `#e8a64a` / `#e86a9a` |

In the dark options, sections that were already dark or brightly coloured (shakes, croffles, visit, footer, hero) keep their original ink/cream pairing so text stays readable.

## Making a palette permanent (once the owner picks)

1. In the site's `globals.css`, copy the chosen `html[data-palette="<key>"]` values into the defaults:
   - **Cinematic:** the `:root { --lineup-bg; --film-bg }` block.
   - **The other two:** the `@theme` tokens at the top. Also move any dark-mode helper rules for that key so they apply without the attribute.
2. Remove `<ColourChooser />` and its import from `src/app/page.tsx`. Optionally delete `ColourChooser.tsx` and the palette rules.
3. Build, check the pages, then deploy: `scripts/deploy.sh preview <site>` first, then `prod`.
