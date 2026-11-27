# Missing / optional assets

**No blocking images are missing.** The three supplied photographs are used, and all ornaments, patterns, textures, the arch frame, the envelope emboss and the OG cover are generated from vector/photo sources.

## Optional upgrades

### 1. Higher-resolution hero feet photo

The supplied `hero-feet.png` is 569 × 351 px. It is displayed inside the arch at roughly 326 × 408 CSS px on phones and 452 × 565 on desktop, so it remains acceptable with grain and a soft crop. A larger source would make the arch noticeably crisper on high-density screens.

- **Placement:** hero screen, inside the pointed gold arch (`public/images/hero-arch.webp`).
- **Target size:** 1600 × 1000 px (landscape), or 1200 × 1500 if you prefer a portrait crop.
- **Prompt:** “Top-down editorial wedding photograph of an Indian groom’s feet in a white churidar beside the bride’s feet in a deep red brocade saree, soft warm indoor light, scattered rose petals and a single green leaf, shallow depth of field, cream marble floor, no faces, no text, natural film grain, 1600 × 1000.”

### 2. Clean Ganesh line art for the wax seal

The invitation now includes a minimal inline Ganesh mark above “Shree Ganesh”. The opener keeps the **A & R** monogram with a lotus because the reference seal contained Devanagari and no clean Ganesh seal artwork was supplied. If the family wants Ganesh on the wax seal too, supply a clean single-colour line drawing.

- **Placement:** centre of the maroon wax seal on the opener.
- **Target size:** 1024 × 1024 px PNG or SVG, transparent background.
- **Prompt:** “Minimal single-line Ganesh icon, elegant continuous gold line art, symmetrical, centred, no text, no background, no shading, premium wedding stationery style, 1024 × 1024, transparent PNG.”

### 3. Star Lawns venue photograph

The venue screen currently uses a parchment panel, the generated pavilion silhouette and the hands photograph. A real venue photo is optional but would make the venue section more personal.

- **Placement:** behind or beside the “Star Lawns, Bhusawal” parchment panel.
- **Target size:** 1600 × 1000 px, landscape.
- **Prompt:** “Warm evening photograph of an elegant Indian wedding lawn venue, cream and peach drapes, flower-lined aisle, soft golden festoon lighting, pavilion in the background, no people, no text, editorial wedding photography, 1600 × 1000.”

### 4. Optional audio and RSVP

These are not images and are intentionally disabled:

- **Audio:** no track is bundled. Add a licensed instrumental mp3 path to `wedding.audio.src` in `src/data/wedding.ts` to reveal the off-by-default sound toggle.
- **RSVP:** add a WhatsApp number to `wedding.rsvp.number` to reveal the RSVP button. The prefilled message is already in the config.

## Generated assets already in the project

These are used by the site and are also stored in `brand-assests/generated/`:

- `hero-arch.webp` — pointed gold arch composite from the real feet photo
- `maroon-pattern.svg` / `.webp` — seamless maroon and gold diamond-lotus tile
- `temple-skyline.svg` / `.webp` — pavilion silhouettes for the hero and venue; the opener uses the same shape inline
- `corner-flourish.svg` — gold corner ornament
- `lotus-divider.svg` — gold lotus rule
- `envelope-emboss.svg` — subtle embossed sprig pattern
- `og-cover.webp` — 1200 × 630 social preview
- `WeddingMotifs.tsx` — inline SVG torans, marigolds, kalash/coconut, diyas, dhol, dancer, sacred fire, knot, home tree and Ganesh mark (source file, not a generated image)

Regenerate all of them with `npm run assets`. The motif library is maintained in `src/components/WeddingMotifs.tsx` and needs no asset regeneration.
