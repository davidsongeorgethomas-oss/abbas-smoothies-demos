# Media: where every file came from and how it was made

Everything in `sites/*/public/media` is **real Abbas material**: their Instagram reels, their studio cut-outs, and images they posted. Nothing is AI-generated or stock. The cinematic site has the full set. The other two got copies of what they use.

## Sources

| Source | What | Where it is now |
|---|---|---|
| Instagram reels (5), downloaded 2026-12-06 | Abbas Mix build (R4), croffle drizzle (R1), favourite-colour pour (R2), hand-drawn bistachio jar (R3), brand film with iron/pour/bite/store (R5). File names are in `scripts/media/config.sh`. | **No longer on this machine.** The processed outputs are in git. To regenerate, re-download the reels from @abbassmoothies and set `SRC`. |
| Owner's studio cut-outs, received 2026-12-08 | Transparent PNGs: Abbas Mix, Biscoff, Bistachio, Strawberry Vanilla, Tornado, Karak, two crepes, the logo, the pattern background | `source/owner-files/` (in git) |
| Instagram poster images, pasted in chat on 2026-12-06 | Tornado, Biscuit Crème Carrot Cake, Dragon Vanilla, Crepe Mix posters | Only the crops are kept (`img/tornado.webp`, `carrot-cake.webp`, `dragon-vanilla.webp`, `crepe-mix.webp`). |

## Outputs (`public/media/…`)

| Folder / file | Made by | Used in |
|---|---|---|
| `seq/mix/{d,m}/001–139.webp` | `make-sequences.sh` (R4 6.2–12 s, captions covered with `delogo`) | Former cinematic hero (now replaced by the jar fill) |
| `seq/croffle/{d,m}/001–086.webp` | `make-sequences.sh` (R1 0–3.6 s) | Cinematic croffles, classic croffles |
| `video/*.mp4` + `*.webp` posters | `make-loops.sh` | colour, bistachio, crew, croffle-table, film-iron/pour/bite, store |
| `img/mix-final, mix-table, lineup, bistachio-*, croffle-*, store-counter` | `make-stills.sh` | Product and place photos across all sites |
| `img/mango-chunks.webp` | `make-stills.sh` (frame 26 of the mix sequence, cropped) | B&W and classic menus/cards |
| `img/real-counter, real-crew, real-bite, real-jar-art` | `extract-real-stills.sh` (from the loops above) | "Zis is za shop." on all three |
| `img/tornado, carrot-cake, dragon-vanilla, crepe-mix` | cropped by hand from the posters | Lineup / favourites |
| `img/logo-badge.png`, `img/logo-white.png` | `cut-logo.py` (cut from the crepe poster before the real logo arrived) | Logo fallbacks |
| `cut/jar-*.webp`, `karak.webp`, `crepe-*.webp`, `logo.png`, `pattern.webp` | `prep-cutouts.py` from `source/owner-files/` | Studio cut-outs across all sites, B&W hero ring, classic hero planes |
| `cut/fill-empty.webp`, `fill-full.webp`, `fill-lid.webp` | `make-fill-layers.py` from `cut/jar-abbas-mix.webp` | Cinematic hero jar fill |

**Checked on 2026-12-08:** `prep-cutouts.py`, `make-fill-layers.py` and `extract-real-stills.sh` were re-run and produce files identical to the ones in the sites (zero pixel difference). The reel-based scripts can't be re-run until the reels are downloaded again; their commands are copied exactly from the session that made the files.

## Processing settings

- **Grade** (all clips and stills): `eq=contrast=1.07:saturation=1.12:gamma=0.97, colorbalance rs=+0.03 bs=-0.035`. The brand film uses a softer version.
- **Frames:** 24 fps, WebP. Desktop is 720 px at quality 72; mobile is 432 px at quality 66.
- **Loops:** H.264 CRF 27, `yuv420p`, `+faststart`, no audio. Posters are 540 px WebP.
- **Stills:** WebP quality 80–86. Cut-outs are trimmed to their visible pixels.

## Known media issues

- The Abbas Mix reel has burned-in captions. `delogo` hides them but leaves a faint smear band. Ask the owner for the raw footage.
- The "Zis is za shop." photos come from 720p video, so they're slightly soft at large sizes. Real photos of the shop and crew would be better.
- The logo would be best as an SVG from the owner.

## Helpers

- `scripts/media/contact-sheet.sh <video>` makes a one-image grid of a video, for picking timestamps.
