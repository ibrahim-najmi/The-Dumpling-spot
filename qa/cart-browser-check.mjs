import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';

const baseUrl = (process.env.QA_URL || 'http://127.0.0.1:4173').replace(/\/$/, '');
const chromePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await puppeteer.launch({ executablePath: chromePath, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
page.setDefaultTimeout(12000);
page.setDefaultNavigationTimeout(20000);
const consoleProblems = [];
page.on('console', (message) => {
  if (message.type() === 'error' || message.type() === 'warning') consoleProblems.push(`${message.type()}: ${message.text()}`);
});
page.on('pageerror', (error) => consoleProblems.push(`pageerror: ${error.message}`));
await page.setRequestInterception(true);
page.on('request', (request) => {
  if (/^https:\/\/fonts\.(googleapis|gstatic)\.com/.test(request.url())) return request.abort();
  return request.continue();
});

try {
  await page.goto(`${baseUrl}/menu/`, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector('main article h3');

  await page.locator('main article').first().locator('button[aria-label^="Add "]').click();
  await page.locator('header nav a[href="/frozen-dumplings/"]').click();
  await page.waitForFunction(() => location.pathname === '/frozen-dumplings/');
  await page.locator('main article').first().locator('button[aria-label^="Add "]').click();

  const beforeDrawer = await page.evaluate(() => ({ url: location.href, scrollY: window.scrollY }));
  await page.locator('header button[aria-label^="View cart"]').click();
  await page.waitForSelector('[role="dialog"] #cart-drawer-heading');
  assert.match(await page.locator('[role="dialog"]').innerText(), /Frozen/);
  assert.equal(await page.locator('[role="dialog"] [aria-label^="Increase Heavenly Steam Dumplings quantity"]').count(), 2);
  await page.locator('[role="dialog"] [aria-label^="Increase Heavenly Steam Dumplings quantity"]').first().click();
  await page.locator('[role="dialog"] [aria-label^="Remove Heavenly Steam Dumplings"]').first().click();

  const orderLink = page.locator('[role="dialog"] a[href^="https://wa.me/"]');
  const href = await orderLink.getAttribute('href');
  assert.ok(href);
  const orderUrl = new URL(href);
  assert.match(orderUrl.pathname.slice(1), /^\d+$/);
  const message = orderUrl.searchParams.get('text') || '';
  assert.match(message, /1x (Frozen )?Heavenly Steam Dumplings/);
  assert.match(message, /Total: Rs /);
  await orderLink.click();

  await page.keyboard.press('Escape');
  await page.waitForSelector('[role="dialog"] #cart-drawer-heading', { hidden: true });
  assert.deepEqual(await page.evaluate(() => ({ url: location.href, scrollY: window.scrollY })), beforeDrawer);
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'View cart, 1 items');

  const beforeModal = await page.evaluate(() => ({ url: location.href, scrollY: window.scrollY }));
  await page.locator('main article h3').first().click();
  await page.waitForSelector('[role="dialog"] #modal-item-title');
  await page.keyboard.press('Escape');
  await page.waitForSelector('[role="dialog"] #modal-item-title', { hidden: true });
  assert.deepEqual(await page.evaluate(() => ({ url: location.href, scrollY: window.scrollY })), beforeModal);
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'ARTICLE');

  assert.deepEqual(consoleProblems, []);
  console.log(JSON.stringify({ result: 'passed', baseUrl, checks: ['regular and frozen lines', 'quantity update', 'remove', 'WhatsApp href/message', 'drawer Escape/focus', 'modal Escape/focus'], consoleProblems }, null, 2));
} catch (error) {
  console.error(JSON.stringify({ result: 'failed', baseUrl, error: String(error), consoleProblems }, null, 2));
  process.exitCode = 1;
} finally {
  await browser.close();
}
