import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('a created schedule appears in the calendar with a warning mark and in the CSV (AC-13)', async ({ page, request }) => {
  const description = 'Belt check ' + Date.now();
  const today = new Date();
  const two = (n: number) => String(n).padStart(2, '0');
  const date = `${today.getFullYear()}-${two(today.getMonth() + 1)}-${two(today.getDate())}`;

  await page.goto('/scheduling');
  await page.getByTestId('schedule-description').fill(description);
  await page.getByTestId('schedule-machine').selectOption('conveyorBelt');
  await page.getByTestId('schedule-date').fill(date);
  await page.getByTestId('schedule-duration').fill('30');
  await page.getByTestId('schedule-repeat').fill('1');
  await page.getByTestId('schedule-create').click();

  const cell = page.locator(`[data-testid="calendar-day"][data-date="${date}"]`);
  const entry = cell.getByTestId('occurrence').filter({ hasText: description });
  await expect(entry).toHaveText(`00:00 ${description} - ConveyorBelt`);
  await expect(entry.getByTestId('warning-mark')).toBeVisible();
  await expect(page.getByTestId('schedule-description')).toHaveValue('');
  await expect(page.getByTestId('schedule-date')).toHaveValue('');

  const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('schedule-export').click()]);
  expect(download.suggestedFilename()).toBe('schedules.csv');
  const lines = readFileSync(await download.path(), 'utf-8').split('\n');
  expect(lines[0]).toBe('machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified');
  expect(lines).toContain(`"conveyorBelt","${description}","${date}T00:00","30","minutes","1","weeks","false"`);

  const until = `${today.getFullYear() + 3}-12-31`;
  const all = await (await request.get(`/api/schedules/occurrences?from=${date}&to=${until}`)).json();
  const mine = all.occurrences.filter((o: any) => o.description === description);
  expect(mine.length).toBe(105);
  expect(mine[0].start).toBe(date + 'T00:00');
});

test('invalid input creates nothing, and a schedule made elsewhere appears without reload', async ({ page, request }) => {
  await page.goto('/scheduling');
  const before = (await (await request.get('/api/schedules')).json()).length;
  await page.getByTestId('schedule-create').click();
  await expect(page.getByTestId('schedule-message')).toContainText('description');
  expect((await (await request.get('/api/schedules')).json()).length).toBe(before);

  const title = await page.getByTestId('calendar-title').textContent();
  await page.getByTestId('calendar-next').click();
  await expect(page.getByTestId('calendar-title')).not.toHaveText(title!);
  await page.getByTestId('calendar-today').click();
  await expect(page.getByTestId('calendar-title')).toHaveText(title!);

  const description = 'Elsewhere ' + Date.now();
  const today = (await (await request.get('/api/schedules/occurrences?from=2000-01-01&to=2000-01-01')).json()).today;
  await request.post('/api/schedules', {
    data: { description, machine: 'highBay', startDate: today, duration: 1, durationUnit: 'hours', repeatEvery: 1, repeatUnit: 'years' },
  });
  await expect(page.getByTestId('occurrence').filter({ hasText: description })).toBeVisible();
});
