import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const PORT = 4389;
const URL = `http://127.0.0.1:${PORT}/`;
mkdirSync(resolve('verification'), { recursive: true });

const server = spawn(
  process.execPath,
  ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
  { cwd: process.cwd(), stdio: 'ignore', windowsHide: true },
);

let chrome;
try {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(URL)).ok) break; } catch { /* retry */ }
    await new Promise((r) => setTimeout(r, 300));
  }

  chrome = await chromeLauncher.launch({
    chromePath: process.env.CHROME_PATH,
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
    logLevel: 'silent',
  });

  const result = await lighthouse(
    URL,
    {
      port: chrome.port,
      output: 'json',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      formFactor: 'mobile',
      screenEmulation: {
        mobile: true,
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        disabled: false,
      },
    },
    undefined,
  );

  let report = result?.lhr ?? result;
  if (typeof report === 'string') report = JSON.parse(report);
  if (Array.isArray(report)) report = report[0];
  if (!report?.categories) throw new Error(`Unexpected Lighthouse result: ${typeof result} ${JSON.stringify(Object.keys(result ?? {})).slice(0, 200)}`);
  writeFileSync(resolve('verification/lighthouse.json'), JSON.stringify(report, null, 2));
  for (const [key, value] of Object.entries(report.categories)) {
    console.log(`${key}: ${Math.round(value.score * 100)}`);
  }
} catch (error) {
  console.error('Lighthouse run failed:', error.message);
  process.exitCode = 1;
} finally {
  if (chrome) await chrome.kill();
  server.kill('SIGTERM');
}
