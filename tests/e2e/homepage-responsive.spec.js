import { test, expect } from '@playwright/test';

const visibleProjectOverflow = () => {
  const viewportWidth = window.innerWidth;
  const ignoredTags = new Set(['svg', 'path']);

  return Array.from(document.querySelectorAll('#projects *'))
    .map((element) => {
      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);
      const isVisible =
        rect.width > 2 &&
        rect.height > 2 &&
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        Number(style.opacity || 1) !== 0;

      if (!isVisible || ignoredTags.has(element.tagName.toLowerCase())) return null;
      if (rect.left >= -1 && rect.right <= viewportWidth + 1) return null;

      return {
        tag: element.tagName.toLowerCase(),
        className: String(element.className).slice(0, 140),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
      };
    })
    .filter(Boolean);
};

test.describe('Homepage projects', () => {
  test('mobile project grid stays inside viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);

    expect(await page.evaluate(visibleProjectOverflow)).toEqual([]);
  });

  test('featured project and all project cards are listed', async ({ page }) => {
    await page.goto('/');
    await page.locator('#projects').scrollIntoViewIfNeeded();

    for (const title of [
      'NOBLE',
      'TypeSprint',
      'BİZ Şehir Haritası',
      'Biz Topluluğu',
      'WalkKittie',
      'msscan',
      'aislopfixer',
    ]) {
      await expect(page.locator('#projects h3').filter({ hasText: title }).first()).toBeVisible();
    }
  });

  test('project card opens its case study', async ({ page }) => {
    await page.goto('/');
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.locator('#projects h3 a', { hasText: 'TypeSprint' }).click();
    await expect(page).toHaveURL(/\/case-study\/typesprint$/);
  });

  test('filtering projects hides unrelated cards and resets', async ({ page }) => {
    await page.goto('/');
    const filters = page.locator('#projects [role="group"]');
    const android = filters.getByRole('button', { name: 'Android' });
    await android.click();
    await expect(android).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#projects article h3')).toHaveText(['WalkKittie']);
    await filters.getByRole('button', { name: /^(All|Tümü)$/ }).click();
    await expect(page.locator('#projects article h3', { hasText: 'NOBLE' })).toBeVisible();
  });

  test('repository list expands and collapses from the keyboard', async ({ page }) => {
    await page.route('https://api.github.com/users/*/repos*', (route) =>
      route.fulfill({
        json: Array.from({ length: 5 }, (_, i) => ({ id: i + 1, name: 'demo-' + i, fork: false })),
      }),
    );
    await page.goto('/');
    const items = page.locator('#repo-list > li');
    const toggle = page.locator('[aria-controls="repo-list"]');
    await expect(items).toHaveCount(3);
    await toggle.press('Enter');
    await expect(items).toHaveCount(5);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await toggle.press('Space');
    await expect(items).toHaveCount(3);
  });
});
