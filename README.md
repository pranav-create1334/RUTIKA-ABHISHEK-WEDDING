# Abhishek & Rutika — wedding invitation

A seven-section, English-only wedding invitation built with React, Vite, Tailwind CSS and Framer Motion. Deep maroon, cream parchment and antique gold; six supplied photographs carry the design, led by a custom **AR** botanical monogram and a screen-wide Indian-flower interaction layer. No backend.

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
- `audio.src` — `/audio/kudmayi.mp3`. The song starts when the envelope is tapped and is controlled by the music button (bottom-right on phones, right edge on desktop). To use a different track, replace `public/audio/kudmayi.mp3` (same name = no code change) and run `npm run build`.
- `venue.mapsUrl` — Google Maps link used by **View Location**.
- `images.*` — the deployed photo and ornament paths.

### Content

| Event | Date | Time |
| --- | --- | --- |
| Haldi | Saturday, 26 December 2026 | 4:00 PM |
| Wedding | Sunday, 27 December 2026 | 6:45 PM |
| Pritibhoj (Dinner) | 27 December 2026 | 6:00 PM – 11:00 PM |

The invitation is extended by the **Patil & Chaudhari** families. Groom: **Abhishek Chaudhari**. Bride: **Rutika Patil**.

Calendar links are generated in `src/lib/calendar.ts`. Google Calendar and `.ics` links use the correct UTC conversion from `Asia/Kolkata` and a one-day reminder.

## Art direction

- **Palette:** maroon `#6E0F2E`, dark maroon `#4A0A20`, cream `#F6E7C8`, ivory `#FBF3E2`, gold `#C9A24B`, charcoal `#3A2326`, rose `#E7B7B0` (tiny accents only).
- **Type:** Alex Brush for the couple’s names (a clear capital **A** in “Abhishek”), Great Vibes for decorative script, Cormorant Garamond for headings and wide-tracked labels, Jost for body copy. Gold is used for rules and ornaments, not body text.
- **Monogram:** a custom inline-SVG **AR** in high-contrast serif italic, threaded with a gold botanical sprig and a small butterfly. It appears in the fixed header, envelope seal, invitation seal, union medallion, closing screen, footer and favicon.
- **Photographs:** all six supplied images have a specific job — the sunset mandap is the full-bleed hero; the kalash and banana-leaf decor sits behind the invitation parchment; the ceremonial feet fill the gold arch in the new Sacred Union section; the reception stage is the Celebrations backdrop; the jasmine-and-brass lamp anchors the venue screen and its mobile image window; rose petals and diyas close the page.
- **Desktop:** the site is a full-width composition, not a centred 430px phone column. The hero uses a cinematic image with left-aligned type, the celebration cards form a three-column row, and the venue/closing screens use the full viewport.
- **Mobile:** the same images stay visible through top bands, arched windows and full-bleed backdrops; the invitation card stacks, the celebration cards stack, and the music control becomes a compact 48px button in the bottom-right.
- **Motifs:** `src/components/WeddingMotifs.tsx` draws mango-leaf torans, marigold strings, kalash/coconut, diyas, dhol, dancers, sacred fire, wedding knot, home trees and a minimal Ganesh mark. Everything is inline SVG using `currentColor`, so the line art works on maroon and parchment with no extra image weight.
- **Motion:** envelope timeline, full-bleed hero reveal, masked name rise, scroll-linked card lift, slow photo parallax/Ken Burns, fairy-light twinkle, scroll-linked ornament drift, and a fixed `FlowerField` that drops marigold, jasmine and rose blooms and releases a small burst wherever the visitor moves, taps or scrolls. `prefers-reduced-motion` replaces all of it with static content and hides the flower layer.

## Assets

The six client photographs live in `brand-assests/New-images/` and are deployed exactly as supplied — no resizing, sharpening or re-encoding. The earlier client photos and style references remain in `brand-assests/`; originals were renamed only and are otherwise untouched.

Derived photos and generated ornaments are written to `public/images/`:

| File | Use |
| --- | --- |
| `sunset-mandap.jpg` | Full-bleed hero backdrop (129 KB) |
| `kalash-decor.jpg` | Invitation background and desktop kalash panel (93 KB) |
| `ceremonial-feet.jpg` | Sacred Union arch photograph (119 KB) |
| `reception-stage.jpg` | Celebrations background (96 KB) |
| `jasmine-lamp.jpg` | Venue backdrop and mobile arched window (83 KB) |
| `rose-petals.jpg` | Closing / see-you-there backdrop (47 KB) |
| `maroon-pattern.webp` | Seamless maroon/gold diamond-lotus tile |
| `corner-flourish.svg`, `lotus-divider.svg` | Gold line ornaments |
| `envelope-emboss.svg` | Subtle embossed sprig pattern for the envelope |
| `og-cover.webp` | 1200×630 WhatsApp/social preview with the new AR branding |
| `hero-arch.webp`, `hero-feet.webp`, `aisle-drapes.webp`, `hands-garland.webp`, `temple-skyline.webp` | Legacy/alternate photos retained from the first design |

Regenerate everything from the source photos and SVG definitions:

```bash
npm run assets
```

This runs `generate-brand-assets.mjs`, copies the six `New-images` photographs into `public/images/` unchanged (`optimize-new-images.mjs`), and rebuilds the OG cover. It writes generated SVG assets to `brand-assests/generated/` and deployed copies to `public/images/`. The supplied originals are never edited, resized or re-encoded. The `ref-*` files are style references only and are not displayed on the site. See `MISSING_ASSETS.md` for optional high-resolution upgrades.

## Verification

```bash
npm run verify   # 73 Playwright checks: 360x740, 390x844, 430x932, 1440x900, reduced motion
node scripts/lighthouse.mjs
```

The Playwright and Lighthouse scripts auto-detect the full Chromium build installed under `%LOCALAPPDATA%\ms-playwright` on Windows. Set `CHROME_PATH` only if you use a custom browser.

Latest results:

- **73/73 Playwright checks passed** — no horizontal overflow, no console errors, all tap targets at least 44px, all images loaded, interactive flower bursts working, scroll height 8.23 phone-heights, calendar/ICS links verified.
- **Lighthouse mobile:** performance **99**, accessibility **100**, best practices **100**, SEO **100** (initial envelope load). LCP is **~0.8 s**, TBT **100 ms**, CLS **0.001**.
- Production bundle: main **252.14 KB (78.74 KB gzip)**, site chunk **154.15 KB (48.96 KB gzip)**, CSS **51.88 KB (11.01 KB gzip)**.
- Every content image is under 250 KB; the largest is `sunset-mandap.jpg` at **129 KB**.

Screenshots and machine-readable results are in `verification/` (`report.json`, `lighthouse.json`).

## OG preview / sharing

`index.html` contains the OG and Twitter tags. Before deploying, replace the placeholder absolute URL (`https://abhishek-rutika-wedding.vercel.app/images/og-cover.webp`) with your real deployment URL so WhatsApp renders the cover reliably. Regenerate the cover with `npm run assets` after changing the hero image or names.

## Deploy

Static deploy to Vercel (config included) or Netlify:

- Build command: `npm run build`
- Output directory: `dist`
- No environment variables required.
