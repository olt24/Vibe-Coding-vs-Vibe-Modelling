import { expect, test } from '@playwright/test';

const views = [
  { id: 'dashboard', path: '/dashboard', title: 'Dashboard' },
  { id: 'monitoring', path: '/monitoring', title: 'Monitoring' },
  { id: 'monitoring-flow', path: '/monitoring/flow', title: 'Machine Flow' },
  { id: 'simulation', path: '/simulation', title: 'Simulation' },
  { id: 'simulation-comparison', path: '/simulation/comparison', title: 'Simulation Comparison' },
  { id: 'scheduling', path: '/scheduling', title: 'Scheduling' },
  { id: 'scheduling-time-planning', path: '/scheduling/time-planning', title: 'Time Planning' },
];

test('root lands on /monitoring', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/monitoring$/);
  await expect(page.getByTestId('view-title')).toHaveText('Monitoring');
});

test('unknown path lands on /monitoring', async ({ page }) => {
  await page.goto('/does/not/exist');
  await expect(page).toHaveURL(/\/monitoring$/);
});

test('every view is reachable from every view', async ({ page }) => {
  for (const from of views) {
    for (const to of views) {
      await page.goto(from.path);
      await expect(page.getByTestId('view-title')).toHaveText(from.title);
      await page.getByTestId('nav-' + to.id).click();
      await expect(page).toHaveURL(new RegExp(to.path.replace(/\//g, '\\/') + '$'));
      await expect(page.getByTestId('view-title')).toHaveText(to.title);
    }
  }
});

test('API is proxied to the backend', async ({ request }) => {
  const res = await request.get('/api/stats');
  expect(res.ok()).toBeTruthy();
});
