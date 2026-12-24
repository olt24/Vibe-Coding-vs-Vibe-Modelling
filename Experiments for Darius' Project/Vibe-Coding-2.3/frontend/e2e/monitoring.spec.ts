import { expect, test } from '@playwright/test';

const LINE = [
  'SortingLine #1',
  'VacuumGripper #1',
  'ConveyorBelt #1',
  'VacuumGripper #2',
  'MultiProcessingwithOven #1',
  'HighBay #1',
];

test('overview shows the six machines in line order with state and icon', async ({ page }) => {
  await page.goto('/monitoring');
  const entries = page.getByTestId('machine-entry');
  await expect(entries).toHaveCount(6);
  await expect(page.getByTestId('machine-name')).toHaveText(LINE);
  await expect(entries.first().getByTestId('machine-state')).not.toBeEmpty();
  await expect(entries.first().locator('i.fa')).toBeVisible();
});

test('grid and list show the same six machines', async ({ page }) => {
  await page.goto('/monitoring');
  await expect(page.getByTestId('machine-grid')).toBeVisible();
  await page.getByTestId('toggle-list').click();
  await expect(page.getByTestId('machine-list')).toBeVisible();
  await expect(page.getByTestId('machine-grid')).toHaveCount(0);
  await expect(page.getByTestId('machine-name')).toHaveText(LINE);
  await page.getByTestId('toggle-grid').click();
  await expect(page.getByTestId('machine-grid')).toBeVisible();
  await expect(page.getByTestId('machine-entry')).toHaveCount(6);
});

test('an entry opens the details dialog and it can be closed', async ({ page }) => {
  await page.goto('/monitoring');
  await page.getByTestId('machine-entry').nth(1).click();
  await expect(page.getByTestId('details-title')).toHaveText('VacuumGripper #1');
  for (const label of ['State', 'Temperature', 'RPM', 'Last maintenance', 'Maintenance due', 'Vertical axis', 'Rotation', 'Height', 'Forward']) {
    await expect(page.getByTestId('detail-' + label)).toBeVisible();
  }
  await expect(page.getByTestId('detail-Last maintenance')).toHaveText('Never');
  await expect(page.getByTestId('detail-Temperature')).toContainText('°C');
  await expect(page.getByTestId('detail-Height')).toContainText('mm');
  await page.getByTestId('details-close').click();
  await expect(page.getByTestId('details-title')).toHaveCount(0);
});

test('the details of every machine type open from the list', async ({ page }) => {
  await page.goto('/monitoring');
  await page.getByTestId('toggle-list').click();
  const labelPerType = ['Compressor running', 'Arm axis', 'Direction', 'Arm axis', 'Oven sensor', 'Cantilever forward'];
  for (let i = 0; i < 6; i++) {
    await page.getByTestId('machine-entry').nth(i).click();
    await expect(page.getByTestId('details-title')).toHaveText(LINE[i]);
    await expect(page.getByTestId('detail-' + labelPerType[i])).toBeVisible();
    await page.getByTestId('details-close').click();
    await expect(page.getByTestId('details-title')).toHaveCount(0);
  }
});
