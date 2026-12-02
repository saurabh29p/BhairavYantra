/**
 * Screenshots for pull requests: each page at desktop and phone width, light and dark.
 *
 * Usage: npm run screenshots -- <build dir> <out dir> /path/ [/path/ ...]
 * e.g.   npm run screenshots -- dist docs/screenshots/phase-0 / /devata/
 * Set CHROMIUM_PATH to use a preinstalled Chromium; LANG_UI=hi for the Hindi interface.
 */
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { serve } from './lib/site';

const [dir = 'dist', out = 'screenshots', ...paths] = process.argv.slice(2);
if (paths.length === 0) paths.push('/');
mkdirSync(out, { recursive: true });

/** Long pages are cut at this height (CSS px) to keep screenshots small. */
const MAX_HEIGHT = 2400;

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 900, isMobile: false },
  { name: 'phone', width: 390, height: 844, isMobile: true },
] as const;

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
const { url, server } = await serve(dir);
const slug = (p: string) =>
  p.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'home';

for (const vp of VIEWPORTS) {
  for (const scheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
      isMobile: vp.isMobile,
      hasTouch: vp.isMobile,
      colorScheme: scheme,
      reducedMotion: 'reduce',
    });
    // The site opens in dark by default; store the choice so the light shot is light.
    await context.addInitScript(({ t, l }) => {
      try {
        localStorage.setItem('theme', t);
        localStorage.setItem('lang', l);
      } catch {}
    }, { t: scheme, l: process.env.LANG_UI === 'hi' ? 'hi' : 'en' });
    const page = await context.newPage();
    for (const p of paths) {
      await page.goto(url + p, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(out, `${slug(p)}-${vp.name}-${scheme}.jpg`);
      const height = Math.min(MAX_HEIGHT, await page.evaluate(() => document.documentElement.scrollHeight));
      await page.screenshot({ path: file, fullPage: true, clip: { x: 0, y: 0, width: vp.width, height }, type: 'jpeg', quality: 70 });
      console.log(file);
    }
    await context.close();
  }
}
server.close();
await browser.close();
