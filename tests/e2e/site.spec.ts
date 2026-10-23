import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/about', '/our-work', '/get-involved', '/stories', '/contact', '/privacy', '/our-work/first-steps-care-packs', '/our-work/community-care-stations', '/our-work/lasting-community-support', '/stories/a-little-bag-a-softer-beginning', '/stories/the-numbers-behind-the-care', '/stories/building-a-care-station'];

test('all content routes serve unique SEO, one h1, and valid mobile layouts', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const titles = new Set<string>();
  for (const route of routes) {
    await page.setViewportSize({ width: 390, height: 844 });
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(new URL(canonical!).pathname).toBe(route);
    expect(new URL(canonical!).origin).toBe('https://rootedribbons.com');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://rootedribbons.com/opengraph-image');
    const title = await page.title();
    expect(title).toContain('RootedRibbons');
    expect(titles.has(title), `Duplicate page title: ${title}`).toBe(false);
    titles.add(title);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow: ${route}`).toBe(true);
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('contact address is absent from server HTML and revealed only on click', async ({ page, request, context }) => {
  const response = await request.get('/contact');
  const html = await response.text();
  expect(html).not.toContain('info@rootedribbons.com');
  expect(html).not.toContain('mailto:');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/contact');
  const reveal = page.getByRole('button', { name: 'Reveal our email address' });
  await expect(reveal).toHaveAttribute('aria-expanded', 'false');
  await reveal.click();
  await expect(page.getByLabel('Our public contact email')).toHaveValue('info@rootedribbons.com');
  await expect(page.getByRole('link', { name: 'Open email app' })).toHaveAttribute('href', 'mailto:info@rootedribbons.com');
  await page.getByRole('button', { name: 'Copy address' }).click();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('info@rootedribbons.com');
});

test('calculator keeps the quote accurate and does not provide a payment flow', async ({ page }) => {
  await page.goto('/our-work');
  await page.getByRole('button', { name: '5 sets' }).click();
  await expect(page.locator('.calculator-total strong')).toHaveText('₦6,150');
  await page.getByLabel('Or choose a number of sets').fill('240');
  await expect(page.locator('.calculator-total strong')).toHaveText('₦295,200');
  await page.getByLabel('Or choose a number of sets').fill('-2');
  await expect(page.getByLabel('Or choose a number of sets')).toHaveValue('1');
  await expect(page.getByRole('button', { name: 'One fewer starter set' })).toBeDisabled();
  await expect(page.locator('.calculator-notice')).toHaveText('We are not accepting financial donations yet.');
  await page.locator('.calculator').getByRole('link', { name: 'Enquire about contributing supplies' }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test('mobile navigation works with keyboard, Escape, and route changes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Open navigation' });
  await menu.click();
  await expect(page.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator('#main-navigation').getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('pack disclosures remain usable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3100/our-work');
  const pack = page.locator('.pack-card').first();
  await pack.locator('summary').click();
  await expect(pack.getByText('Chlorhexidine gel')).toBeVisible();
  await context.close();
});

test('legacy donation destination redirects to involvement and unknown content is 404', async ({ request }) => {
  const response = await request.get('/donate', { maxRedirects: 0 });
  expect(response.status()).toBe(307);
  expect(response.headers().location).toBe('/get-involved');
  expect((await request.get('/stories/no-such-story')).status()).toBe(404);
  expect((await request.get('/our-work/no-such-program')).status()).toBe(404);
  expect((await request.get('/opengraph-image')).headers()['content-type']).toContain('image/png');
});

for (const width of [320, 768, 1024, 1440]) {
  test(`homepage fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

for (const route of ['/', '/about', '/our-work', '/get-involved', '/stories', '/contact', '/privacy']) {
  test(`accessibility scan: ${route}`, async ({ page }) => {
    await page.goto(route);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations).toEqual([]);
  });
}

test('interface icons stay inline, decorative, and consistently sized', async ({ page }) => {
  const externalMediaRequests: string[] = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.hostname !== '127.0.0.1' && ['font', 'image'].includes(request.resourceType())) externalMediaRequests.push(request.url());
  });
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/our-work', '/contact']) {
      await page.goto(route);
      const icons = await page.locator('svg.icon').evaluateAll(elements => elements.map(element => {
        const style = getComputedStyle(element);
        return { width: style.width, height: style.height, viewBox: element.getAttribute('viewBox'), hidden: element.getAttribute('aria-hidden'), fill: element.getAttribute('fill'), source: element.querySelector('use, image') !== null };
      }));
      expect(icons.length).toBeGreaterThan(0);
      for (const icon of icons) {
        expect(['20px', '24px']).toContain(icon.width);
        expect(icon.height).toBe(icon.width);
        expect(icon.viewBox).toBe('0 0 256 256');
        expect(icon.hidden).toBe('true');
        expect(icon.fill).toBe('currentColor');
        expect(icon.source).toBe(false);
      }
    }
  }
  expect(externalMediaRequests).toEqual([]);
});

for (const width of [320, 1440]) {
  test(`placeholder labels stay compact and top-left at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/about', '/stories', '/our-work/first-steps-care-packs', '/stories/a-little-bag-a-softer-beginning']) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const labels = await page.locator('.media-frame > .media-label').evaluateAll(elements => elements.map(element => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        const parent = element.parentElement!.getBoundingClientRect();
        return { height: rect.height, width: rect.width, availableWidth: parent.width - 36, top: rect.top - parent.top, left: rect.left - parent.left, fontSize: style.fontSize };
      }));
      expect(labels.length, route).toBeGreaterThan(0);
      for (const label of labels) {
        expect(label.height, `${route}: label height`).toBeLessThan(45);
        expect(label.height).toBeGreaterThan(0);
        expect(label.width).toBeGreaterThan(0);
        expect(label.width).toBeLessThanOrEqual(label.availableWidth);
        expect(label.top).toBeCloseTo(18, 0);
        expect(label.left).toBeCloseTo(18, 0);
        expect(label.fontSize).toBe('10px');
      }
    }
  });
}
