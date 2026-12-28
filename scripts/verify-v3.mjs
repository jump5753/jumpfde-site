import { chromium } from '/var/tmp/sand-playwright-runtime/73ebd1807a0f876b81934b516fc49025/node_modules/playwright-core/index.mjs';
import { mkdirSync } from 'node:fs';

const SHOTS = '/workspace/jumpfde-site/preview-shots';
mkdirSync(SHOTS, { recursive: true });
const BASE = 'http://127.0.0.1:4399';

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const consoleErrors = [];

try {
  // 1. ZH Desktop 1440x900
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push('[zh-home] ' + m.text()); });
  page.on('pageerror', (e) => consoleErrors.push('[zh-home pageerror] ' + e.message));

  await page.goto(BASE + '/zh/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const pgTopPct = await page.textContent('#pg-pct');
  const pgVisibleDesktop = await page.locator('.page-guide').isVisible();
  await page.screenshot({ path: SHOTS + '/v3-home-zh-hero.png' });

  // Scroll to workflows
  await page.evaluate(() => {
    const el = document.getElementById('workflows');
    if (el) window.scrollTo(0, el.offsetTop - 72);
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: SHOTS + '/v3-home-zh-workflows.png' });

  // Scroll to calculator (also shows Page Guide active on 02)
  await page.evaluate(() => {
    const el = document.getElementById('calculator');
    if (el) window.scrollTo(0, el.offsetTop - 72);
  });
  await page.waitForTimeout(300);
  const pgCalcPct = await page.textContent('#pg-pct');
  const pgCalcActive = await page.locator('.page-guide a.is-active').getAttribute('data-pg-target');
  await page.screenshot({ path: SHOTS + '/v3-home-zh-cards-calc.png' });

  // Test interactive controls
  await page.click('#tab-sc-1');
  const volAfterTab1 = await page.textContent('#o-vol');
  const savedAfterTab1 = await page.textContent('#r-week');
  await page.locator('#c-vol').fill('60');
  await page.locator('#c-vol').dispatchEvent('input');
  const savedAfterSlider = await page.textContent('#r-week');
  await page.click('#calc-reset');
  const volAfterReset = await page.textContent('#o-vol');

  await page.click('#tab-nd-3');
  const nd3Hidden = await page.locator('#panel-nd-3').evaluate((el) => el.hidden);

  // Scroll to dark delivery method section (Page Guide active on 04)
  await page.evaluate(() => {
    const el = document.getElementById('delivery');
    if (el) window.scrollTo(0, el.offsetTop - 72);
  });
  await page.waitForTimeout(300);
  const pgDarkPct = await page.textContent('#pg-pct');
  const pgDarkActive = await page.locator('.page-guide a.is-active').getAttribute('data-pg-target');
  await page.screenshot({ path: SHOTS + '/v3-home-zh-dark.png' });

  const step2Btn = page.locator('.step-btn').nth(1);
  await step2Btn.click();
  const step2Expanded = await step2Btn.getAttribute('aria-expanded');

  const faq2Btn = page.locator('.faq-q').nth(1);
  await faq2Btn.click();
  const faq2Expanded = await faq2Btn.getAttribute('aria-expanded');

  // 2. EN Desktop 1440x900
  const enPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  enPage.on('console', (m) => { if (m.type() === 'error') consoleErrors.push('[en-home] ' + m.text()); });
  await enPage.goto(BASE + '/', { waitUntil: 'networkidle' });
  await enPage.waitForTimeout(300);
  await enPage.screenshot({ path: SHOTS + '/v3-home-en-hero.png' });

  // 3. ZH Workflow Detail page
  const detailPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  detailPage.on('console', (m) => { if (m.type() === 'error') consoleErrors.push('[zh-detail] ' + m.text()); });
  await detailPage.goto(BASE + '/zh/workflows/inquiry-crm-handoff/', { waitUntil: 'networkidle' });
  await detailPage.waitForTimeout(300);
  await detailPage.screenshot({ path: SHOTS + '/v3-detail-zh.png' });

  // 4. ZH Catalog filters
  const catPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  catPage.on('console', (m) => { if (m.type() === 'error') consoleErrors.push('[zh-catalog] ' + m.text()); });
  await catPage.goto(BASE + '/zh/workflows/', { waitUntil: 'networkidle' });
  await catPage.click('.fchip[data-cat="catalog"]');
  const visibleAfterCat = await catPage.locator('#catalog-list .wf-row:not([hidden])').count();
  await catPage.click('.fchip[data-cat="all"]');
  const visibleAfterAll = await catPage.locator('#catalog-list .wf-row:not([hidden])').count();

  // 5. Tablet 1200px check (Page Guide hidden) + Mobile 390px overflow check
  const tabPage = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  await tabPage.goto(BASE + '/zh/', { waitUntil: 'networkidle' });
  const pgVisible1200 = await tabPage.locator('.page-guide').isVisible();

  const mobPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  mobPage.on('console', (m) => { if (m.type() === 'error') consoleErrors.push('[mobile] ' + m.text()); });
  const mobileRoutes = ['/zh/', '/', '/zh/workflows/', '/zh/workflows/inquiry-crm-handoff/'];
  const overflows = [];
  for (const r of mobileRoutes) {
    await mobPage.goto(BASE + r, { waitUntil: 'networkidle' });
    const diff = await mobPage.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    overflows.push({ route: r, overflowPx: diff });
  }

  console.log(JSON.stringify({
    pageGuide: { pgVisibleDesktop, pgVisible1200, pgTopPct, pgCalcPct, pgCalcActive, pgDarkPct, pgDarkActive },
    interactions: {
      volAfterTab1, savedAfterTab1, savedAfterSlider, volAfterReset,
      nd3Visible: !nd3Hidden, step2Expanded, faq2Expanded,
      catalogFilter: { visibleAfterCat, visibleAfterAll },
    },
    mobile390Overflows: overflows,
    consoleErrors,
  }, null, 2));
} finally {
  await browser.close();
}
