import { test, expect } from '@playwright/test';

test.describe('Portfolio smoke', () => {
  test('home page loads with hero and meta title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Mert Soylu/);
    await expect(page.locator('main#main')).toBeVisible();
  });

  test('skip-to-content link exists', async ({ page }) => {
    await page.goto('/');
    const skip = page.locator('a[href="#main"]');
    await expect(skip).toHaveCount(1);
  });

  test('CV download link present in contact section', async ({ page }) => {
    await page.goto('/');
    const cv = page.locator('a[href="/cv.pdf"]').first();
    await expect(cv).toHaveAttribute('download', '');
  });

  test('specialty pages reachable', async ({ page }) => {
    for (const route of ['/web', '/android', '/cybersecurity', '/data-science']) {
      await page.goto(route);
      await expect(page.locator('main#main')).toBeVisible();
    }
  });

  test('inner pages end with the internship contact line', async ({ page }) => {
    for (const route of ['/web', '/data-science', '/case-study/harita']) {
      await page.goto(route);
      const cta = page.getByRole('complementary', { name: /^(Staj|Internship)$/ });
      await expect(cta.getByRole('link').first()).toHaveAttribute('href', '/#contact');
    }
  });

  test('footer is not visible while an inner page loads', async ({ page }) => {
    // Sayfa parçasını beklet: yükleme ekranı ekranı doldurmazsa footer görünüp aşağı itilir (CLS).
    let release;
    const held = new Promise((resolve) => (release = resolve));
    await page.route(/\/assets\/(?!index-|vendor-).*\.js/, async (route) => {
      await held;
      await route.continue();
    });
    await page.goto('/web', { waitUntil: 'commit' });
    await expect(page.locator('main [role="status"]')).toBeVisible();
    await expect(page.locator('footer')).not.toBeInViewport();
    release();
    await expect(page.locator('h1')).toBeVisible();
  });

  test('404 page renders quick links', async ({ page }) => {
    await page.goto('/this-route-does-not-exist');
    await expect(page.getByRole('main').getByRole('link', { name: /web/i })).toBeVisible();
  });

  test('honeypot blocks bot submissions', async ({ page }) => {
    await page.goto('/');
    const honeypot = page.locator('input[name="website"]');
    await expect(honeypot).toHaveCount(1);
    await expect(honeypot).toBeHidden();
  });
});
