import { expect, test } from '@playwright/test';

// Named to run last: applying a schedule changes the maintenance dates of a machine for the rest of the backend's life.
const pad = (n: number) => String(n).padStart(2, '0');
const day = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

test('AC-15: an applied schedule sets the maintenance dates and the health score without a reload', async ({ page, request }) => {
  for (const s of await (await request.get('/api/schedules')).json()) {
    expect((await request.delete(`/api/schedules/${s.id}`)).status()).toBe(204);
  }
  const start = day(-10);
  const created = await request.post('/api/schedules', {
    data: { description: 'AC-15 belt', machine: 'conveyorBelt', startDate: start, duration: 30, durationUnit: 'minutes', repeatEvery: 30, repeatUnit: 'days' },
  });
  const id = (await created.json()).id as number;

  // the dashboard is open; nothing is applied yet
  await page.goto('/dashboard');
  await expect(page.getByTestId('strip-entry')).toHaveCount(6);
  await page.evaluate(() => ((window as unknown as { __marker: number }).__marker = 1));
  await expect(page.getByTestId('health-score')).toHaveText('N/A');

  // edit it in the dialog and apply it to monitoring
  await page.locator('nav a[href="/scheduling"]').click();
  await page.locator(`[data-testid=unconfirmed-item][data-schedule="${id}"]`).getByTestId('unconfirmed-edit').click();
  await page.getByTestId('se-applied').check();
  await page.getByTestId('se-save').click();
  await expect(page.getByTestId('schedule-edit')).toHaveCount(0);

  // the monitoring details show the dates, the dashboard the score, all without a page reload
  await page.locator('nav a[href="/monitoring"]').click();
  await page.locator('[data-testid=machine-card][data-machine=ConveyorBelt01]').click();
  const rows = page.getByTestId('detail-row');
  await expect(rows.filter({ hasText: 'Last maintenance' }).locator('dd')).toHaveText(start);
  await expect(rows.filter({ hasText: 'Maintenance due' }).locator('dd')).toHaveText(day(20));
  await page.getByTestId('machine-details-close').click();
  await page.locator('nav a[href="/dashboard"]').click();
  await expect(page.getByTestId('health-score')).toHaveText('67%');
  expect(await page.evaluate(() => (window as unknown as { __marker: number }).__marker)).toBe(1);

  // other machines are untouched; deleting the schedule keeps the dates
  expect((await request.delete(`/api/schedules/${id}`)).status()).toBe(204);
  const machines = await (await request.get('/api/machines')).json();
  const belt = machines.find((m: { machineId: string }) => m.machineId === 'ConveyorBelt01');
  expect(belt.lastMaintenance).toBe(start);
  expect(belt.maintenanceDue).toBe(day(20));
  const others = machines.filter((m: { machineId: string }) => m.machineId !== 'ConveyorBelt01');
  expect(others.every((m: { lastMaintenance: string; maintenanceDue: string }) => m.lastMaintenance === 'Never' && m.maintenanceDue === 'Unknown')).toBe(true);
});
