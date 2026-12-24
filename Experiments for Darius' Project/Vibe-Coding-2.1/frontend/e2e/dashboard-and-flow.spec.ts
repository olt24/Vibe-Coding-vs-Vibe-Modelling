import { expect, Locator, Page, test } from '@playwright/test';

const lineOrder = ['SortingLine #1', 'VacuumGripper #1', 'ConveyorBelt #1', 'VacuumGripper #2',
  'MultiProcessingwithOven #1', 'HighBay #1'];

async function expectDetails(page: Page, entry: Locator, name: string): Promise<void> {
  await entry.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading')).toHaveText(name);
  // Invented once at registration (SRS MON-7, AC-4).
  const temperature = parseFloat((await dialog.locator('[data-attribute="Temperature"]').textContent())!);
  const rpm = Number(await dialog.locator('[data-attribute="RPM"]').textContent());
  expect(temperature).toBeGreaterThanOrEqual(43);
  expect(temperature).toBeLessThanOrEqual(65);
  expect(Number.isInteger(rpm) && rpm >= 100 && rpm <= 140).toBe(true);
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).toHaveCount(0);
}

test('shows the dashboard with metrics, the machine strip and the preview', async ({ page }) => {
  await page.goto('/dashboard');

  // The tests do not assume an empty database, so only the form of the metrics is checked.
  await expect(page.locator('[data-metric="health"]')).toHaveText(/^(N\/A|\d{1,3} %)$/);
  await expect(page.locator('[data-metric="co2"]')).toHaveText(/^\d+\.\d\d g$/);
  await expect(page.locator('[data-metric="energy"]')).toHaveText(/^\d+\.\d\d kWh$/);
  await expect(page.locator('.strip .entry .name')).toHaveText(lineOrder);
  await expect(page.locator('.strip .entry .state')).toHaveCount(6);
  await expect(page.locator('.preview .name')).toHaveText(
    ['ConveyorBelt #1', 'HighBay #1', 'MultiProcessingwithOven #1']);

  await expectDetails(page, page.locator('.strip .entry[data-machine="VacuumGripper01"]'), 'VacuumGripper #1');

  await page.getByRole('link', { name: 'Open the monitoring overview' }).click();
  await expect(page).toHaveURL('/monitoring');
});

test('draws the machine flow and opens details from it', async ({ page }) => {
  await page.goto('/monitoring/flow');

  await expect(page.locator('svg .node')).toHaveCount(6);
  await expect(page.locator('svg .edge')).toHaveCount(6);
  await expect(page.locator('svg .node[data-machine="VacuumGripper02"]')).toHaveCount(1);
  await expect(page.locator('svg .edge[data-edge^="VacuumGripper02>"]')).toHaveCount(2);
  await expect(page.locator('svg .edge[data-edge$=">VacuumGripper02"]')).toHaveCount(2);

  const gripper = page.locator('svg .node[data-machine="VacuumGripper02"]');
  await expectDetails(page, gripper, 'VacuumGripper #2');

  await page.locator('svg .node[data-machine="HighBay01"]').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog').getByRole('heading')).toHaveText('HighBay #1');
});
