import { expect, test } from '@playwright/test';

test.describe('simulation comparison', () => {
  test('two finished runs are compared side by side and their machine results expanded', async ({ page, request }) => {
    const start = async (name: string, extra: object) => {
      const response = await request.post('/api/simulations', {
        data: { simulationName: name, simulationSpeed: 1000, allMachines: true, redPackagesCount: 1, bluePackagesCount: 1, ...extra },
      });
      expect(response.status()).toBe(201);
      return (await response.json()).simulationId as number;
    };
    const idA = await start('compare AC-5', {});
    const idB = await start('compare partial', { allMachines: false, machineKeys: 'sortingLine,highBay', redPackagesCount: 2, bluePackagesCount: 3 });
    for (const id of [idA, idB]) {
      await expect.poll(async () => (await (await request.get(`/api/simulations/${id}`)).json()).state, { timeout: 30_000 }).toBe('FINISHED');
    }

    await page.goto('/simulation/comparison');
    await expect(page.locator('h1')).toHaveText('Simulation comparison');
    await page.getByTestId('compare-select-a').selectOption({ label: `#${idA} compare AC-5` });
    await page.getByTestId('compare-select-b').selectOption({ label: `#${idB} compare partial` });

    const a = page.getByTestId('compare-side-a');
    const b = page.getByTestId('compare-side-b');
    await expect(a.getByTestId('metric-status')).toHaveText('finished');
    await expect(a.getByTestId('metric-throughput')).toHaveText('548.6 pkg/h');
    await expect(a.getByTestId('metric-downtime')).toHaveText('0 s');
    await expect(a.getByTestId('metric-processed')).toHaveText('12');
    await expect(a.getByTestId('metric-errors')).toHaveText('0');
    await expect(a.getByTestId('metric-consumption')).toHaveText('144 Wh');
    await expect(a.getByTestId('metric-average-consumption')).toHaveText('24 Wh');
    await expect(a.getByTestId('metric-machines')).toHaveText('6');
    await expect(a.getByTestId('metric-mode')).toHaveText('full');
    await expect(b.getByTestId('metric-mode')).toHaveText('partial');
    await expect(b.getByTestId('metric-machines')).toHaveText('2');
    await expect(b.getByTestId('metric-processed')).toHaveText('10');

    await expect(a.getByTestId('machine-results')).toHaveCount(0);
    await a.getByTestId('machines-toggle').click();
    await expect(a.getByTestId('machine-result-row')).toHaveCount(6);
    await expect(b.getByTestId('machine-result-row')).toHaveCount(0);
    await b.getByTestId('machines-toggle').click();
    await expect(b.getByTestId('machine-result-row')).toHaveCount(2);
    await expect(a.getByTestId('machine-result-row').first()).toContainText('sortingLine');
  });
});
