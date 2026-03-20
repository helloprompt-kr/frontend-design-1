/**
 * Playwright script to capture full-page screenshots in light and dark modes.
 * Loads the page fresh for each theme to ensure charts render correctly.
 * Removes any focus outlines to get clean design captures.
 */

import { chromium } from 'playwright';

const URL = 'http://localhost:5173/';
const VIEWPORT = { width: 1440, height: 900 };

// CSS to remove all focus outlines
const CLEAN_CSS = `
  *:focus, *:focus-visible, *:focus-within {
    outline: none !important;
    box-shadow: none !important;
  }
`;

async function capturePage(browser, theme, filename) {
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  // Set theme via localStorage before navigating so init picks it up
  await page.addInitScript((t) => {
    localStorage.setItem('sales-dashboard-theme', t);
  }, theme);

  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: CLEAN_CSS });

  // Ensure data-theme is set and wait for charts to fully render
  await page.evaluate((t) => {
    document.documentElement.setAttribute('data-theme', t);
  }, theme);

  await page.waitForTimeout(2000);

  await page.screenshot({
    path: `screenshots/${filename}`,
    fullPage: true,
  });
  console.log(`✅ ${theme} mode screenshot saved → screenshots/${filename}`);

  await context.close();
}

async function capture() {
  const browser = await chromium.launch();

  await capturePage(browser, 'light', 'dashboard-light.png');
  await capturePage(browser, 'dark', 'dashboard-dark.png');

  await browser.close();
  console.log('Done.');
}

capture().catch((err) => {
  console.error('❌ Error:', err);
  process.exit(1);
});
