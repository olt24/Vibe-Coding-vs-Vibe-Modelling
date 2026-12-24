import { expect, test } from '@playwright/test';

const views = [
  { path: '/dashboard', title: 'Dashboard' },
  { path: '/monitoring', title: 'Monitoring overview' },
  { path: '/monitoring/flow', title: 'Machine flow' },
  { path: '/simulation', title: 'Simulation overview' },
  { path: '/simulation/comparison', title: 'Simulation comparison' },
  { path: '/scheduling', title: 'Scheduling overview' },
  { path: '/scheduling/time-planning', title: 'Time planning' },
];

test('root lands on the monitoring overview', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/monitoring$/);
  await expect(page.locator('h1')).toHaveText('Monitoring overview');
});

test('unknown paths land on the monitoring overview', async ({ page }) => {
  await page.goto('/does/not/exist');
  await expect(page).toHaveURL(/\/monitoring$/);
});

test('every view reaches all seven views through the navigation', async ({ page }) => {
  for (const from of views) {
    await page.goto(from.path);
    await expect(page.locator('h1')).toHaveText(from.title);
    for (const to of views) {
      await page.locator(`nav a[href="${to.path}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${to.path}$`));
      await expect(page.locator('h1')).toHaveText(to.title);
      await expect(page.locator('nav a')).toHaveCount(7);
    }
  }
});

test('the backend answers through the proxy', async ({ request }) => {
  const response = await request.get('/api/stats');
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toHaveProperty('healthScore');
});
