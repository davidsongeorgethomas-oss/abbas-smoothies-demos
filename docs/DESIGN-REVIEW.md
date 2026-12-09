# Design review: reducing the "AI look" (2026-12-08)

## The skills and their security review

The user asked to use three community design skills for Claude Code. Before installing, each repo was cloned into a scratch folder and read without running anything.

| Skill | Source (commit) | What's in it | Verdict |
|---|---|---|---|
| `emil-design-eng` | github.com/emilkowalski/skills (`f2a50de`) | One instruction file, no code | Safe. Installed. |
| `design-taste-frontend` (taste-skill 2.5.1) | github.com/Leonxlnx/taste-skill (`952435f`) | About 1,600 files: rules, a component kit, and Node scripts that check pages in a hidden local Chrome. Its skill file registers a Stop hook (`gate.mjs`). | No malicious code: no data sent out, no credential access. The hook only acts after `gate.mjs --start`. `photos.mjs` can download stock photos, which we don't use. Installed. |
| `impeccable` | github.com/pbakaus/impeccable (`f28c803`) | Instructions + `reference/*.md`, plus a launcher that downloads a closed-source engine binary from GitHub releases (checksum-verified) and runs it | Instructions installed. The `scripts/` folder (downloader and binary) was left out, because a binary can't be reviewed. |

They were installed by copying the reviewed files into `~/.claude/skills/`, not via `npx skills add`.

## How they were used

The taste skill's full process rebuilds a page from its own templates. Its rules also forbid dark pages and scroll-driven motion for a cafe, which would have deleted the approved cinematic site. So the skills were used as **reviewers**:

- **taste-skill `copy-lint.mjs`** on all three sites' copy: no stock phrases or AI wording. It warned about exclamation marks ("Abbas is genius!"), but those are Abbas' own catchphrases, so they stay.
- **impeccable craft floor:**
  - labels above headings ("eyebrows", its only outright ban),
  - section numbers,
  - glyphs used as icons,
  - hard offset shadows outside a fully committed neobrutalist style,
  - monospace as a "tech" costume,
  - unthemed browser surfaces.
- **Emil:**
  - press feedback (scale 0.97),
  - hover only on devices that really hover,
  - ease-out curves,
  - no animation on frequent actions,
  - a reduced-motion fallback,
  - components not created during render.

## What changed

**Round 1 (subtle):**
- About 20 labels above headings removed, plus the cinematic nav numbers and ✦ separators.
- Selection colour, scrollbar, caret and form accents themed per site.
- Cinematic buttons press on tap.
- Hover-only effects gated with `@media (hover: hover)`.
- A ColourChooser render bug fixed.

**Round 2 (visible):**
1. **Cinematic:** `.mono` labels (JetBrains Mono, all caps) became Instrument Serif italic. Buttons use Inter Tight in sentence case. The viewfinder corner brackets around the map were removed.
2. **All three:** a new "Zis is za shop." section with four real stills from Abbas' own clips.
3. **Classic:**
   - The hard offset shadows (`box-shadow: 4px 4px 0`) on buttons, stickers, cards, photo frames and Instagram tiles became soft shadows, with thinner borders.
   - Buttons now lift on hover and press on tap.
   - The hero counter and label were removed, and the drink name now leads the description.
   - The faded card numbers were removed (also on B&W).

Every round went to preview URLs first. `docs/compare/index.html` holds the section-by-section live-vs-preview screenshots the user approved before it all went live.

## Still flagged, deliberately kept

- The cinematic site is dark and scroll-driven. The taste skill would refuse both for a cafe, but the user and owner liked it.
- The classic site's thick outlines and pop colours: that's its chosen style.
- The B&W hero's top info line (address and "open late"): it carries facts, not a label.
- The cinematic hero's layer indicator ("Layer 04 / 04"): it tells you which layer you're seeing.
