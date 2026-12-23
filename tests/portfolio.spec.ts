import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const slugs = [
  'content-production-platform',
  'monthly-subscription-payment',
  'postgresql-query-optimization',
  'settlement-incident-closure',
  'ecs-terraform-migration',
  'legacy-backend-lifecycle',
  'event-data-sync-pipeline',
];
const routes = ['/', '/stories/', '/experience/', ...slugs.map((slug) => `/stories/${slug}/`)];

test('home tells who this is and leads to the projects', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: /이현호.*Product Engineer/ })).toBeVisible();
  for (const name of ['프로젝트', '일하는 방식', '경력', '기술']) {
    await expect(page.getByRole('heading', { level: 2, name, exact: true })).toBeVisible();
  }
  for (const slug of slugs) await expect(page.locator(`#projects a[href="/stories/${slug}/"]`)).toHaveCount(1);
});

test('keyboard users can skip to the content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: '본문으로 건너뛰기' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
});

for (const scheme of ['light', 'dark'] as const) {
  test(`key pages have no accessibility violations in ${scheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    for (const route of ['/', '/stories/', '/experience/', '/stories/postgresql-query-optimization/', '/stories/monthly-subscription-payment/']) {
      await page.goto(route);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations.map(({ id, nodes }) => `${route} ${id} ${nodes[0]?.html}`)).toEqual([]);
    }
  });
}

for (const slug of slugs) {
  test(`${slug} is complete and reader-facing`, async ({ page }) => {
    await page.goto(`/stories/${slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.story__facts dt')).toHaveCount(3);
    await expect(page.locator('.flow li')).toHaveCount(4);
    expect(await page.getByRole('heading', { level: 2 }).count()).toBeGreaterThanOrEqual(3);
    await expect(page.getByRole('heading', { name: /^(문제|분석|실행|성과)$/ })).toHaveCount(0);
  });
}

test('internal links resolve', async ({ page, request }) => {
  const found = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')!))) found.add(href);
  }
  for (const href of found) expect((await request.get(href)).status(), href).toBe(200);
});

test('pages fit narrow and wide viewports', async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${route} at ${width}px`).toBeLessThanOrEqual(0);
    }
  }
});

test('shared links have a raster preview image', async ({ page, request }) => {
  await page.goto('/');
  const image = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(image).toBe('https://ethznn.github.io/social-card.png');
  expect((await request.get('/social-card.png')).headers()['content-type']).toBe('image/png');
});
