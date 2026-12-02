import { mkdirSync, readFileSync, copyFileSync, statSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const { chromium } = await import('playwright');

function chromiumPath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  if (process.platform !== 'win32') return undefined;
  try {
    const base = `${process.env.LOCALAPPDATA}\\ms-playwright`;
    const dir = readdirSync(base)
      .filter((name) => name.startsWith('chromium-'))
      .sort()
      .pop();
    return dir ? `${base}\\${dir}\\chrome-win64\\chrome.exe` : undefined;
  } catch {
    return undefined;
  }
}

const executablePath = chromiumPath();

mkdirSync('public/images', { recursive: true });
mkdirSync('brand-assests/generated', { recursive: true });

const hero = readFileSync('public/images/sunset-mandap.jpg').toString('base64');

const html = `<!doctype html>
<html><head>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Great+Vibes&family=Jost:wght@300;400;600&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; }
  html, body { margin:0; width:1200px; height:630px; overflow:hidden; }
  body {
    background-color:#4A0A20;
    background-image:
      linear-gradient(90deg, rgba(74,10,32,.97) 0%, rgba(74,10,32,.9) 36%, rgba(74,10,32,.35) 68%, rgba(74,10,32,.18) 100%),
      url(data:image/webp;base64,${hero});
    background-size:cover;
    background-position:center;
    color:#FBF3E2;
    font-family:'Jost', sans-serif;
  }
  .frame { position:absolute; inset:22px; border:1.5px solid rgba(201,162,75,.9); box-shadow: inset 0 0 0 6px rgba(74,10,32,.4), inset 0 0 0 7px rgba(201,162,75,.45); }
  .layout { position:absolute; inset:50px 64px; display:flex; flex-direction:column; justify-content:center; }
  .seal { width:72px; height:72px; border-radius:50%; background:rgba(74,10,32,.72); border:1px solid #C9A24B; display:grid; place-items:center; font-family:'Cormorant Garamond',serif; font-style:italic; font-weight:600; font-size:34px; letter-spacing:-2px; color:#E2C37A; margin-bottom:20px; box-shadow:0 0 0 4px rgba(246,231,200,.08); }
  .eyebrow { font-family:'Cormorant Garamond', serif; font-weight:600; font-size:17px; letter-spacing:6px; color:#E2C37A; }
  .names { font-family:'Great Vibes', cursive; font-size:104px; line-height:.88; color:#FBF3E2; margin:16px 0 18px; }
  .rule { width:170px; height:1px; background:#C9A24B; margin:0 0 20px; }
  .date { font-family:'Cormorant Garamond', serif; font-weight:600; font-size:27px; letter-spacing:7px; color:#FBF3E2; }
  .venue { margin-top:18px; font-size:14px; letter-spacing:4px; color:rgba(251,243,226,.8); }
  .monogram { position:absolute; right:72px; bottom:58px; font-family:'Cormorant Garamond',serif; font-style:italic; font-weight:600; font-size:58px; letter-spacing:-4px; color:rgba(226,195,122,.9); }
</style></head>
<body>
  <div class="frame"></div>
  <div class="layout">
    <div>
      <div class="seal">AR</div>
      <div class="eyebrow">THE WEDDING OF</div>
      <div class="names">Aatharva<br>&amp; Radhika</div>
      <div class="rule"></div>
      <div class="date">03 · 01 · 2027</div>
      <div class="venue">ADHAV PATIL LAWNS, AHILYANAGAR</div>
    </div>
  </div>
  <div class="monogram">AR</div>
</body></html>`;

const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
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
