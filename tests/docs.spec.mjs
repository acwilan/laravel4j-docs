import {expect, test} from '@playwright/test';

test('opens a guide from the grouped sidebar', async ({page, isMobile}) => {
  await page.goto('./');
  await expect(page.getByRole('heading', {name: 'Laravel4j documentation'})).toBeVisible();

  if (isMobile) {
    await page.getByRole('button', {name: 'Toggle navigation bar'}).click();
  }

  await page.getByRole('button', {name: 'HTTP fundamentals'}).click();
  await page.getByRole('link', {name: 'Routing', exact: true}).first().click();
  await expect(page).toHaveURL(/\/laravel4j-docs\/routing\/$/);
  await expect(page.getByRole('heading', {name: 'Routing', exact: true})).toBeVisible();
});

test('jumps to a section using the page contents', async ({page, isMobile}) => {
  await page.goto('./routing/');

  if (isMobile) {
    await page.getByRole('button', {name: 'On this page'}).click();
  }

  await page.getByRole('link', {name: 'Organize routes', exact: true}).filter({visible: true}).click();
  await expect(page).toHaveURL(/#organize-routes$/);
  await expect(page.getByRole('heading', {name: 'Organize routes'})).toBeInViewport();
});

test('searches the built site without external requests', async ({page}) => {
  const externalRequests = [];
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === 'http://127.0.0.1:4173') {
      await route.continue();
    } else {
      externalRequests.push(url.href);
      await route.abort();
    }
  });

  await page.goto('./');
  await page.getByLabel('Search', {exact: true}).click();
  await page.getByRole('combobox', {name: 'Search'}).fill('middleware');
  await page.getByRole('option').filter({hasText: 'Middleware'}).first().click();
  await expect(page).toHaveURL(/\/laravel4j-docs\/middleware\//);
  expect(externalRequests).toEqual([]);
});

test('links to samples and serves the Java API fixture under the site root', async ({page, isMobile}) => {
  await page.goto('./');

  if (isMobile) {
    await page.getByRole('button', {name: 'Toggle navigation bar'}).click();
    await page.getByRole('button', {name: /back to main menu/i}).click();
  }

  await expect(page.getByRole('link', {name: 'Samples'})).toHaveAttribute(
    'href', 'https://github.com/acwilan/laravel4j-samples',
  );
  const api = page.getByRole('link', {name: 'Java API'});
  await expect(api).toHaveAttribute('href', '/laravel4j-docs/api/');
  await api.click();
  await expect(page.getByRole('heading', {name: 'Java API fixture'})).toBeVisible();
});

test('opens the application search guide at its own route', async ({page}) => {
  await page.goto('./');
  await page.getByRole('link', {name: 'search indexes', exact: true}).click();
  await expect(page).toHaveURL(/\/laravel4j-docs\/search-indexing\/$/);
  await expect(page.getByRole('heading', {name: 'Search and indexing', exact: true})).toBeVisible();
});
