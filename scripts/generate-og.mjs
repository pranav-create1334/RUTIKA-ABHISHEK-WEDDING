import { mkdirSync, readFileSync, writeFileSync, copyFileSync, statSync } from 'node:fs';
import sharp from 'sharp';

process.env.PLAYWRIGHT_BROWSERS_PATH ??= 'D:\\temp\\opencode\\ms-playwright';
const { chromium } = await import('playwright');

mkdirSync('public/images', { recursive: true });
mkdirSync('brand-assests/generated', { recursive: true });

const pattern = readFileSync('public/images/maroon-pattern.webp').toString('base64');
const arch = readFileSync('public/images/hero-arch.webp').toString('base64');

const html = `<!doctype html>
<html><head>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Jost:wght@300;400&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; }
  html, body { margin:0; width:1200px; height:630px; overflow:hidden; }
  body {
    background-color:#6E0F2E;
    background-image:url(data:image/webp;base64,${pattern});
    background-size:300px 300px;
    color:#FBF3E2;
    font-family:'Jost', sans-serif;
  }
  .frame { position:absolute; inset:22px; border:1.5px solid rgba(201,162,75,.9); box-shadow: inset 0 0 0 6px #6E0F2E, inset 0 0 0 7px rgba(201,162,75,.45); }
  .layout { position:absolute; inset:48px 62px; display:grid; grid-template-columns: 1.15fr .85fr; gap:30px; align-items:center; }
  .eyebrow { font-family:'Cormorant Garamond', serif; font-weight:600; font-size:18px; letter-spacing:6px; color:#E2C37A; }
  .names { font-family:'Great Vibes', cursive; font-size:104px; line-height:.88; color:#FBF3E2; margin:16px 0 18px; }
  .rule { width:170px; height:1px; background:#C9A24B; margin:0 0 20px; }
  .date { font-family:'Cormorant Garamond', serif; font-weight:600; font-size:27px; letter-spacing:7px; color:#FBF3E2; }
  .venue { margin-top:18px; font-size:14px; letter-spacing:4px; color:rgba(251,243,226,.75); }
  .arch { width:100%; max-width:340px; display:block; margin:0 auto; filter: drop-shadow(0 24px 34px rgba(26,4,12,.5)); }
  .seal { width:46px; height:46px; border-radius:50%; background:#4A0A20; border:1px solid #C9A24B; display:grid; place-items:center; font-family:'Great Vibes',cursive; font-size:18px; color:#E2C37A; margin-bottom:18px; }
</style></head>
<body>
  <div class="frame"></div>
  <div class="layout">
    <div>
      <div class="seal">A &amp; R</div>
      <div class="eyebrow">TOGETHER · A BEAUTIFUL BEGINNING</div>
      <div class="names">Abhishek<br>&amp; Rutika</div>
      <div class="rule"></div>
      <div class="date">27 · 12 · 2026</div>
      <div class="venue">STAR LAWNS, BHUSAWAL</div>
    </div>
    <div><img class="arch" src="data:image/webp;base64,${arch}" alt=""></div>
  </div>
</body></html>`;

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).webp({ quality: 86, effort: 5 }).toFile('public/images/og-cover.webp');
  copyFileSync('public/images/og-cover.webp', 'brand-assests/generated/og-cover.webp');
  console.log(`og-cover.webp ${(statSync('public/images/og-cover.webp').size / 1024).toFixed(1)}KB`);
} finally {
  await browser.close();
}
