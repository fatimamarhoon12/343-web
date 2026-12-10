const { test, expect, open } = require('./fixtures');

test.describe('Search', () => {
  test('typing shows results and Enter opens the first one', async ({ page }) => {
    await open(page);
    await page.keyboard.press('/');
    await expect(page.locator('#searchInput')).toBeFocused();
    await page.locator('#searchInput').fill('bastion');
    await expect(page.locator('#searchResults')).toHaveClass(/open/);
    expect(await page.locator('.sr-item').count()).toBeGreaterThan(2);
    await page.keyboard.press('Enter');
    await expect(page).not.toHaveURL(/#\/$/);
  });

  test('search finds diagrams and connections too', async ({ page }) => {
    await open(page);
    await page.locator('#searchInput').fill('availability zones');
    const kinds = await page.locator('.sr-kind').allInnerTexts();
    expect(kinds).toContain('Connection');
    expect(kinds).toContain('Diagram');
  });
});

test.describe('Language switch', () => {
  test('switching to Arabic translates the interface and shows Arabic explanations', async ({ page }) => {
    await open(page, '#/ch/1/learn');
    await expect(page.locator('.ar').first()).toBeHidden(); // English mode hides Arabic boxes
    await page.locator('#langBtn').click();
    await expect(page.locator('html')).toHaveAttribute('data-lang', 'ar');
    await expect(page.locator('.tab.active')).toContainText('الدروس');
    await expect(page.locator('.ar').first()).toBeVisible();
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-lang', 'ar');
    await page.locator('#langBtn').click();
    await expect(page.locator('html')).toHaveAttribute('data-lang', 'en');
  });
});

test.describe('Connect the Dots', () => {
  test('shows 15 threads; a card opens and its stops link to real lessons', async ({ page }) => {
    await open(page, '#/connections');
    await expect(page.locator('.cn-card')).toHaveCount(15);
    const card = page.locator('#cn-iam-roles');
    await card.locator('.cn-head').click();
    await expect(card).toHaveClass(/open/);
    await card.locator('.cn-stop-link[href*="ch/3"]').click();
    await expect(page).toHaveURL(/#\/ch\/3\/learn\/instance-profile$/);
    await expect(page.locator('#sec-instance-profile .lesson-links')).toBeVisible();
  });

  test('the chapter filter hides threads that skip that chapter', async ({ page }) => {
    await open(page, '#/connections');
    await page.locator('.cn-filter .choice[data-f="5"]').click();
    const visible = await page.locator('.cn-card:visible').count();
    expect(visible).toBeGreaterThan(0);
    expect(visible).toBeLessThan(15);
  });

  test('deep links open the right thread', async ({ page }) => {
    await open(page, '#/connections/save-money');
    await expect(page.locator('#cn-save-money')).toHaveClass(/open/);
  });
});

test.describe('Motion and accessibility basics', () => {
  test('works with reduced motion turned on', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '#/ch/5/learn');
    await page.locator('.sec').nth(2).locator('.sec-head').click();
    await expect(page.locator('.sec').nth(2)).toHaveClass(/open/);
  });

  test('every icon-only button has an accessible name', async ({ page }) => {
    await open(page);
    for (const id of ['#menuBtn', '#sideClose', '#themeBtn', '#langBtn']) {
      const label = await page.locator(id).getAttribute('aria-label');
      expect(label, id).toBeTruthy();
    }
  });
});
