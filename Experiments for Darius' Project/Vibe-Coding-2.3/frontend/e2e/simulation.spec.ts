import { expect, test } from '@playwright/test';

test('the acceptance run started from the form becomes finished with 144 Wh and 6 machines, without reload', async ({ page }) => {
  await page.goto('/simulation');
  await expect(page.getByTestId('run-form')).toBeVisible();
  const name = 'AC-5 ' + Date.now();
  await page.getByTestId('field-name').fill(name);
  await page.getByTestId('field-speed').selectOption({ label: '100' });
  await page.getByTestId('mode-full').check();
  await page.getByTestId('start-button').click();

  const row = page.getByTestId('run-row').filter({ hasText: name });
  await expect(row).toHaveCount(1);
  await expect(row.getByTestId('run-status')).toHaveText('finished', { timeout: 15000 });
  await expect(row.getByTestId('run-consumption')).toHaveText('144');
  await expect(row.getByTestId('run-machines')).toHaveText('6');
  await expect(row.getByTestId('run-mode')).toHaveText('full');
  await expect(page.getByTestId('form-message')).toHaveCount(0);
});

test('a blank name shows a message and adds no run', async ({ page }) => {
  await page.goto('/simulation');
  await expect(page.getByTestId('run-form')).toBeVisible();
  await page.waitForTimeout(500); // the first snapshot has arrived
  const before = await page.getByTestId('run-row').count();
  await page.getByTestId('field-name').fill('   ');
  await page.getByTestId('mode-full').check();
  await page.getByTestId('start-button').click();
  await expect(page.getByTestId('form-message')).toContainText('name');
  await page.waitForTimeout(500);
  await expect(page.getByTestId('run-row')).toHaveCount(before);
});

test('a partial run without machines is refused', async ({ page }) => {
  await page.goto('/simulation');
  await page.getByTestId('start-button').click();
  await expect(page.getByTestId('form-message')).toContainText('machine');
});

test('the status filter and the sort controls change the list', async ({ page }) => {
  await page.goto('/simulation');
  await page.getByTestId('filter-status').selectOption('failed');
  for (const status of await page.getByTestId('run-status').allTextContents()) {
    expect(status).toBe('failed');
  }
  await page.getByTestId('filter-status').selectOption('all');
  await page.getByTestId('sort-key').selectOption('name');
  await page.getByTestId('sort-direction').selectOption('asc');
  const names = (await page.getByTestId('run-name').allTextContents()).map((n) => n.toLowerCase());
  expect(names).toEqual([...names].sort());
});
