const { test, expect, open } = require('./fixtures');

const TABS = ['learn', 'terms', 'summary', 'practice', 'diagrams'];

test.describe('Chapters', () => {
  for (let n = 1; n <= 11; n++) {
    test(`chapter ${n}: every tab renders content`, async ({ page }) => {
      await open(page, `#/ch/${n}`);
      for (const tab of TABS) {
        await page.goto(`/#/ch/${n}/${tab}`);
        await expect(page.locator('.tab.active')).toHaveAttribute('href', `#/ch/${n}/${tab}`);
        const body = page.locator('#tabBody');
        await expect(body).not.toBeEmpty();
        if (tab === 'learn') await expect(body.locator('.sec').first()).toBeVisible();
        if (tab === 'terms') expect(await body.locator('.term').count()).toBeGreaterThan(10);
        if (tab === 'practice') expect(await body.locator('.pq').count()).toBeGreaterThan(5);
        if (tab === 'diagrams') expect(await body.locator('.fig').count()).toBeGreaterThan(3);
      }
    });
  }

  test('every chapter has a beginner "start here" card and every lesson a simple explanation', async ({ page }) => {
    await open(page, '#/ch/1/learn');
    for (let n = 1; n <= 11; n++) {
      await page.goto(`/#/ch/${n}/learn`);
      await expect(page.locator('.start-here')).toBeVisible();
      expect(await page.locator('.start-here .bwords > div').count()).toBeGreaterThanOrEqual(6);
      const lessons = await page.locator('.sec').count();
      await expect(page.locator('.sec .box.simple')).toHaveCount(lessons);
      await expect(page.locator('.sec.open .box.simple .b-like')).toBeVisible();
    }
  });

  test('a lesson opens and closes like an accordion', async ({ page }) => {
    await open(page, '#/ch/1/learn');
    const second = page.locator('.sec').nth(1);
    await expect(second).not.toHaveClass(/open/);
    await second.locator('.sec-head').click();
    await expect(second).toHaveClass(/open/);
    await second.locator('.sec-head').click();
    await expect(second).not.toHaveClass(/open/);
  });

  test('"Mark as read" shows the next lesson from its beginning, just under the tabs', async ({ page }) => {
    await open(page, '#/ch/3/learn');
    const first = page.locator('.sec').nth(0), second = page.locator('.sec').nth(1);
    const btn = first.locator('.mark-read');
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await expect(second).toHaveClass(/open/);
    // After the collapse animation + smooth scroll, the next lesson's title must sit just under the tabs:
    // not hidden under them (< tabs bottom) and not scrolled past its start (> tabs bottom + 40px).
    const gap = () => page.evaluate(() => {
      const tabs = document.querySelector('.tabs').getBoundingClientRect().bottom;
      const head = document.querySelectorAll('.sec')[1].querySelector('.sec-head').getBoundingClientRect().top;
      return Math.round(head - tabs);
    });
    await expect.poll(gap, { timeout: 10000 }).toBeGreaterThanOrEqual(-1);
    await expect.poll(gap, { timeout: 10000 }).toBeLessThan(40);
    await page.waitForTimeout(800); // and it stays there (nothing scrolls it away afterwards)
    const final = await gap();
    expect(final).toBeGreaterThanOrEqual(-1);
    expect(final).toBeLessThan(40);
  });

  test('marking every lesson as read fills progress except the quiz step', async ({ page }) => {
    await open(page, '#/ch/2/learn');
    const lessons = await page.locator('.sec').count();
    await page.locator('#markAll').click();
    // progress = lessons read + quiz passed, out of (lessons + 1)
    const expected = Math.round((lessons / (lessons + 1)) * 100);
    await expect(page.locator('#chPctText')).toContainText(`${expected}%`);
    await expect(page.locator('.sec.is-read')).toHaveCount(lessons);
  });

  test('the tab underline slides to the active tab', async ({ page }) => {
    await open(page, '#/ch/3/learn');
    const ind = page.locator('.tab-ind');
    const before = await ind.evaluate((el) => el.style.transform);
    await page.locator('.tab[href="#/ch/3/summary"]').click();
    await expect(page.locator('.tab-ind')).not.toHaveAttribute('style', new RegExp(before.replace(/[()]/g, '\\$&')));
  });

  test('all 88 slide pictures load', async ({ page }) => {
    await open(page);
    let total = 0;
    for (let n = 1; n <= 11; n++) {
      await page.goto(`/#/ch/${n}/diagrams`);
      const imgs = page.locator('.fig img');
      await expect(imgs.first()).toBeVisible();
      const results = await imgs.evaluateAll(async (els) => Promise.all(els.map(async (img) => {
        img.loading = 'eager';
        try { await img.decode(); } catch (e) { /* counted below */ }
        return img.naturalWidth > 0;
      })));
      expect(results.every(Boolean), `chapter ${n} images`).toBe(true);
      total += results.length;
    }
    expect(total).toBe(88);
  });

  test('a picture opens full size and closes with Escape', async ({ page }) => {
    await open(page, '#/ch/7/diagrams');
    await page.locator('.fig-img').first().click();
    await expect(page.locator('#lightbox')).toHaveClass(/show/);
    await page.keyboard.press('Escape');
    await expect(page.locator('#lightbox')).not.toHaveClass(/show/);
  });
});
