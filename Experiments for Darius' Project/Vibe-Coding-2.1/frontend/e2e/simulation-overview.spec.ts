import { expect, Page, test } from '@playwright/test';

async function openOverview(page: Page): Promise<void> {
  await page.goto('/simulation');
  // The suggested name appears once the runs have been loaded.
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue(/^Simulation \d+$/);
}

test('starts the AC-5 run from the form and sees it finish without a reload', async ({ page }) => {
  await openOverview(page);
  // The marker is lost if the page is ever loaded again.
  await page.evaluate(() => Object.assign(window, { loadedOnce: true }));
  // Tests do not assume an empty database, so the run gets a name of its own.
  const name = `AC-5 ${Date.now()}`;

  await page.getByLabel('Name', { exact: true }).fill(name);
  await page.locator('mat-select[name="simulationSpeed"]').click();
  await page.getByRole('option', { name: '100 ×', exact: true }).click();
  await page.getByLabel('Full run').check();
  await page.getByRole('button', { name: 'Start run' }).click();

  const row = page.locator('tbody tr', { hasText: name });
  await expect(row.locator('[data-cell="status"]')).toHaveText('finished', { timeout: 10_000 });
  await expect(row.locator('[data-cell="consumption"]')).toHaveText('144');
  await expect(row.locator('[data-cell="machines"]')).toHaveText('6');
  await expect(row.locator('[data-cell="mode"]')).toHaveText('full');
  await expect(page.locator('tbody tr').first(), 'newest first').toContainText(name);
  await expect(page.getByLabel('Name', { exact: true }), 'an own name stays').toHaveValue(name);
  expect(await page.evaluate(() => 'loadedOnce' in window)).toBe(true);
});

test('shows the estimated times of the two AC-11 setups while editing', async ({ page }) => {
  await openOverview(page);
  const estimate = page.locator('[data-field="estimate"]');
  await expect(estimate).toHaveCount(0);

  await page.getByLabel('Full run').check();
  await expect(page.locator('[data-field="plant"]')).toHaveText('89 s (1 min 29 s)');
  await expect(page.locator('[data-field="real"]')).toHaveText('89 s (1 min 29 s)');

  await page.getByLabel('Partial run').check();
  await page.locator('mat-checkbox[data-slot="multiProcessing"]').click();
  await page.getByLabel('Red workpieces').fill('10');
  await page.getByLabel('Blue workpieces').fill('10');
  await page.getByLabel('Error chance (%)').fill('10');
  await page.getByLabel('Recovery time (s)').fill('10');
  await page.locator('mat-select[name="packageOrder"]').click();
  await page.getByRole('option', { name: 'RANDOM', exact: true }).click();
  await expect(page.getByRole('option')).toHaveCount(0);
  await page.locator('mat-select[name="simulationSpeed"]').click();
  await page.getByRole('option', { name: '100 ×', exact: true }).click();
  await expect(page.getByRole('option')).toHaveCount(0);
  await expect(page.locator('[data-field="plant"]')).toHaveText('420 s (7 min)');
  await expect(page.locator('[data-field="real"]')).toHaveText('4.2 s');
  await expect(page.locator('[data-field="long"]')).toHaveCount(0);

  await page.locator('mat-select[name="simulationSpeed"]').click();
  await page.getByRole('option', { name: '1 ×', exact: true }).click();
  await expect(page.getByRole('option')).toHaveCount(0);
  // At speed 1 the same run takes 420 s: no flag yet, but with 20 more workpieces 840 s.
  await expect(page.locator('[data-field="real"]')).toHaveText('420 s (7 min)');
  await expect(page.locator('[data-field="long"]')).toHaveCount(0);
  await page.getByLabel('Red workpieces').fill('30');
  await expect(page.locator('[data-field="long"]')).toContainText('more than 10 minutes');
  await page.getByLabel('Red workpieces').fill('0');
  await page.getByLabel('Blue workpieces').fill('0');
  await expect(estimate).toHaveCount(0);
});

test('refuses a blank name with a message and creates no run', async ({ page, request }) => {
  await openOverview(page);
  const count = async () => ((await (await request.get('/api/simulations')).json()) as unknown[]).length;
  const before = await count();

  await page.getByLabel('Name', { exact: true }).fill('   ');
  await page.getByLabel('Full run').check();
  await page.getByRole('button', { name: 'Start run' }).click();

  await expect(page.getByRole('alert')).toContainText('name');
  // Long enough for a request to have arrived, had one been sent.
  await page.waitForTimeout(500);
  expect(await count()).toBe(before);
});

test('shows a run started elsewhere', async ({ page, request }) => {
  await openOverview(page);
  const name = `elsewhere ${Date.now()}`;

  await request.post('/api/simulations', { data: { simulationName: name, machineKeys: 'highBay', simulationSpeed: 10000 } });

  const row = page.locator('tbody tr', { hasText: name });
  await expect(row.locator('[data-cell="status"]')).toHaveText('finished');
  await expect(row.locator('[data-cell="mode"]')).toHaveText('partial');
});
