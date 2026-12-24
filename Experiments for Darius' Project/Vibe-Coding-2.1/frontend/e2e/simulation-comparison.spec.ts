import { APIRequestContext, expect, Locator, Page, test } from '@playwright/test';

/** Starts a run over the API and waits until it has finished. */
async function finishedRun(request: APIRequestContext, fields: object): Promise<{ simulationId: number }> {
  const created = await (await request.post('/api/simulations', { data: fields })).json();
  await expect
    .poll(async () => (await (await request.get(`/api/simulations/${created.simulationId}`)).json()).state)
    .toBe('FINISHED');
  return created;
}

async function choose(page: Page, side: Locator, name: string): Promise<void> {
  await side.locator('mat-select').click();
  await page.getByRole('option', { name }).click();
  // The options stay in the page while their panel closes.
  await expect(page.getByRole('option')).toHaveCount(0);
}

test('compares two finished runs and expands the machine results', async ({ page, request }) => {
  // Tests do not assume an empty database, so each run gets a name of its own.
  const stamp = Date.now();
  await finishedRun(request, { simulationName: `AC-5 ${stamp}`, allMachines: true, simulationSpeed: 10000 });
  await finishedRun(request, {
    simulationName: `AC-6 ${stamp}`,
    machineKeys: 'sortingLine,highBay',
    simulationSpeed: 10000,
    redPackagesCount: 2,
    bluePackagesCount: 3
  });
  await page.goto('/simulation/comparison');
  const [first, second] = [0, 1].map(index => page.locator('app-comparison-side').nth(index));

  await choose(page, first, `AC-5 ${stamp}`);
  await choose(page, second, `AC-6 ${stamp}`);

  const expected = {
    status: 'finished',
    mode: 'full',
    consumption: '144 Wh',
    'average-consumption': '24 Wh',
    throughput: '548.6 pkg/h',
    downtime: '0 s',
    processed: '12',
    errors: '0',
    machines: '6'
  };
  for (const [key, value] of Object.entries(expected)) {
    await expect(first.locator(`mat-card > dl [data-value="${key}"]`)).toHaveText(value);
  }
  await expect(second.locator('mat-card > dl [data-value="throughput"]')).toHaveText('579.6 pkg/h');
  await expect(second.locator('mat-card > dl [data-value="consumption"]')).toHaveText('120 Wh');
  const [left, right] = await Promise.all([first.boundingBox(), second.boundingBox()]);
  expect(left!.y).toBe(right!.y);
  expect(right!.x).toBeGreaterThanOrEqual(left!.x + left!.width);

  await expect(first.locator('li')).toHaveCount(0);
  await first.getByRole('button', { name: 'Show machine results' }).click();

  await expect(first.locator('li')).toHaveCount(6);
  await expect(first.locator('li[data-slot="sortingLine"] [data-value="throughput"]')).toHaveText('800.0 pkg/h');
  await expect(first.locator('li[data-slot="multiProcessing"] [data-value="plant"]')).toHaveText('28500 ms');
  await expect(second.locator('li')).toHaveCount(0);
});
