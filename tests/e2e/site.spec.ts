import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/our-why', '/our-work', '/get-involved', '/stories', '/privacy', '/stories/why-the-first-days-matter', '/stories/safer-sleep-and-sids', '/stories/bringing-essentials-closer'];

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
    expect(title).not.toContain('\u2014');
    await expect(page.locator('body')).not.toContainText('\u2014');
    await expect(page.locator('body')).not.toContainText(/pilot in preparation|preparing (?:our first|the|a Nigeria) pilot|formal CAC registration|not accepting financial donations|not yet (?:reported|measured)|not a beneficiary case study/i);
    await expect(page.locator('body')).not.toContainText(/₦|F&F|Wigmore|100–200|the numbers\s*behind the care|this tool does not take payments|no hospital IDs are collected/i);
    await expect(page.locator('.calculator, .budget-section, .status-label')).toHaveCount(0);
    await expect(page.locator('a[href*="#costs"], a[href*="the-numbers-behind-the-care"]')).toHaveCount(0);
    await expect(page.locator('a[href^="/our-work/"]')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Explore programme' })).toHaveCount(0);
    await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content', /not currently open|not accepting financial donations|in preparation/i);
    expect(title).toContain('RootedRibbons');
    expect(titles.has(title), `Duplicate page title: ${title}`).toBe(false);
    titles.add(title);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow: ${route}`).toBe(true);
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('homepage introduces the mission and values with concise work and involvement previews', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'No parent should have to choose between the essentials.' })).toBeVisible();
  await expect(page.getByText('Every beginning matters.', { exact: true })).toBeVisible();
  await expect(page.getByText('A gift, without judgement.', { exact: true })).toBeVisible();
  await expect(page.locator('#about')).toContainText('gift everyday essentials and offer clear information');
  await expect(page.locator('#about').getByRole('link', { name: 'Our why & mission' })).toHaveAttribute('href', '/our-why');
  await expect(page.locator('.home-community a')).toHaveCount(0);
  await expect(page.locator('.pilot-preview')).toContainText('The first days with a newborn are busy enough without worrying where the basics will come from.');
  await expect(page.locator('.hero-documentary img')).toHaveAttribute('alt', 'A mother smiles as her baby crawls on a woven rug, with nappies, wipes, and a care bag nearby in a sunlit home.');
  await expect(page.locator('.pilot-preview img')).toHaveAttribute('alt', 'A mother carrying her baby on her back hands a soft care bag to a smiling health worker at a clinic desk.');
  await expect(page.locator('.care-feature img')).toHaveAttribute('alt', 'A mother smiles over the wooden rail of a cot where her baby rests, with a mosquito net draped around the cot.');
  await expect(page.locator('.pilot-steps, .editorial-card:not(.story-card), .calculator')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'It takes a community.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Find your way to help' })).toHaveAttribute('href', '/get-involved');
  await expect(page.locator('.home-involvement img')).toHaveAttribute('alt', 'A mother in a navy dress cradles her newborn on a patterned bed, with nappies, wipes, baby clothes, and a care bag nearby.');
  await expect(page.locator('.home-involvement [data-image-kind="illustration"]')).toHaveCount(1);
  await expect(page.locator('.home-involvement figcaption')).toHaveCount(0);
  await expect(page.locator('main a svg[data-icon^="arrow-"], main button svg[data-icon^="arrow-"]')).toHaveCount(0);
  await expect(page.locator('.footer-credit')).toContainText('Juliet Edjere');
  await expect(page.locator('.footer-credit')).toHaveAttribute('href', 'https://julietedjere.com/');
});

test('Our work explains everyday essentials and community care while Get involved offers practical actions', async ({ page }) => {
  await page.goto('/our-work');
  await expect(page.locator('#essentials')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Care begins with mum.' })).toBeVisible();
  await expect(page.locator('.pregnancy-feature img')).toHaveAttribute('alt', 'A health worker checks a pregnant woman’s blood pressure at a clinic desk while other women wait in the antenatal room.');
  await expect(page.locator('.pregnancy-feature [data-image-kind="illustration"]')).toHaveCount(1);
  await expect(page.locator('.pregnancy-feature figcaption')).toHaveCount(0);
  await expect(page.locator('#approach')).toContainText('Care, closer');
  await expect(page.locator('#approach').getByRole('link', { name: 'Help bring care closer' })).toHaveAttribute('href', '/get-involved#host-pop-up');
  await expect(page.locator('#approach')).toContainText('Care should be easy to find');
  await expect(page.locator('#essentials')).not.toContainText(/razor blades|chlorhexidine|surgical gloves|medicated soap/i);
  for (const category of ['Maternal care', 'Baby hygiene', 'Baby clothing', 'Practical support']) {
    await expect(page.locator('#essentials').getByRole('heading', { name: category, exact: true })).toBeVisible();
  }
  await expect(page.locator('#costs, #budget, .calculator')).toHaveCount(0);
  await page.goto('/get-involved');
  await expect(page.locator('#impact')).toContainText('Care with');
  for (const principle of ['With respect.', 'Chosen with care.', 'Community first']) {
    await expect(page.locator('#impact')).toContainText(principle);
  }
  await expect(page.locator('.impact-photo')).toHaveCount(3);
  await expect(page.locator('.impact-photo').last().locator('img')).toHaveAttribute('alt', 'A mother and an older woman share a quiet moment with a baby at home.');
  await expect(page.locator('.page-hero-card .hero-documentary[data-image-kind="illustration"]')).toHaveCount(1);
  await expect(page.locator('.page-hero-card .hero-documentary img')).toHaveAttribute('alt', 'A mother in a patterned navy outfit breastfeeds her baby on a bed, with a soft blanket and everyday baby essentials nearby.');
  await expect(page.locator('#volunteer [data-image-kind="illustration"]')).toHaveCount(1);
  await expect(page.locator('#volunteer img')).toHaveAttribute('alt', 'Hands gently fold a small baby outfit beside a green tote bag.');
  await expect(page.locator('#partner [data-image-kind="illustration"]')).toHaveCount(1);
  await expect(page.locator('.involvement-list article')).toHaveCount(4);
  await expect(page.locator('#partner').getByRole('heading')).toHaveText('Partner with us.');
  await expect(page.locator('#host-pop-up').getByRole('heading')).toHaveText('Help in your city.');
  await expect(page.locator('#host-pop-up')).toContainText('community session');
  await expect(page.locator('#partner img').last()).toHaveAttribute('alt', 'Pregnant women sit and stand in a sunlit antenatal waiting room while health workers assist at a desk.');
  await expect(page.locator('#partner figcaption')).toHaveCount(0);
  await expect(page.locator('.page-hero-card figcaption, #volunteer figcaption')).toHaveCount(0);
  for (const id of ['volunteer', 'partner', 'supplies', 'host-pop-up']) {
    await expect(page.locator(`#${id}`).getByRole('button', { name: /Enquire|Discuss|Suggest/ })).toHaveAttribute('aria-haspopup', 'dialog');
    await expect(page.locator(`#${id} img`)).toHaveCount(1);
  }
  await expect(page.locator('.calculator, .pilot-steps, .closing')).toHaveCount(0);
  await expect(page.locator('#supplies button')).toHaveCount(1);
  await page.goto('/our-work');
  await page.locator('.page-hero-panel').getByRole('link', { name: 'Explore the essentials' }).click();
  await expect(page).toHaveURL(/\/our-work#essentials$/);
  await expect(page.locator('#essentials')).toBeInViewport();
});

test('our why gives dated national estimates, maternal support context, and primary sources', async ({ page }) => {
  await page.goto('/our-why#why');
  const why = page.locator('#why');
  await expect(why.getByRole('heading', { name: 'The first days deserve more care.' })).toBeVisible();
  await expect(why.locator('.why-stat')).toHaveCount(3);
  await expect(why.locator('.why-stat').nth(0)).toContainText('993');
  await expect(why.locator('.why-stat').nth(0)).toContainText('per 100,000 live births');
  await expect(why.locator('.why-stat').nth(0)).toContainText('2023');
  await expect(why.locator('.why-stat').nth(1)).toContainText('39');
  await expect(why.locator('.why-stat').nth(1)).toContainText('per 1,000 live births');
  await expect(why.locator('.why-stat').nth(1)).toContainText('2024');
  await expect(why).toContainText('physical recovery');
  await expect(why).toContainText('mental health');
  await expect(why).toContainText('skilled maternity and newborn care');
  const sources = page.locator('.research-section');
  await sources.locator('.research-sources summary').click();
  await expect(sources.locator('.research-source-body li')).toHaveCount(8);
  await expect(sources.getByRole('link', { name: 'Nigeria: maternal mortality ratio, modelled estimate' })).toHaveAttribute('href', 'https://data.worldbank.org/indicator/SH.STA.MMRT?locations=NG');
  await expect(sources.locator('time')).toHaveAttribute('datetime', '2026-10-24');
});

test('safer-sleep guidance is sourced and available alongside practical care information', async ({ page }) => {
  await page.goto('/our-why');
  await expect(page.locator('.why-care-grid')).toContainText('sudden infant death syndrome (SIDS)');
  await expect(page.getByRole('link', { name: 'Read the safer-sleep guidance.' })).toHaveAttribute('href', 'https://safetosleep.nichd.nih.gov/reduce-risk/reduce');
  await page.goto('/stories/safer-sleep-and-sids');
  const section = page.locator('.editorial-body section').filter({ has: page.getByRole('heading', { name: 'The core routine: back, firm, flat, and clear.' }) });
  await expect(section.getByRole('listitem')).toHaveCount(4);
  await expect(section).toContainText('covered only with a fitted sheet');
  await expect(section).toContainText('Keep pillows, loose blankets, toys, and other soft items out');
  await expect(section.getByRole('link', { name: 'Safer sleep: ways to reduce a baby’s risk' })).toHaveAttribute('href', 'https://safetosleep.nichd.nih.gov/reduce-risk/reduce');
  await expect(page.locator('.editorial-body')).toContainText('No product can make that promise.');
  await expect(page.locator('.closing a')).toHaveAttribute('target', '_blank');
});

test('the dedicated mission page keeps the purpose central and explains the personal roots of the idea', async ({ page, request }) => {
  await page.goto('/our-why');
  await expect(page.locator('#mission')).toContainText('maternal and baby essentials');
  await expect(page.locator('#mission')).toContainText('OUR VISION');
  await expect(page.locator('.mission-beliefs')).toContainText('No family’s story is shared without permission');
  await expect(page.locator('#roots').getByRole('heading', { name: 'It started with a question.' })).toBeVisible();
  await expect(page.locator('#roots')).toContainText('no family should have to start without the basics');
  await expect(page.locator('#roots')).toContainText('long-held wish to help children');
  await expect(page.locator('#roots')).not.toContainText(/founder|founded by|planning notes/i);
  await expect(page.locator('#roots')).toContainText('Becoming a mother');
  await expect(page.locator('#roots')).not.toContainText(/founded in 2015|founded in 2019|established in 2019|postpartum depression|business strategies|WORK!|\.docx/i);
  await expect(page.locator('#roots').getByRole('link', { name: 'Juliet Edjere' })).toHaveAttribute('href', 'https://julietedjere.com/');
  await expect(page.locator('#main-navigation a[href="/our-why"]')).toHaveAttribute('aria-current', 'page');
  expect(await (await request.get('/sitemap.xml')).text()).toContain('https://rootedribbons.com/our-why');
  await page.goto('/our-work');
  await expect(page.locator('#why, #mission, #roots')).toHaveCount(0);
  await expect(page.locator('#essentials')).toHaveCount(1);
});

test('approved logo, matching favicons, and soft buttons are present', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('.site-header .brand-logo')).toHaveAttribute('src', '/brand/rooted-ribbons-green.svg');
  await expect(page.locator('.site-footer .brand-logo')).toHaveAttribute('src', '/brand/rooted-ribbons-green.svg');
  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', '/brand/favicon.svg');
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', '/brand/apple-touch-icon.png');
  const radius = await page.getByRole('link', { name: 'Support a new mother' }).evaluate(element => parseFloat(getComputedStyle(element).borderRadius));
  expect(radius).toBeGreaterThan(20);
  for (const path of ['/brand/rooted-ribbons-green.svg', '/brand/rooted-ribbons-green.png', '/brand/favicon.svg', '/brand/apple-touch-icon.png']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('all pages remain responsive with the new branding and tablet navigation', async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1100, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} at ${width}px`).toBe(true);
      await expect(page.locator('.site-header .brand-logo')).toBeVisible();
      expect(await page.locator('main .hero-stage, main .page-hero-split, main .page-hero-panel').first().evaluate(element => element.getBoundingClientRect().top), `${route}: hero starts at the top`).toBe(0);
      const headerBottom = await page.locator('.site-header').evaluate(element => element.getBoundingClientRect().bottom);
      expect(await page.locator('h1').evaluate(element => element.getBoundingClientRect().top), `${route}: heading clears floating header`).toBeGreaterThan(headerBottom);
      if (route === '/our-work') {
        const image = await page.locator('.page-hero-panel img').evaluate(element => {
          const rect = element.getBoundingClientRect();
          return { top: rect.top, ratio: rect.width / rect.height, originalRatio: Number(element.getAttribute('width')) / Number(element.getAttribute('height')) };
        });
        expect(image.top, 'Care-pack image clears floating header').toBeGreaterThan(headerBottom + 12);
        expect(image.ratio, 'Care-pack image keeps its full composition').toBeCloseTo(image.originalRatio, 2);
      }
      if (width < 1100) await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible();
      else await expect(page.locator('#main-navigation')).toBeVisible();
    }
  }
});

test('removed programme URLs return 404 without redirects and stay out of the sitemap', async ({ request }) => {
  const removed = [
    '/our-work/first-steps-care-packs',
    '/our-work/community-care-stations',
    '/our-work/lasting-community-support',
    '/stories/building-a-care-station',
  ];
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const source of removed) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status()).toBe(404);
    expect(response.headers().location).toBeUndefined();
    expect(sitemap).not.toContain(`https://rootedribbons.com${source}`);
  }
});

test('About is removed while Home introduces the dedicated mission page', async ({ page, request }) => {
  const response = await request.get('/about', { maxRedirects: 0 });
  expect(response.status()).toBe(404);
  expect(response.headers().location).toBeUndefined();
  await page.goto('/#about');
  await expect(page).toHaveURL(/\/#about$/);
  await expect(page.locator('#about')).toBeInViewport();
  await expect(page.getByRole('link', { name: 'About', exact: true })).toHaveCount(0);
  const sitemap = await request.get('/sitemap.xml');
  expect(await sitemap.text()).not.toContain('https://rootedribbons.com/about');
});

test('editorial images are Nigeria-only, load correctly, and each have one public placement', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const sources = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    const images = await page.locator('main img').evaluateAll(async elements => Promise.all(elements.map(async element => {
      const image = element as HTMLImageElement;
      image.loading = 'eager';
      await image.decode();
      const url = new URL(image.currentSrc, location.origin);
      const caption = image.closest('figure')?.querySelector('figcaption');
      const frame = image.closest('figure');
      return { src: url.searchParams.get('url') || url.pathname, alt: image.alt, width: image.naturalWidth, caption: caption?.textContent, links: caption?.querySelectorAll('a').length, kind: frame?.getAttribute('data-image-kind'), country: frame?.getAttribute('data-country') };
    })));
    await expect(page.locator('main')).not.toContainText(/Ethiopia|Malawi|Kenya|Philippines/);
    for (const image of images) {
      expect(image.width, route).toBeGreaterThan(0);
      expect(image.alt).not.toBe('');
      expect(image.src).toMatch(/^\/media\/(?:nigeria-.+|who-nigeria-mother-newborn)\.jpg$/);
      expect(sources.has(image.src), `Repeated image ${image.src} on ${route}`).toBe(false);
      if (image.kind === 'illustration') {
        expect(image.caption).toBeUndefined();
      } else {
        expect(image.country).toBe('Nigeria');
        expect(image.caption).toMatch(/CC BY|Public domain/);
        expect(image.links).toBe(2);
      }
      sources.add(image.src);
    }
    await expect(page.getByText('Image placeholder · Photography to follow', { exact: true })).toHaveCount(0);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const mobileSource = await page.locator('.hero-documentary img').evaluate(async element => {
    const image = element as HTMLImageElement;
    await image.decode();
    const url = new URL(image.currentSrc, location.origin);
    return url.searchParams.get('url') || url.pathname;
  });
  expect(mobileSource).toBe('/media/nigeria-care-at-home-illustration.jpg');
  sources.add(mobileSource);
  expect(sources.size).toBe(31);
  for (const filename of ['nigeria-newborn-celebration.jpg', 'nigeria-abuja-mother-baby.jpg', 'nigeria-bedside-cot-illustration.jpg', 'Gemini_Generated_Image_wopiftwopiftwopi.jpeg']) {
    expect((await page.request.get(`/media/${filename}`)).status()).toBe(404);
  }
  await page.goto('/stories/bringing-essentials-closer');
  await expect(page.locator('.hero-documentary img')).toHaveAttribute('alt', 'Expectant parents wait in a bright maternity clinic while a health worker speaks with a pregnant woman.');
  await expect(page.locator('.story-body-photo')).toHaveCount(1);
  expect((await page.request.get('/media/nigeria-grandmother-newborn.jpg')).status()).toBe(404);
  await page.goto('/stories/why-the-first-days-matter');
  await expect(page.locator('.hero-documentary img')).toHaveAttribute('alt', 'A mother in a warm brown dress cradles her newborn beside a sunlit window.');
  await expect(page.locator('.story-body-photo')).toHaveCount(2);
  await expect(page.locator('.story-body-photo img').nth(0)).toHaveAttribute('src', /nigeria-pregnancy-veranda-illustration/);
  await page.goto('/stories');
  await expect(page.locator('.closing')).toContainText('The next story');
  await expect(page.locator('.closing img')).toHaveAttribute('src', /nigeria-care-planning-illustration/);
  await page.goto('/logo-refinements.html');
  await expect(page.locator('img[src^="/media/"]')).toHaveCount(0);
});

test('Our why centres warm baby and Nigerian family illustrations', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/our-why');
    const photographs = page.locator('main .photo-frame');
    await expect(photographs).toHaveCount(6);
    await expect(page.locator('main img')).toHaveCount(6);
    await expect(page.locator('#roots img')).toHaveAttribute('src', /nigeria-mother-newborn-illustration/);
    await expect(page.locator('.mission-mosaic .photo-frame').first()).toHaveAttribute('data-image-kind', 'illustration');
    await expect(page.locator('.mission-mosaic .photo-frame').first().locator('img')).toHaveAttribute('alt', 'A swaddled newborn rests beneath a pop-up mosquito net on a bed in a lived-in bedroom.');
    await expect(page.locator('.mission-mosaic .photo-frame').first().locator('figcaption')).toHaveCount(0);
    await expect(page.locator('.page-hero-split img')).toHaveAttribute('alt', 'A laughing baby in a beige top is held close by a caregiver in a sunlit room.');
    await expect(page.locator('.mission-mosaic .photo-frame').last()).toHaveAttribute('data-image-kind', 'illustration');
    await expect(page.locator('.mission-mosaic .photo-frame').last().locator('img')).toHaveAttribute('alt', 'A woman carries a sleeping baby on her back in a patterned wrap along a sunlit market street.');
    await expect(page.locator('.research-photo img')).toHaveAttribute('alt', 'Parents sit and stand beside newborns in incubators and bassinets while health workers provide care in a sunlit ward.');
    await expect(page.locator('.mission-mosaic figcaption, .research-photo figcaption')).toHaveCount(0);
    const goals = page.locator('.sdg-grid');
    for (const goal of ['Good Health and Well-being', 'No Poverty', 'Reduced Inequalities', 'Partnerships for the Goals']) {
      await expect(goals.getByRole('heading', { name: goal })).toBeVisible();
    }
    const primaryGoal = page.locator('.sdg-goal').first();
    await expect(primaryGoal.locator('.sdg-goal-body')).toBeHidden();
    await primaryGoal.locator('summary').click();
    await expect(primaryGoal.locator('.sdg-goal-body')).toBeVisible();
    await expect(page.locator('.closing img')).toHaveCount(1);
    await expect(page.locator('.closing img')).toHaveAttribute('alt', 'A baby in a soft golden outfit crawls on a woven rug while their mother smiles beside them.');
    await expect(page.locator('.research-section')).toContainText('Read the research & sources');
    expect(await page.evaluate(() => {
      const closing = document.querySelector('.closing');
      const research = document.querySelector('.research-section');
      return !!closing && !!research && !!(closing.compareDocumentPosition(research) & Node.DOCUMENT_POSITION_FOLLOWING);
    })).toBe(true);
    await expect(page.locator('.why-care-grid img')).toHaveCount(0);
    await expect(page.locator('main')).not.toContainText(/Ethiopia|Malawi|Kenya|Philippines/);
    for (const photograph of await photographs.filter({ has: page.locator('figcaption') }).all()) {
      await expect(photograph.locator('figcaption')).toContainText('©');
      await expect(photograph.locator('figcaption a')).toHaveCount(2);
      await expect(photograph.locator('figcaption a[href^="https://creativecommons.org/licenses/"]')).toHaveCount(1);
    }
    const images = await page.locator('main img').evaluateAll(async elements => Promise.all(elements.map(async element => {
      const image = element as HTMLImageElement;
      image.loading = 'eager';
      await image.decode();
      const url = new URL(image.currentSrc, location.origin);
      return { src: url.searchParams.get('url') || url.pathname, width: image.clientWidth, height: image.clientHeight, ratio: Number(image.getAttribute('width')) / Number(image.getAttribute('height')) };
    })));
    expect(new Set(images.map(image => image.src)).size).toBe(6);
    for (const image of images) {
      expect(image.src).toMatch(/^\/media\/nigeria-.+\.jpg$/);
      expect(image.width).toBeGreaterThan(0);
    }
  }
});

test('Our work uses four distinct illustrations and rejected imagery is absent sitewide', async ({ page }) => {
  await page.goto('/our-work');
  await expect(page.locator('main .photo-frame')).toHaveCount(4);
  await expect(page.locator('main .photo-frame[data-image-kind="illustration"]')).toHaveCount(4);
  await expect(page.locator('.closing img')).toHaveAttribute('src', /nigeria-expectant-mother-illustration/);
  await expect(page.locator('#approach img')).toHaveAttribute('alt', 'A baby in a cream bodysuit rests on a soft patterned blanket in warm window light.');
  expect((await page.request.get('/media/nigeria-community-planning-illustration.jpg')).status()).toBe(404);
  await expect(page.locator('main figcaption')).toHaveCount(0);
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('main')).not.toContainText(/mothers’ savings club|Njideka|laughing baby|baby playing on a mat/i);
    const imageSources = await page.locator('main img').evaluateAll(images => images.map(image => image.getAttribute('src') || ''));
    for (const source of imageSources) {
      expect(decodeURIComponent(source)).not.toMatch(/mothers-savings-club|midwife\.jpg|mother-laughing-baby|baby-on-mat|newborn-examination|who-nigeria|community-planning/);
    }
  }
});

test('peer cards align headings and descriptions on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const [route, grid] of [['/get-involved', '.impact-grid'], ['/stories', '.three-grid']]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const selector of ['h3', 'article > p, .editorial-card-copy > p:not(.eyebrow)']) {
      const positions = await page.locator(grid).locator(selector).evaluateAll(elements => elements.map(element => element.getBoundingClientRect().top));
      expect(positions).toHaveLength(3);
      expect(Math.max(...positions) - Math.min(...positions), `${route}: ${selector}`).toBeLessThan(2);
    }
  }
});

test('contact popup reveals and copies the email only after a click', async ({ page, request, context }) => {
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    expect(html).not.toContain('info@rootedribbons.com');
    expect(html).not.toContain('mailto:');
  }
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/get-involved');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  const trigger = page.locator('#supplies').getByRole('button', { name: 'Discuss contributing essentials' });
  await trigger.click();
  await expect(page).toHaveURL('/get-involved');
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByLabel('Our email address')).toHaveValue('info@rootedribbons.com');
  await expect(page.getByRole('link', { name: 'Open email app' })).toHaveAttribute('href', 'mailto:info@rootedribbons.com');
  await page.getByRole('button', { name: 'Copy address' }).click();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('info@rootedribbons.com');
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(page.getByLabel('Our email address')).toHaveCount(0);
});

test('privacy requests open contact details without leaving the policy', async ({ page }) => {
  await page.goto('/privacy');
  await expect(page).toHaveTitle('Privacy Policy | RootedRibbons');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacy policy.');
  const regulator = page.getByRole('link', { name: /Nigeria Data Protection Commission/ });
  await expect(regulator).toHaveAttribute('href', 'https://ndpc.gov.ng/');
  const contact = page.getByRole('button', { name: 'Contact us about privacy' });
  await contact.click();
  await expect(page).toHaveURL('/privacy');
  await expect(page.getByLabel('Our email address')).toHaveValue('info@rootedribbons.com');
  await page.keyboard.press('Escape');
  await expect(contact).toBeFocused();
});

test('contact popup supports mobile navigation, focus containment, and dismissal', async ({ page }, testInfo) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    if (width < 1100) await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.locator('#main-navigation').getByRole('button', { name: 'Lend a hand' }).click();
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    await expect(modal.getByRole('button', { name: 'Close contact' })).toBeFocused();
    for (let i = 0; i < 7; i++) {
      await page.keyboard.press('Tab');
      expect(await modal.evaluate(element => element.contains(document.activeElement))).toBe(true);
    }
    expect(await modal.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`contact-popup-${width}.png`) });
    await page.keyboard.press('Escape');
    await expect(width < 1100 ? page.getByRole('button', { name: 'Open navigation' }) : page.locator('.nav-contact')).toBeFocused();
    await page.locator('footer').getByRole('button', { name: 'Contact', exact: true }).click();
    await modal.getByRole('button', { name: 'Close contact' }).click();
    await expect(modal).not.toBeVisible();
    await page.locator('footer').getByRole('button', { name: 'Contact', exact: true }).click();
    await page.mouse.click(4, 4);
    await expect(modal).not.toBeVisible();
  }
  await page.goto('/stories/bringing-essentials-closer');
  await expect(page.locator('.editorial-body')).toContainText('local community sessions');
  await page.getByRole('button', { name: 'Discuss hosting a session' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('research articles replace repetitive explainers and retain distinct evidence and actions', async ({ page, request }) => {
  const response = await request.get('/stories/the-numbers-behind-the-care', { maxRedirects: 0 });
  expect(response.status()).toBe(404);
  expect(response.headers().location).toBeUndefined();
  const sitemap = await request.get('/sitemap.xml');
  expect(await sitemap.text()).not.toContain('/stories/the-numbers-behind-the-care');
  for (const slug of ['a-little-bag-a-softer-beginning', 'the-care-in-every-detail']) {
    expect((await request.get(`/stories/${slug}`)).status()).toBe(404);
  }
  await page.goto('/stories/why-the-first-days-matter');
  await expect(page.getByRole('heading', { name: 'Why the first days matter.', exact: true })).toBeVisible();
  await expect(page.locator('.editorial-body')).toContainText('993 maternal deaths per 100,000 live births in 2023');
  await expect(page.locator('.editorial-body')).toContainText('39 deaths per 1,000 live births in 2024');
  await expect(page.locator('.article-layout aside time')).toHaveAttribute('datetime', '2026-10-24');
  await expect(page.locator('.story-body-photo img')).toHaveCount(2);
  await expect(page.locator('.story-body-photo img').last()).toHaveAttribute('src', /nigeria-everyday-supplies-detail-illustration/);
  await expect(page.locator('.story-body-photo[data-image-kind="illustration"]')).toHaveCount(2);
  await expect(page.locator('main figcaption')).toHaveCount(0);
  await expect(page.locator('.closing a')).toHaveAttribute('href', '/our-work#essentials');
  await page.goto('/get-involved#supplies');
  await page.locator('#supplies').getByRole('button', { name: 'Discuss contributing essentials' }).click();
  await expect(page).toHaveURL(/\/get-involved#supplies$/);
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('page navigation opens at the hero on mobile and desktop', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-scroll-behavior', 'smooth');
    for (const route of ['/our-work', '/get-involved', '/stories', '/our-why']) {
      if (width < 1100) await page.getByRole('button', { name: 'Open navigation' }).click();
      await page.locator(`#main-navigation a[href="${route}"]`).click();
      await expect(page).toHaveURL(route);
      // Allow any accidental smooth-scroll animation to finish before checking.
      await page.waitForTimeout(600);
      expect(await page.evaluate(() => window.scrollY), `${route} at ${width}px`).toBe(0);
    }
    await page.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' }));
    await page.locator('.site-header .brand').click();
    await expect(page).toHaveURL('/');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  }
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
  await page.locator('#main-navigation').getByRole('link', { name: 'What we do', exact: true }).click();
  await expect(page).toHaveURL(/\/our-work$/);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('essentials content remains readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3100/our-work');
  const pack = page.locator('.pack-card').first();
  await expect(pack).toContainText('maternity pads');
  await context.close();
});

test('retired and unknown URLs return 404 without redirects', async ({ request }) => {
  for (const path of ['/contact', '/donate', '/volunteer', '/programs', '/updates']) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
    expect(response.headers().location, path).toBeUndefined();
  }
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

for (const route of routes) {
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
    for (const route of ['/', '/our-work', '/get-involved']) {
      await page.goto(route);
      const icons = await page.locator('svg.icon').evaluateAll(elements => elements.filter(element => !element.closest('.footer-credit')).map(element => {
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
  test(`images have no AI disclaimer overlays at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('.media-label')).toHaveCount(0);
      await expect(page.getByText(/AI-generated conceptual imagery/i)).toHaveCount(0);
    }
  });
}
