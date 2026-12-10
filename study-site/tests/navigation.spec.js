const { test, expect, open } = require('./fixtures');

test.describe('Home and sidebar', () => {
  test('home page shows the hero and all 11 chapter cards', async ({ page }) => {
    await open(page);
    await expect(page).toHaveTitle(/AWS Cloud Ops/);
    await expect(page.locator('.hero h1')).toContainText('AWS Cloud Operations');
    await expect(page.locator('.ch-grid .ch-card')).toHaveCount(11);
    await expect(page.locator('.howto')).toHaveCount(0); // "How to use this site" was removed
  });

  test('sidebar has Connect the Dots, a Chapters group and a Quizzes group', async ({ page }) => {
    await open(page);
    await expect(page.locator('#sideNav a[href="#/connections"]')).toBeVisible();
    await expect(page.locator('.side-group[data-g="ch"] .side-link')).toHaveCount(11);
    // Quiz center + 11 chapter quizzes + final exam
    await expect(page.locator('.side-group[data-g="quiz"] .side-link')).toHaveCount(13);
  });

  test('a sidebar group can be folded and stays folded after reload', async ({ page }) => {
    await open(page);
    const group = page.locator('.side-group[data-g="ch"]');
    await group.locator('.side-head').click();
    await expect(group).not.toHaveClass(/open/);
    await page.reload();
    await expect(page.locator('.side-group[data-g="ch"]')).not.toHaveClass(/open/);
  });

  test('the sidebar can be closed and reopened on desktop, and the choice is remembered', async ({ page }) => {
    await open(page);
    await page.locator('#sideClose').click();
    await expect(page.locator('body')).toHaveClass(/side-collapsed/);
    await page.reload();
    await expect(page.locator('body')).toHaveClass(/side-collapsed/);
    await page.locator('#menuBtn').click();
    await expect(page.locator('body')).not.toHaveClass(/side-collapsed/);
  });

  test('clicking a chapter in the sidebar opens it and marks it active', async ({ page }) => {
    await open(page);
    await page.locator('#sideNav a[href="#/ch/7"]').click();
    await expect(page).toHaveURL(/#\/ch\/7$/);
    await expect(page.locator('.ch-hero h1')).toContainText('Networking');
    await expect(page.locator('#sideNav a[href="#/ch/7"]')).toHaveClass(/active/);
  });

  test('dark mode toggles and is remembered', async ({ page }) => {
    await open(page);
    await page.locator('#themeBtn').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});
