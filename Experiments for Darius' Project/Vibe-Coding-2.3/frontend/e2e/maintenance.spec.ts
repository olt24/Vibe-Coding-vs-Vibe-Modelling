import { expect, test } from '@playwright/test';

test('applying a schedule in the UI changes dashboard and machine details without reload (AC-15)', async ({ page, request }) => {
  for (const s of await (await request.get('/api/schedules')).json()) {
    await request.delete('/api/schedules/' + s.scheduleId);
  }
  const today: string = (await (await request.get('/api/schedules/occurrences?from=2000-01-01&to=2000-01-01')).json()).today;
  const shift = (days: number) => new Date(Date.parse(today + 'T00:00:00Z') + days * 86_400_000).toISOString().slice(0, 10);
  await request.post('/api/schedules', {
    data: { description: 'AC-15', machine: 'conveyorBelt', startDate: shift(-10), duration: 30, durationUnit: 'minutes', repeatEvery: 30, repeatUnit: 'days' },
  });

  const dashboard = await page.context().newPage();
  await dashboard.goto('/dashboard');
  await expect(dashboard.getByTestId('health-score')).toBeVisible();

  await page.goto('/scheduling');
  await page.getByTestId('unconfirmed-edit').click();
  await page.getByTestId('edit-apply').check();
  await page.getByTestId('edit-save').click();

  await expect(dashboard.getByTestId('health-score')).toContainText('67');
  await dashboard.getByTestId('strip-entry').filter({ hasText: 'ConveyorBelt #1' }).click();
  await expect(dashboard.getByTestId('detail-Last maintenance')).toHaveText(shift(-10));
  await expect(dashboard.getByTestId('detail-Maintenance due')).toHaveText(shift(20));
});
