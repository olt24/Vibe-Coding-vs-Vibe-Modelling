import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('the AC-6 run is exported and the downloaded file imported (AC-12)', async ({ page, request }) => {
  const name = 'AC-12 ' + Date.now();
  await page.goto('/simulation');
  await page.getByTestId('field-name').fill(name);
  await page.getByTestId('field-speed').selectOption({ label: '10' });
  await page.getByTestId('field-red').fill('2');
  await page.getByTestId('field-blue').fill('3');
  await page.getByTestId('machine-highBay').check();
  await page.getByTestId('machine-sortingLine').check();
  await page.getByTestId('start-button').click();
  const rows = page.getByTestId('run-row').filter({ hasText: name });
  await rows.getByTestId('run-open').click();

  const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('run-details-export').click()]);
  expect(download.suggestedFilename()).toBe(name + '.json');
  const path = await download.path();
  const file = JSON.parse(readFileSync(path, 'utf-8'));
  expect(file.randomSeed).toBeGreaterThan(0);
  expect(file).toEqual({
    simulationName: name, simulationSpeed: 10, allMachines: false, machineKeys: 'sortingLine,highBay', errorChancePercent: 0,
    nonRecoverableErrorChancePercent: 0, maxRetriesPerPackage: 2, errorRecoveryTimeSec: 10, redPackagesCount: 2,
    bluePackagesCount: 3, packageOrder: 'COLOR_SORTED', randomSeed: file.randomSeed, verboseLog: false,
  });
  await page.getByTestId('run-details-close').click();

  await page.getByTestId('import-file').setInputFiles(path);
  await expect(rows).toHaveCount(2);
  await expect(rows.getByTestId('run-status')).toHaveText(['finished', 'finished'], { timeout: 20000 });
  await expect(rows.getByTestId('run-consumption')).toHaveText(['120', '120']);

  // the imported run has the AC-6 results
  const id = (await rows.first().getByTestId('run-id').textContent())!.trim();
  const run = await (await request.get('/api/simulations/' + id)).json();
  expect(run.simMachines.map((s: any) => [s.slotKey, s.result.simulatedDurationMs, s.result.consumption])).toEqual([
    ['sortingLine', 21000, 40],
    ['highBay', 59600, 80],
  ]);
});

test('a file that is not JSON shows the reason and adds no run', async ({ page }) => {
  await page.goto('/simulation');
  await page.waitForTimeout(500); // the first snapshot has arrived
  const before = await page.getByTestId('run-row').count();
  const bad = { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('not json') };
  await page.getByTestId('import-file').setInputFiles(bad);
  await expect(page.getByTestId('import-message')).toContainText('not valid JSON');
  await expect(page.getByTestId('run-row')).toHaveCount(before);
  await page.getByTestId('import-file').setInputFiles(bad); // the same file can be picked again
  await expect(page.getByTestId('import-message')).toContainText('bad.json was not imported');
});
