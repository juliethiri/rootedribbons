import { test, expect } from '@playwright/test';

const origin = 'https://rootedribbons.com';
const routes = ['/', '/our-why', '/our-work', '/get-involved', '/stories', '/privacy', '/stories/why-the-first-days-matter', '/stories/safer-sleep-and-sids', '/stories/bringing-essentials-closer'];

test('search and social metadata agree and structured data identifies every content page', async ({ page }) => {
  const descriptions = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(descriptions.has(description!), route).toBe(false);
    descriptions.add(description!);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    expect(new URL((await page.locator('link[rel="canonical"]').getAttribute('href'))!).href).toBe(`${origin}${route}`);
    expect(new URL((await page.locator('meta[property="og:url"]').getAttribute('content'))!).href).toBe(`${origin}${route}`);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', title);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', description!);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', description!);
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /A little care\. A better beginning/);
    await expect(page.locator('meta[name="twitter:image:alt"]')).toHaveAttribute('content', /A little care\. A better beginning/);
    const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(elements => elements.flatMap(element => JSON.parse(element.textContent!)['@graph']));
    expect(graph.filter(node => node['@type'] === 'Organization')).toHaveLength(1);
    expect(graph.filter(node => node['@type'] === 'WebSite')).toHaveLength(1);
    const webpage = graph.find(node => node['@id'] === `${origin}${route}#webpage`);
    expect(webpage, route).toBeDefined();
    expect(webpage.description).toBe(description);
    expect(webpage.inLanguage).toBe('en-NG');
    if (route !== '/') {
      const breadcrumb = graph.find(node => node['@type'] === 'BreadcrumbList');
      expect(breadcrumb.itemListElement.at(-1).item).toBe(`${origin}${route}`);
    }
    if (route.startsWith('/stories/')) {
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
      const article = graph.find(node => node['@type'] === 'Article');
      expect(article.mainEntityOfPage['@id']).toBe(webpage['@id']);
      expect(article.headline).toBe(await page.locator('h1').textContent());
      // The source-review date is nested in its own paragraph, not a publication date.
      const publishedTime = page.locator('.article-layout aside > time');
      const publishedAt = await publishedTime.count() ? await publishedTime.getAttribute('datetime') : null;
      expect(article.datePublished ?? null).toBe(publishedAt);
      expect(article.dateModified).toBeUndefined();
    }
  }
});

test('sitemap covers canonical content and non-content files stay out of search results', async ({ request, page }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const urls = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  expect(urls.sort()).toEqual(routes.map(route => `${origin}${route}`).sort());
  expect(new Set(urls).size).toBe(routes.length);
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
  expect(robots).toContain('Allow: /');
  for (const path of ['/logo-refinements.html', '/licenses/illustrations.json', '/licenses/photography-sources.md']) {
    const asset = await request.get(path);
    expect(asset.status(), path).toBe(200);
    expect(asset.headers()['x-robots-tag'], path).toContain('noindex');
  }
  const missing = await page.goto('/not-a-real-page');
  expect(missing?.status()).toBe(404);
  await expect(page).toHaveTitle('Page not found | RootedRibbons');
  expect(await page.locator('meta[name="robots"]').evaluateAll(elements => elements.map(element => element.getAttribute('content')))).toContainEqual(expect.stringContaining('noindex'));
});

test('internal links and section targets resolve across every public page', async ({ page }) => {
  const ids = new Map<string, Set<string>>();
  const links: { source: string; path: string; hash: string }[] = [];
  for (const route of routes) {
    await page.goto(route);
    ids.set(route, new Set(await page.locator('[id]').evaluateAll(elements => elements.map(element => element.id))));
    const local = await page.locator('a[href]').evaluateAll(elements => elements.flatMap(element => {
      const url = new URL((element as HTMLAnchorElement).href);
      return url.origin === location.origin ? [{ path: url.pathname, hash: url.hash }] : [];
    }));
    links.push(...local.map(link => ({ source: route, ...link })));
  }
  for (const link of links) {
    expect(ids.has(link.path), `${link.source} links to ${link.path}`).toBe(true);
    if (link.hash && link.hash !== '#top') {
      expect(ids.get(link.path)!.has(decodeURIComponent(link.hash.slice(1))), `${link.source} links to ${link.path}${link.hash}`).toBe(true);
    }
  }
});

test('external links have a visible new-tab indicator and an accessible announcement', async ({ page }) => {
  await page.goto('/our-why');
  const links = page.locator('a[href^="https://"]');
  expect(await links.count()).toBeGreaterThan(0);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link.locator('svg[data-icon="arrow-square-out"]')).toHaveAttribute('aria-hidden', 'true');
    await expect(link.locator('.sr-only')).toHaveText('(opens in a new tab)');
  }
});
