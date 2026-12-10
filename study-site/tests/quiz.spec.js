const { test, expect, open, answerAll } = require('./fixtures');

test.describe('Quizzes', () => {
  test('the quiz center lists 11 chapter quizzes and the final exam', async ({ page }) => {
    await open(page, '#/quizzes');
    await expect(page.locator('.ch-grid .ch-card')).toHaveCount(11);
    await expect(page.locator('.final-card')).toBeVisible();
  });

  test('answering a question shows instant feedback and an explanation', async ({ page }) => {
    await open(page, '#/quiz/3');
    await page.locator('#startQuiz').click();
    await page.locator('.opt').first().click();
    await expect(page.locator('.feedback')).toBeVisible();
    await expect(page.locator('.opt.correct')).toHaveCount(1);
    await expect(page.locator('.opt:disabled')).toHaveCount(await page.locator('.opt').count());
  });

  test('keyboard: A–D answers and Enter goes to the next question', async ({ page }) => {
    await open(page, '#/quiz/1');
    await page.locator('.choice[data-m="mcq"]').click();
    await page.locator('#startQuiz').click();
    await expect(page.locator('.quiz-top')).toContainText('Question 1');
    await page.keyboard.press('b');
    await expect(page.locator('.feedback')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator('.quiz-top')).toContainText('Question 2');
  });

  test('finishing a chapter quiz saves the best score and shows it in the sidebar', async ({ page }) => {
    await open(page, '#/quiz/2');
    await page.locator('#startQuiz').click();
    await answerAll(page);
    await expect(page.locator('.result h2')).toContainText('correct');
    const best = await page.evaluate(() => JSON.parse(localStorage.getItem('aco-progress-v1')).ch[2].quizBest);
    expect(best).not.toBeNull();
    await expect(page.locator('#sideNav a[href="#/quiz/2"] .side-score')).toHaveText(`${best}%`);
  });

  test('old chapter-quiz links redirect to the quiz section', async ({ page }) => {
    await open(page, '#/ch/4/quiz');
    await expect(page).toHaveURL(/#\/quiz\/4$/);
  });

  test('the final exam covers all chapters and shows a score per chapter', async ({ page }) => {
    await open(page, '#/final');
    await page.locator('.choice[data-n="2"]').click();
    await page.locator('#startFinal').click();
    await expect(page.locator('.q-chapter')).toBeVisible();
    await answerAll(page);
    await expect(page.locator('.bd-row')).toHaveCount(11);
  });
});
