# Missing / optional assets

**No blocking images are missing.** All six supplied photographs are used, the **AR** monogram is drawn inline as SVG, and every ornament, pattern, texture, envelope emboss and the OG cover is generated from vector or photo sources.

## Optional upgrades

### 1. Higher-resolution versions of the six new photographs

The six images in `brand-assests/New-images/` are roughly **506–508 px square** and are deployed exactly as supplied, with no resizing, sharpening or re-encoding. They will naturally soften when stretched across large desktop backgrounds. For print or high-density 4K screens, larger camera originals are still the best upgrade.

| Site placement | Current file | Suggested source |
| --- | --- | --- |
| Hero | `sunset-mandap.jpg` | 2400 × 1600 or 2000 × 2000 |
| Invitation | `kalash-decor.jpg` | 2000 × 2000 |
| Sacred Union | `ceremonial-feet.jpg` | 2000 × 2500 portrait |
| Celebrations | `reception-stage.jpg` | 2400 × 1600 |
| Venue | `jasmine-lamp.jpg` | 2000 × 2000 |
| Closing | `rose-petals.jpg` | 2000 × 2000 |

Replace the matching source files in `brand-assests/New-images/` and run `npm run assets`; `scripts/optimize-new-images.mjs` copies them into `public/images/` unchanged.

### 2. Clean Ganesh line art (optional)

The invitation includes a minimal inline Ganesh mark above “Shree Ganesh”. The envelope and invitation seals now carry the **AR** monogram instead of the old A & R lettering. If the family wants Ganesh on the wax seal too, supply a clean single-colour line drawing.

- **Placement:** centre of the maroon wax seal on the opener.
- **Target size:** 1024 × 1024 px PNG or SVG, transparent background.
- **Prompt:** “Minimal single-line Ganesh icon, elegant continuous gold line art, symmetrical, centred, no text, no background, no shading, premium wedding stationery style, 1024 × 1024, transparent PNG.”

### 3. Adhav Patil Lawns venue photograph (optional)

The venue screen now uses the supplied jasmine-and-brass-lamp photograph. A real photograph of the venue would make the venue section more personal, but it is not required.

- **Placement:** behind or beside the “Adhav Patil Lawns, Ahilyanagar” parchment panel.
- **Target size:** 1600 × 1000 px, landscape.
- **Prompt:** “Warm evening photograph of an elegant Indian wedding lawn venue, cream and peach drapes, flower-lined aisle, soft golden festoon lighting, pavilion in the background, no people, no text, editorial wedding photography, 1600 × 1000.”

### 4. Audio and RSVP

- **Audio:** the song lives at `public/audio/kudmayi.mp3`. It begins on the envelope tap and can be paused/resumed from the music button. To swap the track, replace the mp3 at the same path and rebuild.
- **RSVP:** add a WhatsApp number to `wedding.rsvp.number` to reveal the RSVP button. The prefilled message is already in the config.

## Generated assets already in the project

These are used by the site and are also stored in `brand-assests/generated/`:

- `maroon-pattern.svg` / `.webp` — seamless maroon and gold diamond-lotus tile
- `corner-flourish.svg` — gold corner ornament
- `lotus-divider.svg` — gold lotus rule
- `envelope-emboss.svg` — subtle embossed sprig pattern
- `og-cover.webp` — 1200 × 630 social preview with the sunset mandap and AR branding
- `hero-arch.webp` — legacy arch composite from the earlier hero
- `temple-skyline.svg` / `.webp` — legacy pavilion silhouettes
- `WeddingMotifs.tsx` — inline SVG torans, marigolds, kalash/coconut, diyas, dhol, dancer, sacred fire, knot, home tree and Ganesh mark (source file, not a generated image)

Regenerate all of them with `npm run assets`. The six new photographs are optimized by `scripts/optimize-new-images.mjs`; the motif library is maintained in `src/components/WeddingMotifs.tsx` and needs no asset regeneration.
