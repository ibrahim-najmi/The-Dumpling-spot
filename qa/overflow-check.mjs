import puppeteer from 'puppeteer-core';

const baseUrl = (process.env.QA_URL || 'http://127.0.0.1:4173').replace(/\/$/, '');
const chromePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const routes = ['/', '/menu/', '/frozen-dumplings/', '/delivery-faq/', '/about/', '/qa-not-found/'];
const widths = [320, 360, 375, 390, 412, 430, 600, 768, 820, 1024, 1280, 1536];
const browser = await puppeteer.launch({ executablePath: chromePath, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
page.setDefaultTimeout(10000);
page.setDefaultNavigationTimeout(20000);
await page.setRequestInterception(true);
page.on('request', (request) => {
  if (/^https:\/\/fonts\.(googleapis|gstatic)\.com/.test(request.url())) return request.abort();
  return request.continue();
});

const overflowIssues = [];
const renderErrors = [];
page.on('pageerror', (error) => renderErrors.push(error.message));
page.on('console', (message) => {
  if (message.type() === 'error' || message.type() === 'warning') renderErrors.push(`${message.type()}: ${message.text()}`);
});

function record(path, width, state, result) {
  overflowIssues.push(...result.map((entry) => ({ path, width, state, ...entry })));
}

async function measure(path, width, state) {
  const result = await page.evaluate(() => {
    const viewportWidth = document.documentElement.clientWidth;
    const isInIntentionalScroller = (element) => {
      let parent = element.parentElement;
      while (parent && parent !== document.body) {
        const overflowX = getComputedStyle(parent).overflowX;
        if (overflowX === 'auto' || overflowX === 'scroll') return true;
        parent = parent.parentElement;
      }
      return false;
    };
    const selectorFor = (element) => {
      if (element.id) return `#${CSS.escape(element.id)}`;
      const classes = typeof element.className === 'string'
        ? element.className.split(/\s+/).filter(Boolean).slice(0, 3).map((name) => `.${CSS.escape(name)}`).join('')
        : '';
      return `${element.tagName.toLowerCase()}${classes}`;
    };
    const entries = [];
    for (const element of [document.body, ...document.body.querySelectorAll('*')]) {
      if (isInIntentionalScroller(element)) continue;
      const rect = element.getBoundingClientRect();
      const rightOverflow = rect.right > viewportWidth + 1;
      const widthOverflow = element.scrollWidth > element.clientWidth + 1;
      if (rightOverflow || widthOverflow) entries.push({
        selector: selectorFor(element),
        right: Math.round(rect.right),
        elementWidth: Math.round(rect.width),
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
      });
    }
    if (document.documentElement.scrollWidth > viewportWidth + 1) entries.unshift({
      selector: 'html', right: document.documentElement.getBoundingClientRect().right,
      elementWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: viewportWidth,
    });
    return entries;
  });
  record(path, width, state, result);
}

async function waitForApp() {
  await page.waitForFunction(() => {
    const root = document.getElementById('root');
    return Boolean(root && root.children.length > 0);
  });
}

try {
  for (const path of routes) {
    await page.goto(`${baseUrl}${path}`, { waitUntil: 'domcontentloaded' });
    await waitForApp();
    for (const width of widths) {
      await page.setViewport({ width, height: 900 });
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      await measure(path, width, 'page');

      const cartButton = page.locator('header button[aria-label^="View cart"]');
      await cartButton.click();
      await page.waitForSelector('[role="dialog"] #cart-drawer-heading');
      await measure(path, width, 'cart drawer');
      await page.locator('[role="dialog"] button[aria-label="Close cart drawer"]').click();
      await page.waitForSelector('[role="dialog"] #cart-drawer-heading', { hidden: true });

      if (width < 768) {
        const menuButton = page.locator('header button[aria-label="Open navigation"]');
        if (await menuButton.isVisible()) {
          await menuButton.click();
          await page.waitForSelector('nav[aria-label="Mobile Navigation"]');
          await measure(path, width, 'mobile menu');
          await page.locator('header button[aria-label="Close navigation"]').click();
        }
      }

      if ((path === '/menu/' || path === '/frozen-dumplings/') && await page.locator('main article h3').count()) {
        await page.locator('main article h3').first().click();
        await page.waitForSelector('[role="dialog"] #modal-item-title');
        await measure(path, width, 'product modal');
        await page.keyboard.press('Escape');
        await page.waitForSelector('[role="dialog"] #modal-item-title', { hidden: true });
      }
    }
  }
} catch (error) {
  renderErrors.push(`QA runner: ${error.message}`);
} finally {
  await browser.close();
}

console.log(JSON.stringify({
  baseUrl,
  routes: routes.length,
  widths,
  overflowCount: overflowIssues.length,
  overflowIssues,
  renderErrors,
}, null, 2));

if (overflowIssues.length || renderErrors.length) process.exitCode = 1;
