// Shared test setup: every test starts with empty storage and fails on any page error.
const base = require('@playwright/test');

const test = base.test.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text())) errors.push(m.text()); });
    await use(page);
    base.expect(errors, 'page errors').toEqual([]);
  }
});

/** Open a route (e.g. "#/ch/3/learn") with clean storage and wait for the app to render. */
async function open(page, hash = '#/', storage = {}) {
  await page.addInitScript((s) => {
    if (!sessionStorage.getItem('__init')) {
      localStorage.clear();
      Object.entries(s).forEach(([k, v]) => localStorage.setItem(k, v));
      sessionStorage.setItem('__init', '1');
    }
  }, storage);
  await page.goto('/' + hash);
  await page.locator('#view > *').first().waitFor();
}

/** Answer every question of a running quiz by clicking the first option. */
async function answerAll(page) {
  for (let i = 0; i < 200; i++) {
    const opt = page.locator('.opt').first();
    if (!(await opt.isVisible().catch(() => false))) break;
    await opt.click();
    await page.locator('#nextQ').click();
  }
  await page.locator('.result').waitFor();
}

module.exports = { test, expect: base.expect, open, answerAll };
