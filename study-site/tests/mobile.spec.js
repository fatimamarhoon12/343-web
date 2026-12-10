const { test, expect, open } = require('./fixtures');

test.describe('Phone layout', () => {
  test('the menu is a drawer: opens with ☰, closes on the scrim', async ({ page }) => {
    await open(page);
    const sidebar = page.locator('#sidebar');
    await expect(sidebar).not.toHaveClass(/open/);
    await page.locator('#menuBtn').click();
    await expect(sidebar).toHaveClass(/open/);
    await page.locator('#scrim').click({ position: { x: 370, y: 400 } });
    await expect(sidebar).not.toHaveClass(/open/);
  });

  test('choosing a chapter in the drawer navigates and closes it', async ({ page }) => {
    await open(page);
    await page.locator('#menuBtn').click();
    await page.locator('#sideNav a[href="#/ch/2"]').click();
    await expect(page).toHaveURL(/#\/ch\/2$/);
    await expect(page.locator('#sidebar')).not.toHaveClass(/open/);
  });

  for (const route of ['#/', '#/ch/7/learn', '#/quizzes', '#/connections', '#/ch/3/diagrams']) {
    test(`no sideways scrolling on ${route}`, async ({ page }) => {
      await open(page, route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
