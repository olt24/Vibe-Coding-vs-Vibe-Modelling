import { expect, test } from '@playwright/test';

// Machines are only loaded once the WebSocket is open, so seeing them also shows that /ws works through
// the UI server.
const names = ['SortingLine #1', 'VacuumGripper #1', 'ConveyorBelt #1', 'VacuumGripper #2',
  'MultiProcessingwithOven #1', 'HighBay #1'];

test('shows the six machines in line order as cards or rows', async ({ page }) => {
  await page.goto('/monitoring');
  await expect(page.locator('.card .name')).toHaveText(names);
  await expect(page.locator('.card .state')).toHaveCount(6);
  await expect(page.locator('.card i.fa')).toHaveCount(6);

  await page.getByText('List', { exact: true }).click();
  await expect(page.locator('.card')).toHaveCount(0);
  await expect(page.locator('.row .name')).toHaveText(names);

  await page.getByText('Grid', { exact: true }).click();
  await expect(page.locator('.row')).toHaveCount(0);
  await expect(page.locator('.card .name')).toHaveText(names);
});

test('opens the details of a machine from a card and from a row', async ({ page }) => {
  await page.goto('/monitoring');
  const dialog = page.getByRole('dialog');

  await page.locator('.card[data-machine="VacuumGripper02"]').click();
  await expect(dialog.getByRole('heading')).toHaveText('VacuumGripper #2');
  for (const label of ['State', 'Temperature', 'RPM', 'Last maintenance', 'Maintenance due', 'Vertical movement',
    'Rotation movement', 'Arm movement', 'Compressor on', 'Valve', 'Rotation', 'Height', 'Forward']) {
    await expect(dialog.locator(`[data-attribute="${label}"]`)).not.toBeEmpty();
  }
  await expect(dialog.locator('[data-attribute="Temperature"]')).toHaveText(/^\d\d\.\d\d °C$/);
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).toHaveCount(0);

  await page.getByText('List', { exact: true }).click();
  await page.locator('.row[data-machine="ConveyorBelt01"]').click();
  await expect(dialog.getByRole('heading')).toHaveText('ConveyorBelt #1');
  await expect(dialog.locator('[data-attribute="Conveyor direction"]')).toHaveText(/^(forward|backward)$/);
});
