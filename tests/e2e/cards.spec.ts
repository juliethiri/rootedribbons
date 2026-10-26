import { test, expect, type Page } from '@playwright/test';

const storyParts = ['.eyebrow', 'h3', '.editorial-card-copy > p:not(.eyebrow)'];
const groups = [
  { route: '/', grid: '.home-journal .three-grid', card: 'article', parts: storyParts },
  { route: '/our-work', grid: '.pack-grid', card: 'article', parts: ['.category-icon', '.eyebrow', 'h3', '.pack-card-copy > p', 'summary'] },
  { route: '/our-work', grid: '.impact-grid', card: 'article', parts: ['.impact-photo', '.eyebrow', 'h3', 'p'] },
  { route: '/our-why', grid: '.mission-grid', card: 'article', parts: ['.eyebrow', 'h2', ':scope > p:nth-of-type(2)', ':scope > p:nth-of-type(3)'] },
  { route: '/our-why', grid: '.mission-beliefs', card: 'li', parts: ['h3', 'p'] },
  { route: '/our-why', grid: '.why-stats', card: 'article', parts: ['.why-stat-value', '.why-stat-unit', ':scope > p:nth-child(3)', '.source-link'] },
  { route: '/our-why', grid: '.why-care-grid', card: 'article', parts: ['.eyebrow', 'h3', 'p'] },
  { route: '/our-why', grid: '.sdg-grid', card: 'article', parts: ['.eyebrow', 'h3', '.sdg-goal-body', '.source-link'] },
  { route: '/stories', grid: '.three-grid', card: 'article', parts: storyParts },
  ...['why-the-first-days-matter', 'safer-sleep-and-sids', 'bringing-essentials-closer'].map(slug => ({
    route: `/stories/${slug}`, grid: '.two-grid', card: 'article', parts: storyParts,
  })),
];

async function expectAligned(page: Page, group: typeof groups[number]) {
  const cards = await page.locator(group.grid).evaluate((grid, { card, parts }) =>
    Array.from(grid.querySelectorAll(`:scope > ${card}`)).map(element => {
      const box = element.getBoundingClientRect();
      return {
        top: box.top, bottom: box.bottom, left: box.left, right: box.right,
        overflow: element.scrollWidth > element.clientWidth,
        parts: parts.map(selector => {
          const part = element.querySelector(selector);
          if (!part) throw new Error(`Missing card content: ${selector}`);
          const rect = part.getBoundingClientRect();
          return { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right };
        }),
      };
    }), group);

  expect(cards.length).toBeGreaterThan(1);
  const rows: typeof cards[] = [];
  for (const card of cards) {
    expect(card.overflow, `${group.route} ${group.grid}: card overflow`).toBe(false);
    for (const part of card.parts) {
      expect(part.left).toBeGreaterThanOrEqual(card.left - 1);
      expect(part.right).toBeLessThanOrEqual(card.right + 1);
      expect(part.top).toBeGreaterThanOrEqual(card.top - 1);
      expect(part.bottom).toBeLessThanOrEqual(card.bottom + 1);
    }
    const row = rows.find(items => Math.abs(items[0].top - card.top) < 2);
    if (row) row.push(card);
    else rows.push([card]);
  }
  for (const row of rows) {
    const spread = (values: number[]) => Math.max(...values) - Math.min(...values);
    expect(spread(row.map(card => card.bottom)), `${group.route} ${group.grid}: card bottoms`).toBeLessThan(2);
    for (const [index, selector] of group.parts.entries()) {
      expect(spread(row.map(card => card.parts[index].top)), `${group.route} ${group.grid}: ${selector}`).toBeLessThan(2);
    }
  }
}

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`all card groups align at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    let currentRoute = '';
    for (const group of groups) {
      if (group.route !== currentRoute) {
        await page.goto(group.route);
        await page.evaluate(() => document.fonts.ready);
        currentRoute = group.route;
      }
      await expectAligned(page, group);
    }
  });
}

test('story cards have one link and work across the card by pointer and keyboard', async ({ page }) => {
  for (const route of ['/', '/stories', '/stories/why-the-first-days-matter']) {
    await page.goto(route);
    for (const card of await page.locator('.story-card').all()) {
      await expect(card.getByRole('link')).toHaveCount(1);
      await expect(card.getByRole('link')).toHaveAttribute('href', /^\/stories\/.+/);
    }
  }
  await page.goto('/stories');
  const card = page.locator('.story-card').first();
  const destination = await card.getByRole('link').getAttribute('href');
  await card.click({ position: { x: 16, y: 16 } });
  await expect(page).toHaveURL(destination!);
  await page.goto('/stories');
  await page.locator('.story-card').first().getByRole('link').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(destination!);
});

test('essentials cards stay aligned when disclosures open independently', async ({ page }) => {
  const packs = groups.find(group => group.grid === '.pack-grid')!;
  for (const width of [390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/our-work');
    await page.evaluate(() => document.fonts.ready);
    for (const summary of await page.locator('.pack-card summary').all()) {
      await summary.click();
      await expectAligned(page, packs);
    }
    await page.locator('.pack-card summary').first().click();
    await expectAligned(page, packs);
  }
});
