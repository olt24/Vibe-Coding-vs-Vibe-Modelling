import { expect, Page, test } from '@playwright/test';

const LINE_NAMES = [
  'SortingLine #1',
  'VacuumGripper #1',
  'ConveyorBelt #1',
  'VacuumGripper #2',
  'MultiProcessingwithOven #1',
  'HighBay #1',
];

/** Fill colours of the seven states (MON-4); the page must use exactly these. */
const STATE_COLORS: Record<string, string> = {
  STOPPED: '#9e9e9e',
  RUNNING: '#4caf50',
  UNINITIALIZED_IDLE: '#ffb74d',
  INITIALIZED_IDLE: '#64b5f6',
  UNINITIALIZED_ACTIVE: '#ba68c8',
  INITIALIZED_ACTIVE: '#4dd0e1',
  ERROR: '#e53935',
};

async function detailRows(page: Page): Promise<Record<string, string>> {
  const rows = page.getByTestId('detail-row');
  const result: Record<string, string> = {};
  for (let i = 0; i < (await rows.count()); i++) {
    result[(await rows.nth(i).locator('dt').innerText()).trim()] = (await rows.nth(i).locator('dd').innerText()).trim();
  }
  return result;
}

test.describe('dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByTestId('strip-entry')).toHaveCount(6);
  });

  test('shows the health score, the totals and the title', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Dashboard');
    const health = (await page.getByTestId('health-score').innerText()).trim();
    expect(health).toMatch(/^(N\/A|\d+%)$/);
    const band = await page.getByTestId('health-tile').getAttribute('data-band');
    if (health === 'N/A') {
      expect(band).toBe('unknown');
    } else {
      const score = parseInt(health, 10);
      expect(band).toBe(score >= 80 ? 'good' : score >= 50 ? 'warn' : 'bad');
    }
    await expect(page.getByTestId('co2-total')).toHaveText(/^\d+\.\d{2} g$/);
    await expect(page.getByTestId('energy-total')).toHaveText(/^\d+\.\d{2} kWh$/);
  });

  test('shows six strip entries in line order and opens the details of a selected machine', async ({ page }) => {
    await expect(page.getByTestId('strip-entry').locator('.name')).toHaveText(LINE_NAMES);
    for (let i = 0; i < 6; i++) {
      await page.getByTestId('strip-entry').nth(i).click();
      await expect(page.getByTestId('machine-details-title')).toHaveText(LINE_NAMES[i]);
      await page.getByTestId('machine-details-close').click();
      await expect(page.getByTestId('machine-details')).toHaveCount(0);
    }
  });

  test('marks no machine active unless it is RUNNING', async ({ page }) => {
    const entries = page.getByTestId('strip-entry');
    for (let i = 0; i < 6; i++) {
      const state = (await entries.nth(i).getByTestId('strip-state').innerText()).trim();
      expect(await entries.nth(i).getAttribute('data-active')).toBe(String(state === 'RUNNING'));
    }
  });

  test('previews ConveyorBelt #1, HighBay #1 and MultiProcessingwithOven #1 in registration order (AC-4)', async ({ page }) => {
    await expect(page.getByTestId('preview-entry').locator('.name')).toHaveText([
      'ConveyorBelt #1',
      'HighBay #1',
      'MultiProcessingwithOven #1',
    ]);
    await expect(page.getByTestId('preview-entry').getByTestId('preview-state')).toHaveCount(3);
  });

  test('links the preview to the monitoring overview', async ({ page }) => {
    await page.getByTestId('preview-link').click();
    await expect(page).toHaveURL(/\/monitoring$/);
    await expect(page.locator('h1')).toHaveText('Monitoring overview');
  });

  test('every machine has a temperature of 43.00 to 65.00 °C and an RPM of 100 to 140 in its details (AC-4)', async ({ page }) => {
    for (let i = 0; i < 6; i++) {
      await page.getByTestId('strip-entry').nth(i).click();
      const rows = await detailRows(page);
      expect(rows['Temperature']).toMatch(/^\d+\.\d{2} °C$/);
      expect(parseFloat(rows['Temperature'])).toBeGreaterThanOrEqual(43);
      expect(parseFloat(rows['Temperature'])).toBeLessThanOrEqual(65);
      expect(parseInt(rows['RPM'], 10)).toBeGreaterThanOrEqual(100);
      expect(parseInt(rows['RPM'], 10)).toBeLessThanOrEqual(140);
      await page.getByTestId('machine-details-close').click();
      await expect(page.getByTestId('machine-details')).toHaveCount(0);
    }
  });
});

test.describe('machine flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/monitoring/flow');
    await expect(page.getByTestId('flow-node')).toHaveCount(6);
  });

  test('draws six machines, six connections and a legend of seven states', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Machine flow');
    await expect(page.getByTestId('flow-node')).toHaveCount(6);
    await expect(page.getByTestId('flow-edge')).toHaveCount(6);
    await expect(page.getByTestId('legend-item')).toHaveCount(7);
    await expect(page.getByTestId('flow-name')).toHaveText(LINE_NAMES); // nodes are drawn in flow order
  });

  test('draws gripper #2 once with two inputs and two outputs', async ({ page }) => {
    await expect(page.locator('[data-testid=flow-node][data-machine=VacuumGripper02]')).toHaveCount(1);
    await expect(page.locator('[data-testid=flow-edge][data-to=VacuumGripper02]')).toHaveCount(2);
    await expect(page.locator('[data-testid=flow-edge][data-from=VacuumGripper02]')).toHaveCount(2);
  });

  test('colours every machine with the colour of its state', async ({ page }) => {
    const nodes = page.getByTestId('flow-node');
    for (let i = 0; i < 6; i++) {
      const state = ((await nodes.nth(i).getByTestId('flow-state').textContent()) ?? '').trim(); // SVG text has no innerText
      const fill = await nodes.nth(i).locator('rect').getAttribute('fill');
      expect(fill).toBe(STATE_COLORS[state]);
    }
    // the legend swatches carry the seven distinct colours
    const colours = await page.getByTestId('legend-item').locator('.swatch').evaluateAll(
      (els) => els.map((e) => getComputedStyle(e as HTMLElement).backgroundColor),
    );
    expect(new Set(colours).size).toBe(7);
  });

  test('opens the details of a selected machine by click and by keyboard', async ({ page }) => {
    await page.locator('[data-testid=flow-node][data-machine=HighBay01]').click();
    await expect(page.getByTestId('machine-details-title')).toHaveText('HighBay #1');
    await page.getByTestId('machine-details-close').click();
    await expect(page.getByTestId('machine-details')).toHaveCount(0);
    const node = page.locator('[data-testid=flow-node][data-machine=SortingLine01]');
    await node.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('machine-details-title')).toHaveText('SortingLine #1');
  });

  test('is reachable from the navigation next to the other monitoring views', async ({ page }) => {
    await page.goto('/dashboard');
    await page.locator('nav a[href="/monitoring/flow"]').click();
    await expect(page).toHaveURL(/\/monitoring\/flow$/);
    await expect(page.getByTestId('flow-node')).toHaveCount(6);
    await page.locator('nav a[href="/dashboard"]').click();
    await expect(page.getByTestId('strip-entry')).toHaveCount(6);
  });
});
