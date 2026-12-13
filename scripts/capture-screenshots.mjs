/**
 * Automated screenshot capture for Cranial Atlas README documentation.
 *
 * Usage:
 *   1. npm run dev (in one terminal, on port 3000)
 *   2. npx playwright install chromium
 *   3. node scripts/capture-screenshots.mjs
 */

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';
const OUT_DIR = path.resolve(process.cwd(), 'docs/screenshots');

fs.mkdirSync(OUT_DIR, { recursive: true });

async function waitFor3DReady(page) {
  await page.waitForSelector('canvas', { timeout: 20000 });
  await page.waitForFunction(
    () => !document.body.innerText.includes('Loading 3D osteology'),
    { timeout: 30000 }
  );
  await page.waitForTimeout(1200);
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader'],
  });

  try {
    // Desktop shots (1440x900)
    const desktop = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await desktop.newPage();
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await waitFor3DReady(page);

    // 1. Anterior 3D Explorer
    await page.screenshot({ path: path.join(OUT_DIR, 'explorer-anterior.png') });

    // 2. Meninges & Dural Venous Sinuses
    await page.getByRole('button', { name: 'Sinuses & Dura' }).click();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT_DIR, 'sinuses-dura.png') });

    // 3. Neck Triangles & Cervical Musculature
    await page.getByRole('button', { name: 'Jaw & Neck' }).click();
    await page.getByRole('button', { name: 'Triangles' }).click();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT_DIR, 'neck-triangles.png') });

    // 4. Norma Basalis Externa (Mandible & Spine Hidden)
    await page.getByRole('button', { name: 'Inferior Base' }).click();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT_DIR, 'norma-basalis.png') });

    // 5. Practical Spotter Quiz
    await page.getByRole('button', { name: 'Start Spot Test' }).click();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT_DIR, 'spotter-quiz.png') });

    // 6. Foramina & Cranial Nerve Matrix
    await page.getByRole('button', { name: 'Foramina Matrix' }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT_DIR, 'foramina-matrix.png') });

    await desktop.close();

    // Mobile portrait shot (390x844)
    const mobile = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      hasTouch: true,
    });
    const mPage = await mobile.newPage();
    await mPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await waitFor3DReady(mPage);
    await mPage.screenshot({ path: path.join(OUT_DIR, 'mobile-explorer.png') });
    await mobile.close();

    console.log('Saved screenshots to', OUT_DIR);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
