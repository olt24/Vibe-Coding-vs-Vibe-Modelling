import { expect, Page, test } from '@playwright/test';

async function startRun(page: Page, name: string, fields: Record<string, string>, speed: string, machines: string[] = []) {
  await page.goto('/simulation');
  await page.getByTestId('field-name').fill(name);
  await page.getByTestId('field-speed').selectOption({ label: speed });
  for (const [id, value] of Object.entries(fields)) {
    await page.getByTestId(id).fill(value);
  }
  if (machines.length === 0) {
    await page.getByTestId('mode-full').check();
  }
  for (const key of machines) {
    await page.getByTestId('machine-' + key).check();
  }
}

const row = (page: Page, name: string) => page.getByTestId('run-row').filter({ hasText: name });
const slot = (page: Page, key: string) => page.locator(`[data-testid="run-slot"][data-slot="${key}"]`);

test('a long run is stopped after 5 s (AC-10) and restarted', async ({ page }) => {
  const name = 'AC-10 ' + Date.now();
  await startRun(page, name, { 'field-red': '50', 'field-blue': '50' }, '1');
  await page.getByTestId('start-button').click();
  await row(page, name).getByTestId('run-open').click();
  await expect(page.getByTestId('run-details-summary')).toContainText('Running for');
  await expect(page.getByTestId('run-slot')).toHaveCount(6);
  await expect(page.getByTestId('slot-log')).toHaveCount(0);
  const id = await page.getByTestId('run-details-id').textContent();

  await page.waitForTimeout(5000);
  await page.getByTestId('run-details-stop').click();
  await expect(page.getByTestId('run-details-summary')).toHaveText(/^Stopped by user after [4-7] s$/, { timeout: 1000 });
  const sorting = slot(page, 'sortingLine');
  await expect(sorting.getByTestId('slot-state')).toHaveText('ERROR');
  await sorting.getByTestId('slot-log-toggle').click();
  await expect(sorting.getByTestId('slot-log')).toHaveText(/Stopped by user$/);

  await page.getByTestId('run-details-restart').click();
  await expect(page.getByTestId('run-details-id')).not.toHaveText(id!);
  await expect(page.getByTestId('run-details-summary')).toContainText('Running for');
  await page.getByTestId('run-details-stop').click(); // leave nothing running
  await expect(page.getByTestId('run-details-summary')).toContainText('Stopped by user after');
  await page.getByTestId('run-details-close').click();
  await expect(row(page, name)).toHaveCount(2);
});

test('a fast verbose run keeps the details responsive and each log within 400 lines', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { longest: number };
    w.longest = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        w.longest = Math.max(w.longest, entry.duration);
      }
    }).observe({ entryTypes: ['longtask'] });
  });
  const name = 'Fast ' + Date.now();
  await startRun(page, name, { 'field-red': '500', 'field-blue': '500' }, '10000', ['multiProcessing', 'highBay']);
  await page.getByTestId('field-verbose').check();
  await page.evaluate(() => ((window as unknown as { longest: number }).longest = 0));
  await page.getByTestId('start-button').click();
  await row(page, name).getByTestId('run-open').click();
  await expect(page.getByTestId('run-slot')).toHaveCount(2);
  for (const key of ['multiProcessing', 'highBay']) {
    await slot(page, key).getByTestId('slot-log-toggle').click();
  }
  await expect(page.getByTestId('run-details-summary')).toContainText('Completed in', { timeout: 30000 });
  for (const key of ['multiProcessing', 'highBay']) {
    const log = slot(page, key).getByTestId('slot-log');
    await expect(log).toHaveText(/^\d+ lines skipped\n/);
    expect((await log.textContent())!.split('\n').length).toBe(400);
  }
  expect(await page.evaluate(() => (window as unknown as { longest: number }).longest)).toBeLessThan(500);
  await page.getByTestId('run-details-close').click();
  await expect(page.getByTestId('run-details-summary')).toHaveCount(0);
});
