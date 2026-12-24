import { expect, test } from '@playwright/test';

test.describe('simulation overview', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/simulation');
    await expect(page.getByTestId('run-form')).toBeVisible();
  });

  test('a blank name shows a message and adds no run', async ({ page }) => {
    await page.waitForTimeout(500); // let the first list load
    const before = await page.getByTestId('run-row').count();
    await page.getByTestId('form-name').fill('');
    await page.getByTestId('form-full').check();
    await page.getByTestId('form-start').click();
    await expect(page.getByTestId('form-error')).toContainText('name');
    await page.waitForTimeout(500);
    expect(await page.getByTestId('run-row').count()).toBe(before);
  });

  test('a partial run without machines is refused', async ({ page }) => {
    await page.getByTestId('form-start').click();
    await expect(page.getByTestId('form-error')).toContainText('Select at least one machine');
  });

  test('the AC-5 run started from the form becomes finished with 144 Wh and 6 machines without reload', async ({ page }) => {
    await page.evaluate(() => ((window as unknown as { __marker: number }).__marker = 1));
    await page.getByTestId('form-name').fill('AC-5 from the form');
    await page.getByTestId('form-speed').selectOption('100');
    await page.getByTestId('form-full').check();
    await page.getByTestId('form-start').click();

    const row = page.getByTestId('run-row').filter({ hasText: 'AC-5 from the form' });
    await expect(row).toHaveCount(1);
    await expect(row.getByTestId('run-status')).toHaveText('finished', { timeout: 15_000 });
    await expect(row.getByTestId('run-consumption')).toHaveText('144');
    await expect(row.getByTestId('run-machines')).toHaveText('6');
    await expect(row.getByTestId('run-mode')).toHaveText('full');
    expect(await page.evaluate(() => (window as unknown as { __marker: number }).__marker)).toBe(1);
    // the newest run is listed first
    await expect(page.getByTestId('run-row').first()).toContainText('AC-5 from the form');
  });

  test('filters by status and sorts by name', async ({ page }) => {
    await page.getByTestId('form-name').fill('zz sort check');
    await page.getByTestId('form-speed').selectOption('10000');
    await page.getByTestId('form-machine-conveyorBelt').check();
    await page.getByTestId('form-start').click();
    const row = page.getByTestId('run-row').filter({ hasText: 'zz sort check' });
    await expect(row.getByTestId('run-status')).toHaveText('finished', { timeout: 15_000 });
    await page.getByTestId('filter-status').selectOption('failed');
    await expect(row).toHaveCount(0);
    await page.getByTestId('filter-status').selectOption('finished');
    await expect(row).toHaveCount(1);
    await page.getByTestId('sort-key').selectOption('name');
    await expect(page.getByTestId('run-row').first()).toContainText('zz sort check'); // descending: z first
    await page.getByTestId('sort-direction').click();
    await expect(page.getByTestId('run-row').last()).toContainText('zz sort check');
  });

  test('a long run is stopped from its details and restarted', async ({ page }) => {
    await page.getByTestId('form-name').fill('stop and restart me');
    await page.getByTestId('form-machine-conveyorBelt').check();
    await page.getByTestId('form-start').click();
    const rows = page.getByTestId('run-row').filter({ hasText: 'stop and restart me' });
    await expect(rows).toHaveCount(1);
    await rows.first().click();
    await expect(page.getByTestId('run-summary')).toContainText('Running for');
    await expect(page.getByTestId('run-details-mode')).toHaveText('partial');
    await expect(page.getByTestId('slot')).toHaveCount(1);
    await expect(page.getByTestId('run-restart')).toHaveCount(0);

    await page.getByTestId('run-stop').click();
    await expect(page.getByTestId('run-summary')).toContainText('Stopped by user after');
    await expect(page.getByTestId('slot-state')).toHaveText('ERROR');
    await page.getByTestId('slot-log-toggle').click();
    await expect(page.getByTestId('log-line').last()).toContainText('Stopped by user');
    await expect(page.getByTestId('run-stop')).toHaveCount(0);
    const firstId = await page.getByTestId('run-details-id').innerText();

    await page.getByTestId('run-restart').click();
    await expect(page.getByTestId('run-details-id')).not.toHaveText(firstId);
    await expect(page.getByTestId('run-summary')).toContainText('Running for');
    await page.getByTestId('run-stop').click(); // leave nothing running
    await expect(page.getByTestId('run-summary')).toContainText('Stopped by user after');
    await page.getByTestId('run-details-close').click();
    await expect(rows).toHaveCount(2); // the old run stays listed
  });

  test('a fast verbose run keeps the page responsive and shows at most 400 lines per slot', async ({ page }) => {
    await page.getByTestId('form-name').fill('long verbose run');
    await page.getByTestId('form-speed').selectOption('10000');
    await page.getByTestId('form-red').fill('500');
    await page.getByTestId('form-blue').fill('500');
    await page.getByTestId('form-verbose').check();
    await page.getByTestId('form-machine-multiProcessing').check();
    await page.getByTestId('form-machine-highBay').check();
    await page.getByTestId('form-start').click();
    const row = page.getByTestId('run-row').filter({ hasText: 'long verbose run' });
    await expect(row.getByTestId('run-status')).toHaveText('finished', { timeout: 20_000 });
    await row.click();
    await expect(page.getByTestId('run-summary')).toContainText('Completed in');
    await expect(page.getByTestId('slot-progress').first()).toHaveText('1000 / 1000');
    const t0 = Date.now();
    await page.getByTestId('slot-log-toggle').first().click();
    await expect(page.getByTestId('log-line').first()).toContainText('lines skipped');
    expect(Date.now() - t0).toBeLessThan(2000);
    expect(await page.getByTestId('log-line').count()).toBeLessThanOrEqual(400);
    expect(await page.getByTestId('log-line').count()).toBe(400);
    await page.getByTestId('slot-log-toggle').nth(1).click();
    expect(await page.getByTestId('log-line').count()).toBe(800);
    await expect(page.getByTestId('log-line').last()).toContainText('Slot finished: 1000/1000 workpieces');
  });

  test('a run is exported and the downloaded file imported again', async ({ page }) => {
    await page.getByTestId('form-name').fill('export me');
    await page.getByTestId('form-speed').selectOption('1000');
    await page.getByTestId('form-error-chance').fill('10');
    await page.getByTestId('form-recovery').fill('2');
    await page.getByTestId('form-machine-highBay').check();
    await page.getByTestId('form-machine-sortingLine').check();
    await page.getByTestId('form-start').click();
    const rows = page.getByTestId('run-row').filter({ hasText: 'export me' });
    await expect(rows.getByTestId('run-status')).toHaveText(/finished|failed/, { timeout: 30_000 });
    await rows.first().click();
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('run-export').click()]);
    expect(download.suggestedFilename()).toBe('export me.json');
    const path = await download.path();
    const file = JSON.parse(require('fs').readFileSync(path, 'utf-8'));
    expect(Object.keys(file).sort()).toEqual([
      'allMachines', 'bluePackagesCount', 'errorChancePercent', 'errorRecoveryTimeSec', 'machineKeys', 'maxRetriesPerPackage',
      'nonRecoverableErrorChancePercent', 'packageOrder', 'randomSeed', 'redPackagesCount', 'simulationName', 'simulationSpeed', 'verboseLog',
    ]);
    expect(file).toEqual(expect.objectContaining({
      simulationName: 'export me', simulationSpeed: 1000, allMachines: false, machineKeys: 'sortingLine,highBay',
      errorChancePercent: 10, errorRecoveryTimeSec: 2, packageOrder: 'COLOR_SORTED',
    }));
    expect(file.randomSeed).toBeGreaterThan(0);
    await page.getByTestId('run-details-close').click();

    const before = await page.getByTestId('run-row').count();
    await page.getByTestId('import-file').setInputFiles(path);
    await expect(page.getByTestId('run-row')).toHaveCount(before + 1);
    await expect(rows).toHaveCount(2);
    await expect(rows.first().getByTestId('run-status')).toHaveText(/finished|failed/, { timeout: 30_000 });
    // same configuration and seed: the same outcome
    await expect(rows.nth(0).getByTestId('run-status')).toHaveText(await rows.nth(1).getByTestId('run-status').innerText());
    await expect(rows.nth(0).getByTestId('run-consumption')).toHaveText(await rows.nth(1).getByTestId('run-consumption').innerText());
  });

  test('an invalid configuration file shows the reason and starts nothing', async ({ page }) => {
    await page.waitForTimeout(500);
    const before = await page.getByTestId('run-row').count();
    await page.getByTestId('import-file').setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('nope') });
    await expect(page.getByTestId('import-error')).toContainText('not valid JSON');
    await page.getByTestId('import-file').setInputFiles({
      name: 'speed0.json', mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ simulationName: 'x', simulationSpeed: 0, allMachines: true })),
    });
    await expect(page.getByTestId('import-error')).toContainText('speed');
    await page.waitForTimeout(500);
    expect(await page.getByTestId('run-row').count()).toBe(before);
  });

  test('AC-11: the form estimates plant and real time while it is edited', async ({ page }) => {
    // the AC-5 run at speed 1
    await expect(page.getByTestId('estimate')).toHaveCount(0); // a partial run without a machine
    await page.getByTestId('form-full').check();
    await expect(page.getByTestId('estimate-plant')).toHaveText('89 s');
    await expect(page.getByTestId('estimate-real')).toHaveText('89 s');
    await expect(page.getByTestId('estimate-warning')).toHaveCount(0);

    // a partial run of multiProcessing, 10 red and 10 blue, RANDOM, 10 % errors, 10 s recovery, speed 100
    await page.getByTestId('form-full').uncheck();
    await page.getByTestId('form-machine-multiProcessing').check();
    await page.getByTestId('form-red').fill('10');
    await page.getByTestId('form-blue').fill('10');
    await page.getByTestId('form-order').selectOption('RANDOM');
    await page.getByTestId('form-error-chance').fill('10');
    await page.getByTestId('form-recovery').fill('10');
    await page.getByTestId('form-speed').selectOption('100');
    await expect(page.getByTestId('estimate-plant')).toContainText('420 s');
    await expect(page.getByTestId('estimate-real')).toHaveText('4.2 s');

    // a long run is flagged, an empty number hides the estimate
    await page.getByTestId('form-speed').selectOption('1');
    await page.getByTestId('form-red').fill('100');
    await page.getByTestId('form-blue').fill('100');
    await expect(page.getByTestId('estimate-warning')).toContainText('above 10 minutes');
    await page.getByTestId('form-error-chance').fill('');
    await expect(page.getByTestId('estimate')).toHaveCount(0);
  });
});
