import { test, expect } from '@playwright/test';

// page.route, service worker'ın yanıtladığı isteklere karışamaz.
test.use({ serviceWorkers: 'block' });

const scrollY = (page) => page.evaluate(() => Math.round(window.scrollY));

test.describe('Scrolling and navigation', () => {
  test('#contact opens at the section even when its code arrives late', async ({ page }) => {
    await page.route(/\/assets\/Contact-.*\.js/, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await route.continue();
    });
    await page.goto('/#contact');
    const contact = page.locator('#contact');
    await expect(contact).toBeInViewport();
    // Bölüm, CSS'te ayrılan boşluk (scroll-margin-top) kadar aşağıda durmalı.
    const offset = () =>
      contact.evaluate((element) =>
        Math.abs(element.getBoundingClientRect().top - parseFloat(getComputedStyle(element).scrollMarginTop)),
      );
    await expect.poll(offset).toBeLessThan(5);
  });

  test('back button returns to where the visitor left the page', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('#projects h3 a', { hasText: 'TypeSprint' });
    await card.scrollIntoViewIfNeeded();
    const before = await scrollY(page);
    expect(before).toBeGreaterThan(300);

    await card.click();
    await expect(page.locator('h1')).toHaveText('TypeSprint');
    expect(await scrollY(page)).toBe(0);

    await page.goBack();
    await expect(card).toBeInViewport();
    expect(Math.abs((await scrollY(page)) - before)).toBeLessThan(5);
  });

  test('"on this page" list stays in view while a project page scrolls', async ({ page }) => {
    await page.goto('/case-study/noble');
    const toc = page.getByRole('navigation', { name: /Bu sayfada|On this page/ });
    await toc.getByRole('link', { name: /Ekranlar|Screens/ }).click();
    await expect(page.locator('#gallery')).toBeInViewport();
    await expect(toc).toBeInViewport({ ratio: 1 });
  });

  test('page does not scroll behind the open mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('#contact')).toBeAttached();
    await page.getByRole('button', { name: /Menüyü aç|Open menu/ }).click();
    await page.mouse.move(195, 700);
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(300);
    expect(await scrollY(page)).toBe(0);

    await page.keyboard.press('Escape');
    await page.mouse.wheel(0, 900);
    await expect.poll(() => scrollY(page)).toBeGreaterThan(0);
  });
});
