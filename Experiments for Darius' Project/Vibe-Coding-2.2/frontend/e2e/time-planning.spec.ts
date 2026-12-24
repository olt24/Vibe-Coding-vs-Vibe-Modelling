import { expect, test } from '@playwright/test';

const MACHINES = ['sortingLine', 'vacuumGripper1', 'conveyorBelt', 'vacuumGripper2', 'multiProcessing', 'highBay'];
const pad = (n: number) => String(n).padStart(2, '0');

test('AC-16: the timeline, the best hours, a draft that changes no schedule', async ({ page, request }) => {
  const now = new Date();
  const month = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
  const created = await request.post('/api/schedules', {
    data: { description: 'planning e2e', machine: 'highBay', startDate: `${month}-15`, duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks' },
  });
  expect(created.status()).toBe(201);

  const writes: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes('/api/') && r.method() !== 'GET') {
      writes.push(`${r.method()} ${r.url()}`);
    }
  });

  await page.goto('/scheduling/time-planning');
  await expect(page.locator('h1')).toHaveText('Time planning');
  await expect(page.locator('[data-testid=tp-chart].js-plotly-plot')).toHaveCount(1, { timeout: 15_000 });
  await expect(page.locator('[data-testid=tp-chart] svg.main-svg').first()).toBeVisible();

  // one timeline per machine: the best and second-best hours lie between 00:00 and 05:59 in the current month
  const seen: Record<string, string> = {};
  for (const machine of MACHINES) {
    await page.getByTestId('tp-machine').selectOption(machine);
    await expect(page.getByTestId('tp-best').getByTestId('tp-hour-date')).toContainText(month);
    for (const which of ['tp-best', 'tp-second']) {
      const range = await page.getByTestId(which).getByTestId('tp-hour-range').innerText();
      const from = Number(range.slice(0, 2));
      expect(from, `${machine} ${which} ${range}`).toBeLessThanOrEqual(5);
      expect(range).toBe(`${pad(from)}:00-${pad(from + 1)}:00`);
    }
    seen[machine] = `${await page.getByTestId('tp-best').getByTestId('tp-hour-date').innerText()} ${await page.getByTestId('tp-best').getByTestId('tp-hour-range').innerText()}`;
    // the API serves one point per hour of the month
    const points = (await (await request.get(`/api/schedules/timeline?machine=${machine}`)).json()).points;
    expect(points.length).toBe(new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() * 24);
  }

  // the schedules are listed read-only
  await expect(page.getByTestId('tp-schedule-row').filter({ hasText: 'planning e2e' })).toHaveCount(1);
  await expect(page.locator('[data-testid=tp-schedules] button')).toHaveCount(0);

  // applying records a draft and changes no schedule
  const before = await (await request.get('/api/schedules')).text();
  await page.getByTestId('tp-machine').selectOption('conveyorBelt');
  await expect(page.getByTestId('tp-best').getByTestId('tp-hour-date')).toContainText(month);
  const date = await page.getByTestId('tp-best').getByTestId('tp-hour-date').innerText();
  const range = await page.getByTestId('tp-best').getByTestId('tp-hour-range').innerText();
  await page.getByTestId('tp-apply-best').click();
  await expect(page.getByTestId('tp-draft')).toHaveCount(1);
  await expect(page.getByTestId('tp-draft')).toContainText(`ConveyorBelt #1: ${date} ${range}`);
  expect(await (await request.get('/api/schedules')).text()).toBe(before);
  expect(writes).toEqual([]);

  // the draft is gone after leaving the view
  await page.locator('nav a[href="/scheduling"]').click();
  await expect(page.locator('h1')).toHaveText('Scheduling overview');
  await page.locator('nav a[href="/scheduling/time-planning"]').click();
  await expect(page.getByTestId('tp-no-draft')).toBeVisible();
  await expect(page.getByTestId('tp-draft')).toHaveCount(0);

  // reopening gives the same values
  await page.reload();
  for (const machine of ['sortingLine', 'highBay']) {
    await page.getByTestId('tp-machine').selectOption(machine);
    const [date, range] = seen[machine].split(' ');
    await expect(page.getByTestId('tp-best').getByTestId('tp-hour-date')).toHaveText(date);
    await expect(page.getByTestId('tp-best').getByTestId('tp-hour-range')).toHaveText(range);
  }
  expect(writes).toEqual([]);
});
