import { expect, test } from '@playwright/test';

test('a suggested hour becomes a draft only; schedules stay unchanged and the draft goes with the view', async ({ page, request }) => {
  const description = 'Planning ' + Date.now();
  const today = (await (await request.get('/api/schedules/occurrences?from=2000-01-01&to=2000-01-01')).json()).today;
  await request.post('/api/schedules', {
    data: { description, machine: 'highBay', startDate: today, duration: 1, durationUnit: 'hours', repeatEvery: 1, repeatUnit: 'weeks' },
  });
  const before = await (await request.get('/api/schedules')).json();
  const writes: string[] = [];
  page.on('request', (r) => r.method() !== 'GET' && writes.push(r.method() + ' ' + r.url()));

  await page.goto('/scheduling/time-planning');
  await expect(page.getByTestId('planning-schedule').filter({ hasText: description })).toBeVisible();

  for (const machine of ['sortingLine', 'vacuumGripper1', 'conveyorBelt', 'vacuumGripper2', 'multiProcessing', 'highBay']) {
    await page.getByTestId('planning-machine').selectOption(machine);
    const ranges = page.getByTestId('suggestion-range');
    await expect(ranges).toHaveCount(2);
    for (const range of await ranges.allTextContents()) {
      expect(range.trim()).toMatch(/^\d{4}-\d{2}-\d{2}, 0[0-5]:00–0[1-6]:00$/);
    }
  }
  await expect(page.getByTestId('timeline-chart').locator('.main-svg').first()).toBeVisible();
  const first = await page.getByTestId('suggestion-range').first().textContent();

  await page.getByTestId('suggestion-apply').first().click();
  await expect(page.getByTestId('draft')).toContainText('HighBay: ' + first!.trim());
  expect(writes).toEqual([]);
  expect(await (await request.get('/api/schedules')).json()).toEqual(before);

  await page.getByRole('link', { name: 'Scheduling', exact: true }).click();
  await page.getByRole('link', { name: 'Time Planning' }).click();
  await expect(page.getByTestId('draft')).toHaveCount(0);
  await page.getByTestId('planning-machine').selectOption('highBay');
  await expect(page.getByTestId('suggestion-range').first()).toHaveText(first!.trim()); // same values on reopening
});
