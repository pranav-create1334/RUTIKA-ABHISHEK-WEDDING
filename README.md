# Abhishek & Rutika — wedding invitation

A five-screen, English-only wedding invitation built with React, Vite, Tailwind CSS and Framer Motion. Deep maroon, cream parchment and antique gold; the three real photographs carry the design. No backend.

## Run

```bash
npm install
npm run dev      # development server
npm run build    # typecheck + production build to dist/
npm run preview  # serve the production build
```

## Edit everything in one place

All visible copy, names, dates, links and image paths live in `src/data/wedding.ts`. Components render config values only.

- `pritibhojDate` — the **single value** that moves the Pritibhoj (Dinner). The displayed day and both calendar links follow it.
- `family.groomParents` — currently `Rajendra & Priti Chaudhari`.
- `rsvp.number` — empty by default, so the WhatsApp button is hidden. Add a number to show it; the prefilled message is in `copy.rsvp.message`.
- `audio.src` — `/audio/kudmayi.mp3`. The song starts when the envelope is tapped and is controlled by the music button on the right edge. To use a different track, replace `public/audio/kudmayi.mp3` (same name = no code change) and run `npm run build`.
- `venue.mapsUrl` — Google Maps link used by **View Location**.
- `images.*` — the deployed photo and ornament paths.

### Content

| Event | Date | Time |
| --- | --- | --- |
| Haldi | Saturday, 26 December 2026 | 4:00 PM |
| Wedding | Sunday, 27 December 2026 | 6:45 PM |
| Pritibhoj (Dinner) | 27 December 2026 | 6:00 PM – 11:00 PM |

The invitation is from the bride's parents, **Ashok Patil & Vijaya Patil**. Groom: **Abhishek Chaudhari**. Bride: **Rutika Patil**.

Calendar links are generated in `src/lib/calendar.ts`. Google Calendar and `.ics` links use the correct UTC conversion from `Asia/Kolkata` and a one-day reminder.

## Art direction

- **Palette:** maroon `#6E0F2E`, dark maroon `#4A0A20`, cream `#F6E7C8`, ivory `#FBF3E2`, gold `#C9A24B`, charcoal `#3A2326`, rose `#E7B7B0` (tiny accents only).
- **Type:** Alex Brush for the couple’s names (a clear capital **A** in “Abhishek”), Great Vibes for decorative script, Cormorant Garamond for headings and wide-tracked labels, Jost for body copy. Gold is used for rules and ornaments, not body text.
- **Photos:** the feet close-up is framed inside a pointed gold arch and never stretched full-screen; the aisle drapes are the full-bleed Celebrations backdrop under a maroon overlay; the garland hands close the invitation with a cream gradient fade.
- **Desktop:** the site is a full-width composition, not a centred 430px phone column. The hero is a two-column spread, the celebration cards form a three-column row, and the venue/closing screen uses the full viewport.
- **Motifs:** `src/components/WeddingMotifs.tsx` draws mango-leaf torans, marigold strings, kalash/coconut, diyas, dhol, dancers, sacred fire, wedding knot, home trees and a minimal Ganesh mark. Everything is inline SVG using `currentColor`, so the line art works on maroon and parchment with no extra image weight.
- **Motion:** envelope timeline, arch reveal, masked name rise, scroll-linked parchment unroll, slow photo parallax/Ken Burns, and scroll-linked ornament drift across the torans, garlands, trees, diyas, dhol, dancers, fire and knot. Ambient CSS keeps flames, garlands and bells alive; `prefers-reduced-motion` replaces motion with static content.

## Assets

The three client photos and three style references live in `brand-assests/`. The originals were renamed only; they are otherwise untouched.

Derived photos and generated ornaments are written to `public/images/`:

| File | Use |
| --- | --- |
| `hero-arch.webp` | Arch-framed hero photo with gold double border and grain (38 KB) |
| `hero-feet.webp` | Converted source photo (25 KB) |
| `aisle-drapes.webp` | Celebrations background (162 KB) |
| `hands-garland.webp` | Closing photo (102 KB) |
| `maroon-pattern.webp` | Seamless maroon/gold diamond-lotus tile |
| `temple-skyline.webp` | Pavilion silhouette used on the hero and venue; the opener draws the same shape inline |
| `corner-flourish.svg`, `lotus-divider.svg` | Gold line ornaments |
| `envelope-emboss.svg` | Subtle embossed sprig pattern for the envelope |
| `og-cover.webp` | 1200×630 WhatsApp/social preview |

Regenerate everything from the source photos and SVG definitions:

```bash
npm run assets
```

This writes the generated SVG/WebP sources to `brand-assests/generated/` and the deployed copies to `public/images/`. It never edits the original photos. The three `ref-*` files are style references only and are not displayed on the site. See `MISSING_ASSETS.md` for optional high-resolution, Ganesh-seal and venue assets.

## Verification

```bash
npm run verify   # 59 Playwright checks: 360x740, 390x844, 430x932, 1440x900, reduced motion
node scripts/lighthouse.mjs
```

On this machine the browser caches live on `D:` because `C:` is full:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH='D:\temp\opencode\ms-playwright'
$env:CHROME_PATH='D:\temp\opencode\ms-playwright\chromium-1255\chrome-win64\chrome.exe'
```

Latest results:

- **59/59 Playwright checks passed** — no horizontal overflow, no console errors, all tap targets at least 44px, all images loaded, scroll height 6.37 phone-heights, calendar/ICS links verified.
- **Lighthouse mobile:** performance **100**, accessibility **100**, best practices **100**, SEO **100** (initial envelope load). LCP is **~0.8 s**, TBT **20 ms**, CLS **0.001**.
- Production bundle: main **251.09 KB (77.78 KB gzip)**, site chunk **133.88 KB (44.13 KB gzip)**, CSS **37.17 KB (8.73 KB gzip)**.
- Hero arch image **38 KB**; every content image is under 250 KB.

Screenshots and machine-readable results are in `verification/` (`report.json`, `lighthouse.json`).

## OG preview / sharing

`index.html` contains the OG and Twitter tags. Before deploying, replace the placeholder absolute URL (`https://abhishek-rutika-wedding.vercel.app/images/og-cover.webp`) with your real deployment URL so WhatsApp renders the cover reliably.

## Deploy

Static deploy to Vercel (config included) or Netlify:

- Build command: `npm run build`
- Output directory: `dist`
- No environment variables required.
