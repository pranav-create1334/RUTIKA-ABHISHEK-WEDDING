import { mkdirSync, writeFileSync, copyFileSync, statSync } from 'node:fs';
import sharp from 'sharp';

const BRAND = 'brand-assests';
const GEN = `${BRAND}/generated`;
const PUB = 'public/images';
mkdirSync(GEN, { recursive: true });
mkdirSync(PUB, { recursive: true });

const C = {
  maroon: '#6E0F2E',
  maroonDark: '#4A0A20',
  cream: '#F6E7C8',
  ivory: '#FBF3E2',
  gold: '#C9A24B',
  goldLight: '#E2C37A',
  charcoal: '#3A2326',
  rose: '#E7B7B0',
};

/* ------------------------------------------------------------ PATTERN */
const pattern = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<defs>
  <pattern id="p" width="100" height="100" patternUnits="userSpaceOnUse">
    <path d="M50 4 96 50 50 96 4 50Z" fill="none" stroke="${C.gold}" stroke-width="1" opacity=".16"/>
    <path d="M50 20 80 50 50 80 20 50Z" fill="none" stroke="${C.gold}" stroke-width=".6" opacity=".1"/>
    <circle cx="50" cy="50" r="4.2" fill="none" stroke="${C.gold}" stroke-width="1" opacity=".2"/>
    <circle cx="50" cy="50" r="1.5" fill="${C.gold}" opacity=".18"/>
    <path d="M50 42c-4 2-6 5-6 8 2.5 0 4.5-1.2 6-3 1.5 1.8 3.5 3 6 3 0-3-2-6-6-8Z" fill="${C.gold}" opacity=".14"/>
    <circle cx="0" cy="0" r="1.4" fill="${C.gold}" opacity=".22"/>
    <circle cx="100" cy="0" r="1.4" fill="${C.gold}" opacity=".22"/>
    <circle cx="0" cy="100" r="1.4" fill="${C.gold}" opacity=".22"/>
    <circle cx="100" cy="100" r="1.4" fill="${C.gold}" opacity=".22"/>
  </pattern>
</defs>
<rect width="600" height="600" fill="${C.maroon}"/>
<rect width="600" height="600" fill="url(#p)"/>
</svg>`;

/* ---------------------------------------------------- TEMPLE SKYLINE */
const pavilion = (x, scale, opacity) => `<g transform="translate(${x} 300) scale(${scale})" opacity="${opacity}">
  <path d="M-150 0 H150 V-8 H-150Z" fill="${C.maroonDark}"/>
  <path d="M-132 -8 H132 V-44 H-132Z" fill="${C.maroonDark}"/>
  <path d="M-132 -44 H132 L112 -58 H-112Z" fill="${C.maroonDark}"/>
  <path d="M-112 -58 H112 L86 -76 H-86Z" fill="${C.maroonDark}"/>
  <path d="M-86 -76 H86 L58 -96 H-58Z" fill="${C.maroonDark}"/>
  <path d="M-58 -96 H58 L30 -118 H-30Z" fill="${C.maroonDark}"/>
  <path d="M-30 -118 H30 L0 -146Z" fill="${C.maroonDark}"/>
  <path d="M0 -146 V-170" stroke="${C.gold}" stroke-width="2" opacity=".55"/>
  <circle cx="0" cy="-174" r="4" fill="${C.gold}" opacity=".65"/>
  <path d="M-98 -8 V-44 M-66 -8 V-44 M66 -8 V-44 M98 -8 V-44" stroke="${C.gold}" stroke-width="1.4" opacity=".3"/>
  <path d="M-22 -8 V-64 Q0 -82 22 -64 V-8" fill="none" stroke="${C.gold}" stroke-width="1.6" opacity=".38"/>
  <path d="M-150 0 H150" stroke="${C.gold}" stroke-width="1.2" opacity=".4"/>
</g>`;

const skyline = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300">
<g fill="none">
  ${pavilion(140, 0.62, 0.5)}
  ${pavilion(1050, 0.55, 0.42)}
  ${pavilion(600, 1.05, 0.9)}
</g>
<path d="M0 292 H1200" stroke="${C.gold}" stroke-width="1" opacity=".25"/>
<path d="M0 300 H1200" stroke="${C.maroonDark}" stroke-width="10" opacity=".7"/>
</svg>`;

/* ------------------------------------------------------- CORNER ART */
const corner = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
<g fill="none" stroke="${C.gold}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M10 10 H78 M10 10 V78"/>
  <path d="M18 18 H66 M18 18 V66"/>
  <path d="M24 52 C40 48 50 38 54 22 C60 42 56 60 42 70 C58 68 74 56 80 40 C82 58 72 76 54 84 C72 86 90 80 104 68"/>
  <path d="M54 22 C62 30 64 40 58 48 C52 40 50 32 54 22Z" fill="${C.gold}" fill-opacity=".18"/>
  <path d="M42 70 C48 62 54 56 62 52 C60 62 54 70 42 70Z" fill="${C.gold}" fill-opacity=".16"/>
  <path d="M80 40 C88 46 90 54 86 62 C80 56 78 48 80 40Z" fill="${C.gold}" fill-opacity=".14"/>
  <circle cx="26" cy="26" r="3" fill="${C.gold}" fill-opacity=".5" stroke="none"/>
</g>
</svg>`;

const lotusDivider = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="64" viewBox="0 0 420 64">
<g fill="none" stroke="${C.gold}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 34 H150 M270 34 H412"/>
  <path d="M150 34 C160 34 168 30 176 24 M270 34 C260 34 252 30 244 24"/>
  <path d="M210 50 C186 44 174 34 172 20 C190 22 204 30 210 42 C216 30 230 22 248 20 C246 34 234 44 210 50Z" fill="${C.gold}" fill-opacity=".14"/>
  <path d="M210 42 C202 34 198 24 200 12 C208 18 212 28 210 38 C208 28 212 18 220 12 C222 24 218 34 210 42Z" fill="${C.gold}" fill-opacity=".22"/>
  <circle cx="210" cy="20" r="2.4" fill="${C.gold}" stroke="none"/>
  <path d="M180 44 C172 40 168 34 168 26 M240 44 C248 40 252 34 252 26"/>
</g>
</svg>`;

const lotusWatermark = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480">
<g fill="none" stroke="${C.gold}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="240" cy="238" r="188" opacity=".32"/>
  <circle cx="240" cy="238" r="174" stroke-dasharray="1.5 9" opacity=".42"/>
  <path d="M240 72 C216 108 206 146 210 184 C214 216 228 238 240 250 C252 238 266 216 270 184 C274 146 264 108 240 72Z" opacity=".8"/>
  <path d="M240 104 C226 132 220 160 224 188 C228 210 236 226 240 234 C244 226 252 210 256 188 C260 160 254 132 240 104Z" opacity=".42"/>
  <path d="M234 258 C196 244 168 216 154 178 C188 184 216 204 234 232" opacity=".72"/>
  <path d="M246 258 C284 244 312 216 326 178 C292 184 264 204 246 232" opacity=".72"/>
  <path d="M228 270 C178 262 136 236 108 198 C154 200 194 220 224 250" opacity=".54"/>
  <path d="M252 270 C302 262 344 236 372 198 C326 200 286 220 256 250" opacity=".54"/>
  <path d="M240 282 C222 306 198 320 168 326 C186 300 208 286 236 280" opacity=".5"/>
  <path d="M240 282 C258 306 282 320 312 326 C294 300 272 286 244 280" opacity=".5"/>
  <path d="M240 292 C228 318 208 336 184 348 C198 320 216 302 238 290" opacity=".34"/>
  <path d="M240 292 C252 318 272 336 296 348 C282 320 264 302 242 290" opacity=".34"/>
  <path d="M168 326 C204 348 276 348 312 326" opacity=".42"/>
  <path d="M240 352 V396" opacity=".32"/>
  <path d="M214 390 C226 402 254 402 266 390" opacity=".42"/>
  <circle cx="240" cy="238" r="4.5" fill="${C.gold}" fill-opacity=".3" stroke="none"/>
  <circle cx="240" cy="238" r="12" opacity=".48"/>
  <g fill="${C.gold}" stroke="none" opacity=".55">
    <circle cx="240" cy="34" r="2.2"/>
    <circle cx="240" cy="442" r="2.2"/>
    <circle cx="36" cy="238" r="2.2"/>
    <circle cx="444" cy="238" r="2.2"/>
  </g>
</g>
</svg>`;

const envelopeEmboss = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
<g fill="none" stroke="#B8893B" stroke-width=".65" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(12 58) rotate(-18)">
    <path d="M0 28 C14 16 28 8 44 0"/>
    <path d="M9 21 C1 18 -1 10 3 3 C10 7 13 15 9 21Z" fill="#B8893B" fill-opacity=".12"/>
    <path d="M22 12 C26 5 33 2 40 4 C38 11 31 16 22 12Z" fill="#B8893B" fill-opacity=".12"/>
    <path d="M34 5 C34 0 37 -4 42 -5 C44 0 41 4 34 5Z" fill="#B8893B" fill-opacity=".1"/>
    <circle cx="44" cy="0" r="2" fill="#B8893B" fill-opacity=".22"/>
  </g>
  <g transform="translate(82 14) rotate(160)">
    <path d="M0 28 C14 16 28 8 44 0"/>
    <path d="M9 21 C1 18 -1 10 3 3 C10 7 13 15 9 21Z" fill="#B8893B" fill-opacity=".12"/>
    <path d="M22 12 C26 5 33 2 40 4 C38 11 31 16 22 12Z" fill="#B8893B" fill-opacity=".12"/>
    <circle cx="44" cy="0" r="2" fill="#B8893B" fill-opacity=".22"/>
  </g>
  <path d="M8 8 C16 12 20 18 22 28" opacity=".55"/>
  <path d="M112 112 C104 108 100 102 98 92" opacity=".55"/>
</g>
</svg>`;

/* ------------------------------------------------------- HERO ARCH */
const W = 680;
const H = 850;
const arch =
  'M 34 818 L 34 380 Q 34 176 340 30 Q 646 176 646 380 L 646 818 Z';
const archInner =
  'M 46 806 L 46 382 Q 46 190 340 44 Q 634 190 634 382 L 634 806 Z';

const archOverlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <clipPath id="arch"><path d="${arch}"/></clipPath>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
  <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${C.maroonDark}" stop-opacity=".18"/>
    <stop offset=".45" stop-color="${C.maroonDark}" stop-opacity="0"/>
    <stop offset="1" stop-color="${C.maroonDark}" stop-opacity=".32"/>
  </linearGradient>
</defs>
<path d="${arch}" fill="none" stroke="${C.gold}" stroke-width="3"/>
<path d="${archInner}" fill="none" stroke="${C.gold}" stroke-width="1.1" opacity=".85"/>
<g clip-path="url(#arch)">
  <rect width="${W}" height="${H}" fill="url(#shade)"/>
  <rect width="${W}" height="${H}" filter="url(#grain)" opacity=".07"/>
</g>
</svg>`;

async function buildArch() {
  const meta = await sharp(`${BRAND}/hero-feet.png`).metadata();
  const targetAspect = W / H;
  let cropW = meta.width;
  let cropH = meta.height;
  let left = 0;
  let top = 0;
  if (meta.width / meta.height > targetAspect) {
    cropW = Math.round(meta.height * targetAspect);
    left = Math.round((meta.width - cropW) * 0.55);
  } else {
    cropH = Math.round(meta.width / targetAspect);
    top = Math.round((meta.height - cropH) * 0.65);
  }
  const photo = await sharp(`${BRAND}/hero-feet.png`)
    .extract({ left, top, width: cropW, height: cropH })
    .resize(W, H, { kernel: 'lanczos3' })
    .modulate({ brightness: 1.02, saturation: 1.02 })
    .toBuffer();

  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><path d="${arch}" fill="#fff"/></svg>`,
  );
  const masked = await sharp(photo)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const shadow = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><path d="${arch}" transform="translate(0 14)" fill="${C.maroonDark}" opacity=".45"/></svg>`,
  );

  const final = await sharp({
    create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([
      { input: shadow },
      { input: masked, top: 0, left: 0 },
      { input: Buffer.from(archOverlay) },
    ])
    .webp({ quality: 84, effort: 5 })
    .toBuffer();

  writeFileSync(`${GEN}/hero-arch.webp`, final);
  writeFileSync(`${PUB}/hero-arch.webp`, final);
  console.log(`hero-arch.webp ${(statSync(`${PUB}/hero-arch.webp`).size / 1024).toFixed(1)}KB`);
}

async function renderSvg(name, svg, width, height, quality = 82) {
  writeFileSync(`${GEN}/${name}.svg`, svg);
  await sharp(Buffer.from(svg)).resize(width, height).webp({ quality, effort: 5 }).toFile(`${PUB}/${name}.webp`);
  copyFileSync(`${PUB}/${name}.webp`, `${GEN}/${name}.webp`);
  console.log(`${name}.webp ${(statSync(`${PUB}/${name}.webp`).size / 1024).toFixed(1)}KB`);
}

async function buildPhotos() {
  await sharp(`${BRAND}/hero-feet.png`).webp({ quality: 82, effort: 5 }).toFile(`${PUB}/hero-feet.webp`);

  await sharp(`${BRAND}/aisle-drapes.png`)
    .resize({ width: 1200, height: 1755, fit: 'cover', kernel: 'lanczos3' })
    .webp({ quality: 78, effort: 5 })
    .toFile(`${PUB}/aisle-drapes.webp`);

  await sharp(`${BRAND}/hands-garland.png`)
    .resize({ width: 900, height: 1355, fit: 'cover', kernel: 'lanczos3' })
    .webp({ quality: 80, effort: 5 })
    .toFile(`${PUB}/hands-garland.webp`);

  for (const file of ['hero-feet', 'aisle-drapes', 'hands-garland']) {
    console.log(`${file}.webp ${(statSync(`${PUB}/${file}.webp`).size / 1024).toFixed(1)}KB`);
  }
}

writeFileSync(`${GEN}/maroon-pattern.svg`, pattern);
writeFileSync(`${GEN}/temple-skyline.svg`, skyline);
writeFileSync(`${GEN}/corner-flourish.svg`, corner);
writeFileSync(`${GEN}/lotus-divider.svg`, lotusDivider);
writeFileSync(`${GEN}/lotus-watermark.svg`, lotusWatermark);
writeFileSync(`${GEN}/envelope-emboss.svg`, envelopeEmboss);
copyFileSync(`${GEN}/corner-flourish.svg`, `${PUB}/corner-flourish.svg`);
copyFileSync(`${GEN}/lotus-divider.svg`, `${PUB}/lotus-divider.svg`);
copyFileSync(`${GEN}/lotus-watermark.svg`, `${PUB}/lotus-watermark.svg`);
copyFileSync(`${GEN}/envelope-emboss.svg`, `${PUB}/envelope-emboss.svg`);

await buildPhotos();
await buildArch();
await renderSvg('maroon-pattern', pattern, 600, 600, 84);
await renderSvg('temple-skyline', skyline, 1200, 300, 84);
console.log('brand assets generated');
