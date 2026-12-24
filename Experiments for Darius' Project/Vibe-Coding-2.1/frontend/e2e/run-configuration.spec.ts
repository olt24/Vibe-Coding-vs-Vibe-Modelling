import { APIRequestContext, expect, Page, test } from '@playwright/test';
import { readFileSync } from 'fs';

async function openOverview(page: Page): Promise<void> {
  await page.goto('/simulation');
  // The suggested name appears once the runs have been loaded.
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue(/^Simulation \d+$/);
}

async function runCount(request: APIRequestContext): Promise<number> {
  return ((await (await request.get('/api/simulations')).json()) as unknown[]).length;
}

test('exports a run and imports the downloaded file', async ({ page, request }, testInfo) => {
  await openOverview(page);
  // Tests do not assume an empty database, so the run gets a name of its own.
  const name = `Förderband: shift ${Date.now()}`;
  const fileName = `${name.replace(':', '_')}.json`;
  const created = await (
    await request.post('/api/simulations', {
      data: {
        simulationName: name,
        machineKeys: 'sortingLine,highBay',
        simulationSpeed: 10000,
        redPackagesCount: 2,
        bluePackagesCount: 3
      }
    })
  ).json();

  await page.getByRole('button', { name: `Details of run ${created.simulationId}`, exact: true }).click();
  const dialog = page.locator('mat-dialog-container');
  const downloaded = page.waitForEvent('download');
  await dialog.getByRole('link', { name: 'Export configuration' }).click();
  const download = await downloaded;
  expect(download.suggestedFilename()).toBe(fileName);
  const path = testInfo.outputPath('configuration.json');
  await download.saveAs(path);
  const file = JSON.parse(readFileSync(path, 'utf-8'));
  expect(Object.keys(file)).toHaveLength(13);
  expect(file.simulationName).toBe(name);
  expect(file.machineKeys).toBe('sortingLine,highBay');
  expect(file.randomSeed).toBe(created.config.randomSeed);
  await dialog.getByRole('button', { name: 'Close' }).click();

  await page.locator('input[type="file"]').setInputFiles(path);

  await expect(page.getByRole('status')).toContainText(`"${name}"`);
  const rows = page.locator('tbody tr', { hasText: name });
  await expect(rows).toHaveCount(2);
  // AC-6: both runs end alike.
  await expect(rows.locator('[data-cell="status"]')).toHaveText(['finished', 'finished']);
  await expect(rows.locator('[data-cell="consumption"]')).toHaveText(['120', '120']);
});

test('says why a file is refused and starts nothing', async ({ page, request }) => {
  await openOverview(page);
  const before = await runCount(request);
  const pick = (content: string) =>
    page.locator('input[type="file"]').setInputFiles({
      name: 'bad.json',
      mimeType: 'application/json',
      buffer: Buffer.from(content)
    });

  await pick('not a configuration');
  await expect(page.getByRole('alert')).toContainText('bad.json was not imported: The file is not valid JSON');

  await pick('{"simulationName": "x", "allMachines": true}');
  await expect(page.getByRole('alert')).toContainText('simulationSpeed');
  expect(await runCount(request)).toBe(before);
});
