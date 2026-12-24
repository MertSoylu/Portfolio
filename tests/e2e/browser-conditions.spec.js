import { test, expect } from '@playwright/test';

test.describe('Browser conditions', () => {
  test('site opens when the browser blocks site data', async ({ page }) => {
    await page.addInitScript(() => {
      const blocked = {
        get() {
          throw new DOMException('Access is denied for this document.', 'SecurityError');
        },
      };
      Object.defineProperty(window, 'localStorage', blocked);
      Object.defineProperty(window, 'sessionStorage', blocked);
    });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('#contact form')).toBeAttached();
  });

  test('gallery image opens as an image once the service worker is active', async ({ page, context }) => {
    await page.goto('/case-study/noble');
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    const [image] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('#gallery a').first().click(),
    ]);
    await image.waitForLoadState();
    expect(await image.evaluate(() => document.contentType)).toBe('image/webp');
  });

  test('printed project page keeps a readable title and text', async ({ page }) => {
    await page.goto('/case-study/noble');
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('h1')).toBeVisible();
    // Site koyu temada açılır; kâğıtta açık paletin koyu yazısı kullanılmalı.
    await expect(page.locator('#overview p').first()).toHaveCSS('color', /^rgba?\(28, 24, 21/);
  });

  test('browser UI colour follows the site theme, not the system theme', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const themeColor = page.locator('meta[name="theme-color"]');
    await expect(themeColor).toHaveAttribute('content', 'rgb(9 9 10)');
    await page.getByRole('button', { name: /Açık temaya geç|Switch to light mode/ }).click();
    await expect(themeColor).toHaveAttribute('content', 'rgb(250 248 244)');
  });

  test('unknown pages ask search engines not to index them', async ({ page }) => {
    const robots = page.locator('meta[name="robots"]');
    await page.goto('/this-route-does-not-exist');
    await expect(robots).toHaveAttribute('content', 'noindex');
    await page.goto('/web');
    await expect(robots).toHaveAttribute('content', 'index, follow');
  });
});
