import { expect, Page, test } from '@playwright/test';

const views = [
  { path: '/dashboard', title: 'Dashboard' },
  { path: '/monitoring', title: 'Monitoring overview' },
  { path: '/monitoring/flow', title: 'Machine flow' },
  { path: '/simulation', title: 'Simulation overview' },
  { path: '/simulation/comparison', title: 'Simulation comparison' },
  { path: '/scheduling', title: 'Scheduling overview' },
  { path: '/scheduling/time-planning', title: 'Time planning' }
];

async function expectView(page: Page, view: { path: string; title: string }): Promise<void> {
  await expect(page).toHaveURL(view.path);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(view.title);
}

function navigationLink(page: Page, path: string) {
  return page.getByRole('navigation').locator(`a[data-path="${path}"]`);
}

test('opens on the monitoring overview without a login', async ({ page }) => {
  await page.goto('/');

  await expectView(page, views[1]);
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
});

test('reaches all seven views from every view without reloading the page', async ({ page }) => {
  await page.goto('/');
  // The marker is lost if the page is ever loaded again.
  await page.evaluate(() => Object.assign(window, { loadedOnce: true }));

  for (const source of views) {
    for (const target of views) {
      await navigationLink(page, source.path).click();
      await expectView(page, source);
      await navigationLink(page, target.path).click();
      await expectView(page, target);
    }
  }

  expect(await page.evaluate(() => 'loadedOnce' in window)).toBe(true);
});

for (const view of views) {
  test(`opens ${view.path} directly`, async ({ page }) => {
    await page.goto(view.path);

    await expectView(page, view);
  });
}

test('leads an unknown path to the monitoring overview', async ({ page }) => {
  await page.goto('/no/such/view');

  await expectView(page, views[1]);
});
