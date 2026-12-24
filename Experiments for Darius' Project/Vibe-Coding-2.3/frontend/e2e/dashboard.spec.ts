import { expect, test } from '@playwright/test';

const LINE = ['SortingLine #1', 'VacuumGripper #1', 'ConveyorBelt #1', 'VacuumGripper #2', 'MultiProcessingwithOven #1', 'HighBay #1'];

test('dashboard shows health, totals, the six-machine strip and the preview', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByTestId('view-title')).toHaveText('Dashboard');
  // the test backend has no MQTT: nothing counted, no maintenance dates
  await expect(page.getByTestId('health-value')).toHaveText('N/A');
  await expect(page.getByTestId('health-score')).toHaveAttribute('data-band', 'unknown');
  await expect(page.getByTestId('co2-total')).toHaveText('0.00 g');
  await expect(page.getByTestId('energy-total')).toHaveText('0.00 kWh');

  await expect(page.getByTestId('strip-entry')).toHaveCount(6);
  await expect(page.locator('[data-testid="strip-entry"] .name')).toHaveText(LINE);

  // registration order, not line order (AC-4)
  await expect(page.getByTestId('preview-entry')).toHaveCount(3);
  await expect(page.locator('[data-testid="preview-entry"] .name')).toHaveText([
    'ConveyorBelt #1',
    'HighBay #1',
    'MultiProcessingwithOven #1',
  ]);
});

test('a strip entry opens the machine details with temperature and RPM in range', async ({ page }) => {
  await page.goto('/dashboard');
  await page.getByTestId('strip-entry').nth(3).click();
  await expect(page.getByTestId('details-title')).toHaveText('VacuumGripper #2');
  const temperature = parseFloat((await page.getByTestId('detail-Temperature').textContent())!);
  const rpm = parseInt((await page.getByTestId('detail-RPM').textContent())!, 10);
  expect(temperature).toBeGreaterThanOrEqual(43);
  expect(temperature).toBeLessThanOrEqual(65);
  expect(rpm).toBeGreaterThanOrEqual(100);
  expect(rpm).toBeLessThanOrEqual(140);
  await page.getByTestId('details-close').click();
  await expect(page.getByTestId('details-title')).toHaveCount(0);
});

test('the preview link opens the monitoring overview', async ({ page }) => {
  await page.goto('/dashboard');
  await page.getByTestId('preview-link').click();
  await expect(page).toHaveURL(/\/monitoring$/);
  await expect(page.getByTestId('machine-entry')).toHaveCount(6);
});
