import { expect, Page, test } from '@playwright/test';

const LINE_NAMES = [
  'SortingLine #1',
  'VacuumGripper #1',
  'ConveyorBelt #1',
  'VacuumGripper #2',
  'MultiProcessingwithOven #1',
  'HighBay #1',
];

/** The rows of the open details dialog as label -> value. */
async function detailRows(page: Page): Promise<Record<string, string>> {
  const rows = page.getByTestId('detail-row');
  const result: Record<string, string> = {};
  for (let i = 0; i < (await rows.count()); i++) {
    const row = rows.nth(i);
    result[(await row.locator('dt').innerText()).trim()] = (await row.locator('dd').innerText()).trim();
  }
  return result;
}

test.beforeEach(async ({ page }) => {
  await page.goto('/monitoring');
  await expect(page.getByTestId('machine-card')).toHaveCount(6);
});

test('shows the six machines as cards in line order with state and icon', async ({ page }) => {
  await expect(page.getByTestId('machine-card').locator('[data-testid=machine-name]')).toHaveText(LINE_NAMES);
  await expect(page.getByTestId('machine-card').locator('[data-testid=machine-state]')).toHaveCount(6);
  await expect(page.getByTestId('machine-card').locator('i.fa')).toHaveCount(6);
  await expect(page.getByTestId('connection')).toHaveText('Live');
});

test('switches between grid and list with the same machines in the same order', async ({ page }) => {
  await page.getByTestId('view-list').click();
  await expect(page.getByTestId('machine-row')).toHaveCount(6);
  await expect(page.getByTestId('machine-card')).toHaveCount(0);
  await expect(page.getByTestId('machine-row').locator('[data-testid=machine-name]')).toHaveText(LINE_NAMES);
  await page.getByTestId('view-grid').click();
  await expect(page.getByTestId('machine-card')).toHaveCount(6);
  await expect(page.getByTestId('machine-row')).toHaveCount(0);
});

test('opens the details dialog of the sorting line from the grid', async ({ page }) => {
  await page.getByTestId('machine-card').first().click();
  await expect(page.getByTestId('machine-details')).toBeVisible();
  await expect(page.getByTestId('machine-details-title')).toHaveText('SortingLine #1');
  const rows = await detailRows(page);
  expect(rows['Display name']).toBe('SortingLine #1');
  expect(rows['State']).toMatch(/^[A-Z_]+$/);
  const temperature = rows['Temperature'];
  expect(temperature).toMatch(/^\d+\.\d{2} °C$/);
  expect(parseFloat(temperature)).toBeGreaterThanOrEqual(43);
  expect(parseFloat(temperature)).toBeLessThanOrEqual(65);
  expect(parseInt(rows['RPM'], 10)).toBeGreaterThanOrEqual(100);
  expect(parseInt(rows['RPM'], 10)).toBeLessThanOrEqual(140);
  expect(rows['Last maintenance']).toBeTruthy();
  expect(rows['Maintenance due']).toBeTruthy();
  for (const label of ['Conveyor running', 'Compressor running', 'Red ejector']) {
    expect(['yes', 'no']).toContain(rows[label]);
  }
  await page.getByTestId('machine-details-close').click();
  await expect(page.getByTestId('machine-details')).toHaveCount(0);
});

test('opens the details dialog from the list and shows the gripper axes and units', async ({ page }) => {
  await page.getByTestId('view-list').click();
  await page.getByTestId('machine-row').nth(3).click(); // VacuumGripper #2
  await expect(page.getByTestId('machine-details-title')).toHaveText('VacuumGripper #2');
  const rows = await detailRows(page);
  expect(['up', 'down', 'none']).toContain(rows['Vertical axis']);
  expect(['right', 'left', 'none']).toContain(rows['Rotation axis']);
  expect(['out', 'in', 'none']).toContain(rows['Arm axis']);
  expect(['yes', 'no']).toContain(rows['Compressor on']);
  expect(['yes', 'no']).toContain(rows['Valve']);
  expect(rows['Rotation']).toMatch(/^\d+\.\d{2}°$/);
  expect(rows['Height']).toMatch(/^-?\d+ mm$/);
  expect(rows['Forward']).toMatch(/^-?\d+ mm$/);
});

test('shows the conveyor belt direction and the type attributes of every machine type', async ({ page }) => {
  const expectations: [number, string[]][] = [
    [2, ['Direction', 'Conveyor running']],
    [4, ['Oven sensor', 'Saw', 'Turntable at saw', 'Compressor']],
    [5, ['Down', 'Up', 'Cantilever forward', 'Cantilever backward']],
  ];
  for (const [index, labels] of expectations) {
    await page.getByTestId('machine-card').nth(index).click();
    const rows = await detailRows(page);
    for (const label of labels) {
      expect(rows[label], label).toBeDefined();
    }
    if (index === 2) {
      expect(['forward', 'backward']).toContain(rows['Direction']);
    }
    await page.getByTestId('machine-details-close').click();
    await expect(page.getByTestId('machine-details')).toHaveCount(0);
  }
});

test('the connection indicator shows that the push is connected', async ({ page }) => {
  await expect(page.getByTestId('connection')).toHaveText('Live');
});
