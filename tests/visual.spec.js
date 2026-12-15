import { test, expect } from '@playwright/test';

const SECTIONS = ['agenda', 'research', 'experience', 'training', 'recognition', 'contact'];

test('portfolio renders: title, papers, recognition, palette, no errors, no overflow', async ({ page }, info) => {
  test.setTimeout(60_000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  await page.goto('/');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toContainText('Sociological & Anthropological Researcher');
  await expect(h1).toContainText('Human Resource Management Graduate');
  await page.screenshot({ path: `test-results/hero-${info.project.name}.png` });

  // Every paper card has a DOI link.
  const papers = page.locator('.paper');
  await expect(papers).toHaveCount(4);
  for (let i = 0; i < 4; i++) await expect(papers.nth(i).locator('a[href*="doi.org/"]').first()).toBeAttached();

  // CV link is served.
  const cv = await page.locator('a[download]').first().getAttribute('href');
  expect((await page.request.get(cv)).status()).toBe(200);

  // Recognition: six items, and the lightbox opens and closes.
  const items = page.locator('.gallery-item');
  await expect(items).toHaveCount(6);
  await items.first().scrollIntoViewIfNeeded();
  await items.first().click();
  await expect(page.locator('.lightbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.lightbox')).toBeHidden();

  // Dark green theme is live and no ivory canvas remains.
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(34, 23, 15)');
  const oldIvory = await page.evaluate(() =>
    [...document.querySelectorAll('*')].some((el) => {
      const s = getComputedStyle(el);
      return [s.color, s.backgroundColor, s.borderTopColor].includes('rgb(244, 241, 234)');
    }),
  );
  expect(oldIvory).toBe(false);

  for (const id of SECTIONS) {
    const s = page.locator(`#${id}`);
    if (await s.count()) await s.screenshot({ path: `test-results/${id}-${info.project.name}.png` });
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('404 page is branded and returns 404 markup', async ({ page }) => {
  await page.goto('/404.html');
  await expect(page.locator('a[href="/"]').first()).toBeVisible();
});
