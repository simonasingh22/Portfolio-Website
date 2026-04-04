const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const url = process.env.URL || 'http://localhost:5176/';
  const outDir = 'screenshots';
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  console.log('Navigating to', url);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${outDir}/desktop.png`, fullPage: true });
  console.log('Saved desktop.png');

  await context.setViewportSize({ width: 768, height: 1024 });
  await page.reload({ waitUntil: 'networkidle' });
  await page.screenshot({ path: `${outDir}/tablet.png`, fullPage: true });
  console.log('Saved tablet.png');

  await context.setViewportSize({ width: 375, height: 812 });
  await page.reload({ waitUntil: 'networkidle' });
  await page.screenshot({ path: `${outDir}/mobile.png`, fullPage: true });
  console.log('Saved mobile.png');

  await browser.close();
})();
