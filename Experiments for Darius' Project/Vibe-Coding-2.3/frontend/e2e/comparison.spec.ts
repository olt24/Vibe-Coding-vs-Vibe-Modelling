import { expect, test } from '@playwright/test';

test('the AC-5 run is compared with a running run that then finishes', async ({ page, request }) => {
  const stamp = Date.now();
  const start = async (data: Record<string, unknown>) =>
    (await (await request.post('/api/simulations', { data })).json()).simulationId as number;

  const ac5 = await start({ simulationName: 'AC-5 compare ' + stamp, allMachines: true, simulationSpeed: 100 });
  const ac6 = await start({
    simulationName: 'AC-6 compare ' + stamp, machineKeys: 'sortingLine,highBay', simulationSpeed: 10,
    redPackagesCount: 2, bluePackagesCount: 3,
  });

  await page.goto('/simulation/comparison');
  const left = page.getByTestId('side-left');
  const right = page.getByTestId('side-right');
  await left.getByTestId('compare-select').selectOption({ label: `#${ac5} AC-5 compare ${stamp}` });
  await right.getByTestId('compare-select').selectOption({ label: `#${ac6} AC-6 compare ${stamp}` });
  await expect(right.getByTestId('value-status')).toHaveText('running');

  await expect(left.getByTestId('value-status')).toHaveText('finished', { timeout: 10000 });
  const expected: Record<string, string> = {
    mode: 'full', total: '144', average: '24', throughput: '548.6', downtime: '0', processed: '12', errors: '0', machines: '6',
  };
  for (const [name, text] of Object.entries(expected)) {
    await expect(left.getByTestId('value-' + name)).toHaveText(text);
  }

  await left.getByTestId('compare-expand').click();
  const machines = left.getByTestId('compare-machine');
  await expect(machines).toHaveCount(6);
  const sorting = left.locator('[data-slot="sortingLine"] td');
  await expect(sorting.nth(1)).toHaveText('2'); // processed
  await expect(sorting.nth(4)).toHaveText('9000'); // plant duration
  await expect(sorting.nth(7)).toHaveText('16'); // consumption
  await expect(sorting.nth(8)).toHaveText('800.0'); // throughput

  await expect(right.getByTestId('value-status')).toHaveText('finished', { timeout: 20000 });
  await expect(right.getByTestId('value-mode')).toHaveText('partial');
  await expect(right.getByTestId('value-total')).toHaveText('120');
  await expect(right.getByTestId('value-machines')).toHaveText('2');
});
