import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, statSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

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

const PORT = 4387;
const URL = `http://127.0.0.1:${PORT}/`;
const shots = resolve('verification');
mkdirSync(shots, { recursive: true });

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};

const server = spawn(
  process.execPath,
  ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort', '--bypass-lock'],
  { cwd: process.cwd(), stdio: 'ignore', windowsHide: true },
);

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(URL)).ok) return;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error('Preview server did not start');
}

async function openSite(page) {
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.getByTestId('seal').waitFor();
}

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });

  /* ------------------------------------------------ primary mobile pass */
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    acceptDownloads: true,
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await openSite(page);
  await page.screenshot({ path: resolve(shots, '00-envelope-390.png') });
  check('Envelope renders on load', await page.getByTestId('seal').isVisible());
  check('Tap-to-reveal copy is present', (await page.getByText('tap to reveal').count()) === 1);
  check('Skip target is at least 44px', (await page.getByTestId('skip').boundingBox()).height >= 44);
  check('HTML language is English', (await page.locator('html').getAttribute('lang')) === 'en');
  check('Instrumental audio is bundled', (await page.locator('audio').count()) === 1);
  check('Maroon opener background image exists', (await page.locator('.maroon-pattern').first().count()) === 1);
  check('Petal count on opener is 10', (await page.locator('.petal').count()) === 10);

  const start = Date.now();
  await page.getByTestId('seal').click({ force: true });
  await page.getByTestId('hero').waitFor({ state: 'visible', timeout: 9000 });
  const openMs = Date.now() - start;
  check('Envelope sequence completes in 3–4.8s', openMs > 2800 && openMs < 4800, `${openMs}ms`);
  const audioState = await page.evaluate(() => {
    const el = document.querySelector('audio');
    return el ? { paused: el.paused, hasSource: Boolean(el.currentSrc) } : null;
  });
  check('Music starts after the envelope is tapped', Boolean(audioState && !audioState.paused && audioState.hasSource), JSON.stringify(audioState));
  check('Music toggle sits on the right edge', await page.getByTestId('audio-toggle').evaluate((el) => el.getBoundingClientRect().left > window.innerWidth / 2));
  const musicToggle = page.getByTestId('audio-toggle');
  await musicToggle.click();
  await page.waitForTimeout(750);
  check('Music toggle pauses the song', await page.evaluate(() => document.querySelector('audio')?.paused === true));
  await musicToggle.click();
  await page.waitForTimeout(300);
  check('Music toggle resumes the song', await page.evaluate(() => document.querySelector('audio')?.paused === false));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: resolve(shots, '01-hero-390.png') });

  const heroText = await page.getByTestId('hero').innerText();
  check('Hero names visible', heroText.includes('Aatharva') && heroText.includes('Radhika'));
  check('Hero date/place visible', heroText.toUpperCase().includes('03 · 01 · 2027 · AHILYANAGAR'));
  check('Hero eyebrow visible', heroText.includes('TOGETHER · A BEAUTIFUL BEGINNING'));
  check('Great Vibes loaded', await page.evaluate(() => document.fonts.check('16px "Great Vibes"')));
  check('Alex Brush loaded', await page.evaluate(() => document.fonts.check('16px "Alex Brush"')));
  check(
    'Script font applied to names',
    (await page.getByTestId('hero').locator('h1').evaluate((el) => getComputedStyle(el).fontFamily)).includes('Alex Brush') &&
      (await page.getByTestId('hero').locator('h1').evaluate((el) => getComputedStyle(el).fontFamily)).includes('Great Vibes'),
  );
  check(
    'Hero arch image loaded',
    await page.getByTestId('hero-arch').evaluate((img) => img.complete && img.naturalWidth > 0),
  );
  const archBox = await page.getByTestId('hero-arch').boundingBox();
  check('Hero photo is full-bleed', archBox.width >= 380 && archBox.height >= 800, `${Math.round(archBox.width)}x${Math.round(archBox.height)}`);
  check(
    'Hero uses the new sunset mandap photo',
    (await page.getByTestId('hero-arch').getAttribute('src'))?.includes('sunset-mandap.jpg'),
  );
  check('AR monogram is in the fixed header', (await page.getByTestId('site-header').locator('svg').count()) >= 1);
  check('Interactive flower layer is present', (await page.getByTestId('flower-field').count()) === 1);

  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  check('Scroll is 6–11 phone heights', pageHeight / 844 >= 6 && pageHeight / 844 <= 11, `${(pageHeight / 844).toFixed(2)} screens`);

  const invitation = page.getByTestId('invitation');
  await invitation.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: resolve(shots, '02-invitation-390.png') });
  const inviteText = await invitation.innerText();
  check('Invitation: bride parents', inviteText.includes('daughter of Krushna & Kajal Mishra'));
  check('Invitation: groom parents added', inviteText.includes('son of Sangharsh & Priti Thadi'));
  check('Invitation: hosts', inviteText.includes('Mishra & Thadi'));
  check('Invitation: date plates', inviteText.includes('DATE') && inviteText.includes('03') && inviteText.includes('JAN') && inviteText.includes('2027'));
  check('Invitation: decorative line', inviteText.includes('Shree Ganesh'));
  check('Invitation: parchment is visible', await invitation.locator('.parchment').first().isVisible());

  const union = page.getByTestId('union');
  await union.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(900);
  await page.screenshot({ path: resolve(shots, '02b-union-390.png') });
  const unionText = await union.innerText();
  check('Union section copy', unionText.includes('With every step, a promise') && unionText.includes('THE SACRED UNION'));
  check('Union photo loaded', await union.locator('img').first().evaluate((img) => img.complete && img.naturalWidth > 0));

  const celebrations = page.getByTestId('celebrations');
  await celebrations.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(900);
  await page.screenshot({ path: resolve(shots, '03-celebrations-390.png') });
  const eventsText = (await celebrations.innerText()).toLowerCase();
  check('Haldi date/time', eventsText.includes('saturday, 2 january 2027') && eventsText.includes('4:00 pm'));
  check('Wedding date/time', eventsText.includes('sunday, 3 january 2027') && eventsText.includes('6:45 pm'));
  check('Pritibhoj time', eventsText.includes('6:00 pm to 11:00 pm'));
  check('Three event cards', (await page.locator('[data-testid^="event-"]').count()) === 3);
  check(
    'Aisle background loaded',
    await celebrations.locator('img').first().evaluate((img) => img.complete && img.naturalWidth > 0),
  );
  check('No countdown or gallery', !/countdown|days left|gallery/i.test(await page.locator('body').innerText()));

  await page.getByTestId('add-haldi').click();
  await page.getByTestId('calendar-sheet').waitFor();
  await page.screenshot({ path: resolve(shots, '04-calendar-390.png') });
  const href = await page.getByTestId('calendar-google').getAttribute('href');
  check('Google link uses UTC + Asia/Kolkata', href.includes('20270102T103000Z') && href.includes('ctz=Asia%2FKolkata'), href.slice(0, 120));
  check(
    'Google link has venue',
    new URLSearchParams(href.split('?')[1]).get('location') === 'Adhav Patil Lawns, Ahilyanagar',
  );

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByTestId('calendar-ics').click(),
  ]);
  const ics = readFileSync(await download.path(), 'utf8');
  check('ICS start time is 4 PM IST', ics.includes('DTSTART:20270102T103000Z'));
  check('ICS has one-day reminder', ics.includes('TRIGGER:-P1D'));
  check('ICS location', ics.includes('LOCATION:Adhav Patil Lawns\\, Ahilyanagar'));
  check('ICS ends with VCALENDAR', ics.trimEnd().endsWith('END:VCALENDAR'));
  await page.getByTestId('calendar-close').click();
  await page.getByTestId('calendar-sheet').waitFor({ state: 'hidden' });

  const venue = page.getByTestId('venue');
  await venue.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(900);
  await page.screenshot({ path: resolve(shots, '05-venue-390.png') });
  const venueText = await venue.innerText();
  check('Venue name', venueText.includes('Adhav Patil Lawns, Ahilyanagar'));
  check('Closing line', venueText.includes("We can't wait to celebrate with you."));
  check(
    'Footer families',
    venueText.toLowerCase().includes('with love, the mishra & thadi families'),
  );
  check('Maps link', (await page.getByTestId('view-location').getAttribute('href')).includes('google.com/maps'));
  check('Venue photo loaded', await venue.getByTestId('venue-photo').evaluate((img) => img.complete && img.naturalWidth > 0));
  check('RSVP hidden without a number', (await page.getByTestId('rsvp').count()) === 0);

  const closing = page.getByTestId('closing');
  await closing.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(900);
  await page.screenshot({ path: resolve(shots, '06-closing-390.png') });
  check('Closing photo loaded', await closing.getByTestId('closing-photo').evaluate((img) => img.complete && img.naturalWidth > 0));
  check('Closing names visible', (await closing.innerText()).includes('Aatharva & Radhika'));
  check('Hero petals count is 6 after opening', (await page.locator('.petal').count()) === 6);

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  check('No horizontal overflow at 390px', overflow.scrollWidth <= overflow.innerWidth + 1, JSON.stringify(overflow));

  const bodyText = await page.locator('body').innerText();
  check('No Devanagari script in UI', !/[\u0900-\u097F]/.test(bodyText));
  check('No console errors', consoleErrors.length === 0, consoleErrors.join(' | '));

  const tapTargets = await page.evaluate(() => {
    return Array.from(document.querySelectorAll<HTMLElement>('a[href], button'))
      .filter((el) => el.getClientRects().length > 0)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { label: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 40), w: r.width, h: r.height };
      })
      .filter((t) => t.w < 44 || t.h < 44);
  });
  check('All visible tap targets are at least 44px', tapTargets.length === 0, JSON.stringify(tapTargets).slice(0, 300));

  const imageSizes = [
    'hero-arch.webp',
    'hero-feet.webp',
    'aisle-drapes.webp',
    'hands-garland.webp',
    'maroon-pattern.webp',
    'temple-skyline.webp',
    'sunset-mandap.jpg',
    'kalash-decor.jpg',
    'reception-stage.jpg',
    'ceremonial-feet.jpg',
    'jasmine-lamp.jpg',
    'rose-petals.jpg',
  ].map((name) => {
    const size = statSync(resolve('public/images', name)).size;
    return { name, kb: Math.round(size / 1024), ok: size < 250 * 1024 };
  });
  check('Every content image is under 250KB', imageSizes.every((i) => i.ok), JSON.stringify(imageSizes));

  const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  check('OG title has names and date', ogTitle.includes('Aatharva & Radhika') && ogTitle.includes('3 January 2027'));
  check('OG cover configured', ogImage.endsWith('/images/og-cover.webp'));

  await context.close();

  /* ------------------------------------------------------ 360 + 430 */
  for (const [width, height] of [[360, 740], [430, 932]]) {
    const c = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p = await c.newPage();
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await openSite(p);
    await p.screenshot({ path: resolve(shots, `00-envelope-${width}.png`) });
    await p.getByTestId('seal').click({ force: true });
    await p.getByTestId('hero').waitFor({ timeout: 9000 });
    await p.waitForTimeout(1100);
    await p.screenshot({ path: resolve(shots, `01-hero-${width}.png`) });
    await p.getByTestId('invitation').evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(900);
    await p.screenshot({ path: resolve(shots, `02-invitation-${width}.png`) });
    await p.getByTestId('celebrations').evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(700);
    await p.screenshot({ path: resolve(shots, `03-celebrations-${width}.png`) });
    await p.getByTestId('venue').evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(700);
    await p.screenshot({ path: resolve(shots, `05-venue-${width}.png`) });
    const over = await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    check(`No horizontal overflow at ${width}px`, over);
    check(`No page errors at ${width}px`, errors.length === 0, errors.join(' | '));
    await c.close();
  }

  /* ---------------------------------------------------------- desktop */
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const desktopPage = await desktop.newPage();
  await openSite(desktopPage);
  await desktopPage.getByTestId('skip').click();
  await desktopPage.getByTestId('hero').waitFor();
  await desktopPage.waitForTimeout(1100);
  const mainBox = await desktopPage.locator('main').boundingBox();
  check('Desktop uses the full page width', Math.round(mainBox.width) === 1440, `${mainBox.width}px`);
  check(
    'Desktop hero photo is full-bleed',
    await desktopPage.getByTestId('hero-arch').boundingBox().then((b) => b.x <= 1 && b.width >= 1438),
  );
  check(
    'Desktop celebration cards are in one row',
    await desktopPage.locator('[data-testid^="event-"]').evaluateAll((els) => {
      const ys = els.map((el) => Math.round(el.getBoundingClientRect().y));
      return new Set(ys).size === 1;
    }),
  );
  const desktopOverflow = await desktopPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  check('No horizontal overflow at 1440px', desktopOverflow);
  await desktopPage.screenshot({ path: resolve(shots, '01-hero-1440.png') });
  await desktopPage.getByTestId('invitation').evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await desktopPage.waitForTimeout(1000);
  await desktopPage.screenshot({ path: resolve(shots, '02-invitation-1440.png') });
  await desktopPage.getByTestId('celebrations').evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await desktopPage.waitForTimeout(800);
  await desktopPage.screenshot({ path: resolve(shots, '03-celebrations-1440.png') });
  await desktopPage.getByTestId('venue').evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await desktopPage.waitForTimeout(800);
  await desktopPage.screenshot({ path: resolve(shots, '05-venue-1440.png') });
  await desktopPage.getByTestId('closing').evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await desktopPage.waitForTimeout(800);
  await desktopPage.screenshot({ path: resolve(shots, '06-closing-1440.png') });
  check(
    'Closing photo loaded on desktop',
    await desktopPage.getByTestId('closing-photo').evaluate((img) => img.complete && img.naturalWidth > 0),
  );
  await desktopPage.mouse.move(420, 320);
  await desktopPage.mouse.move(520, 380);
  await desktopPage.waitForTimeout(250);
  check('Flowers burst on pointer interaction', (await desktopPage.locator('.flower-pop').count()) > 0);
  check(
    'Header darkens after scrolling',
    (await desktopPage.getByTestId('site-header').getAttribute('class'))?.includes('bg-maroon-dark/95'),
  );
  await desktop.close();

  /* --------------------------------------------------- reduced motion */
  const reduced = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  const reducedPage = await reduced.newPage();
  await openSite(reducedPage);
  await reducedPage.getByTestId('skip').click();
  await reducedPage.getByTestId('hero').waitFor();
  check('Reduced-motion skip works', await reducedPage.getByTestId('hero').isVisible());
  check('Petals hidden on reduced motion', await reducedPage.locator('.petal').first().isHidden());
  await reduced.close();
} catch (error) {
  check('Verification script completed', false, String(error));
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
}

const passed = results.filter((r) => r.ok).length;
writeFileSync(resolve(shots, 'report.json'), JSON.stringify({ passed, total: results.length, results }, null, 2));
console.log(`\n${passed}/${results.length} checks passed. Screenshots in verification/.`);
if (passed !== results.length) process.exitCode = 1;
