import { expect, test } from '@playwright/test';

test.describe('robô 3D do topo', () => {
  test('carrega só arquivos do próprio site', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const external: string[] = [];
    page.on('request', (request) => {
      const url = request.url();
      if (!url.startsWith('http://localhost') && !url.startsWith('blob:')) external.push(url);
    });
    await page.goto('/');
    await expect(page.getByTestId('hero-robot')).toBeAttached();
    await page.waitForLoadState('networkidle');
    expect(external).toEqual([]);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('não aparece para quem pediu menos movimento', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByTestId('hero-robot')).toHaveCount(0);
  });
});
