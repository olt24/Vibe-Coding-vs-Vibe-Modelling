import { expect, Page, test } from '@playwright/test';
import { readFileSync } from 'fs';

/** The day by the backend's clock, which the calendar opens on. */
async function backendToday(page: Page): Promise<string> {
  return (await (await page.request.get('/api/schedules/occurrences')).json()).today;
}

async function openOverview(page: Page): Promise<void> {
  await page.goto('/scheduling');
  await expect(page.locator('app-calendar [data-field="month"]')).toBeVisible();
}

async function choose(page: Page, name: string, option: string): Promise<void> {
  await page.locator(`mat-select[name="${name}"]`).click();
  await page.getByRole('option', { name: option, exact: true }).click();
  // The options stay in the page while their panel closes.
  await expect(page.getByRole('option')).toHaveCount(0);
}

test('creates a schedule, shows it with a warning mark and exports it', async ({ page }, testInfo) => {
  await openOverview(page);
  const today = await backendToday(page);
  // Tests do not assume an empty database, so the schedule gets a description of its own.
  const description = `Belt check ${Date.now()}`;
  await page.evaluate(() => Object.assign(window, { loadedOnce: true }));

  await page.getByLabel('Description').fill(description);
  await choose(page, 'machine', 'ConveyorBelt #1');
  await page.getByLabel('Start date').fill(today);
  await page.getByLabel('Duration', { exact: true }).fill('30');
  await page.getByLabel('Repeat every').fill('1');
  await page.getByRole('button', { name: 'Create schedule' }).click();

  await expect(page.getByLabel('Description')).toHaveValue('');
  const day = page.locator(`[data-day="${today}"]`);
  // Other tests may have filled the day; its further entries are shown on demand.
  const more = day.locator('.more');
  const entry = day.locator('.occurrence', { hasText: description });
  await expect(entry.or(more)).not.toHaveCount(0);
  if ((await entry.count()) === 0) {
    await more.click();
  }
  await expect(entry).toContainText('00:00');
  await expect(entry).toContainText('ConveyorBelt #1');
  await expect(entry.getByRole('img', { name: 'Time not confirmed' })).toBeVisible();
  expect(await page.evaluate(() => 'loadedOnce' in window)).toBe(true);

  const downloading = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Export schedules (CSV)' }).click();
  const download = await downloading;
  expect(download.suggestedFilename()).toBe('schedules.csv');
  const path = testInfo.outputPath('schedules.csv');
  await download.saveAs(path);
  const lines = readFileSync(path, 'utf-8').split('\n');
  expect(lines[0]).toBe('machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified');
  expect(lines).toContain(`"conveyorBelt","${description}","${today}T00:00","30","minutes","1","weeks","false"`);
});

test('moves through the months and back to today', async ({ page }) => {
  await openOverview(page);
  const month = page.locator('app-calendar [data-field="month"]');
  const current = await month.innerText();

  await page.getByRole('button', { name: 'Next month' }).click();
  await expect(month).not.toHaveText(current);
  await page.getByRole('button', { name: 'Today' }).click();

  await expect(month).toHaveText(current);
  await expect(page.locator('app-calendar .day.today')).toHaveCount(1);
});

test('refuses an incomplete schedule with a message and creates nothing', async ({ page }) => {
  await openOverview(page);
  const count = async () => ((await (await page.request.get('/api/schedules')).json()) as unknown[]).length;
  const before = await count();

  await page.getByLabel('Description').fill('no machine');
  await page.getByRole('button', { name: 'Create schedule' }).click();

  await expect(page.getByRole('alert')).toContainText('machine');
  await page.waitForTimeout(500);
  expect(await count()).toBe(before);
});

test('opens an occurrence, sets its time so that it moves to the confirmed list, and deletes it', async ({ page }) => {
  const today = await (async () => (await (await page.request.get('/api/schedules/occurrences')).json()).today)();
  const description = `Lube ${Date.now()}`;
  const created = await (
    await page.request.post('/api/schedules', {
      data: { description, machine: 'highBay', startDate: today, duration: 15, durationUnit: 'minutes',
        repeatEvery: 1, repeatUnit: 'weeks' }
    })
  ).json();
  await openOverview(page);
  await page.evaluate(() => Object.assign(window, { loadedOnce: true }));
  const day = page.locator(`[data-day="${today}"]`);
  const entry = day.locator('.occurrence', { hasText: description });
  /** Selects the occurrence of today; a crowded day shows it only on demand. */
  const openOccurrence = async () => {
    await expect(entry.or(day.locator('.more'))).not.toHaveCount(0);
    if ((await entry.count()) === 0) {
      await day.locator('.more').click();
    }
    await entry.click();
  };
  const dialog = page.locator('mat-dialog-container');

  await openOccurrence();
  await expect(dialog.locator('[data-field="machine"]')).toHaveText('HighBay #1');
  await expect(dialog.locator('[data-field="duration"]')).toHaveText('15 minutes');
  await expect(dialog.locator('[data-field="hint"]')).toContainText('not confirmed');
  await dialog.getByRole('button', { name: 'Edit' }).click();
  await dialog.getByLabel('Start time').fill('23:59');
  await dialog.getByRole('button', { name: 'Save' }).click();
  await expect(dialog).toHaveCount(0);

  const confirmed = page.locator(`[data-list="confirmed"] li[data-schedule="${created.id}"]`);
  // Today's occurrence, or in the last minute of the day next week's.
  await expect(confirmed.locator('[data-field="next"]')).toHaveText(/^\d{4}-\d{2}-\d{2} 23:59$/);
  await expect(page.locator(`[data-list="unconfirmed"] li[data-schedule="${created.id}"]`)).toHaveCount(0);
  await expect(entry.getByRole('img', { name: 'Time not confirmed' })).toHaveCount(0);

  await openOccurrence();
  await expect(dialog.locator('[data-field="hint"]')).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Delete' }).click();
  await dialog.getByRole('button', { name: 'Delete' }).click();

  await expect(dialog).toHaveCount(0);
  await expect(confirmed).toHaveCount(0);
  await expect(entry).toHaveCount(0);
  expect(await page.evaluate(() => 'loadedOnce' in window)).toBe(true);
});

test('picks a suggested slot while editing and saves it', async ({ page }) => {
  const today = (await (await page.request.get('/api/schedules/occurrences')).json()).today;
  const description = `Slot ${Date.now()}`;
  const created = await (
    await page.request.post('/api/schedules', {
      data: { description, machine: 'sortingLine', startDate: today, duration: 120, durationUnit: 'minutes',
        repeatEvery: 1, repeatUnit: 'weeks' }
    })
  ).json();
  await openOverview(page);
  const day = page.locator(`[data-day="${today}"]`);
  const entry = day.locator('.occurrence', { hasText: description });
  await expect(entry.or(day.locator('.more'))).not.toHaveCount(0);
  if ((await entry.count()) === 0) {
    await day.locator('.more').click();
  }
  await entry.click();
  const dialog = page.locator('mat-dialog-container');
  await dialog.getByRole('button', { name: 'Edit' }).click();

  const slots = dialog.locator('[data-field="range"]');
  await expect(slots).toHaveText(['23:00–01:00', '00:15–02:15']);
  await expect(dialog.locator('app-plot .js-plotly-plot')).toBeVisible();
  await dialog.getByLabel('Duration', { exact: true }).fill('60');
  await expect(slots).toHaveText(['23:30–00:30', '00:30–01:30']);
  await dialog.getByRole('button', { name: 'Pick 23:30–00:30' }).click();
  await expect(dialog.getByLabel('Start time')).toHaveValue('23:30');
  await dialog.getByRole('button', { name: 'Save' }).click();
  await expect(dialog).toHaveCount(0);

  const saved = ((await (await page.request.get('/api/schedules')).json()) as { id: number }[]).find(
    each => each.id === created.id
  );
  expect(saved).toMatchObject({ exactTimeSpecified: true, startTime: `${today}T23:30`, duration: 60 });
});

const machines = [
  ['sortingLine', 'SortingLine #1'],
  ['vacuumGripper1', 'VacuumGripper #1'],
  ['conveyorBelt', 'ConveyorBelt #1'],
  ['vacuumGripper2', 'VacuumGripper #2'],
  ['multiProcessing', 'MultiProcessingwithOven #1'],
  ['highBay', 'HighBay #1']
];

async function pickMachine(page: Page, label: string): Promise<void> {
  await page.locator('mat-select[name="machine"]').click();
  await page.getByRole('option', { name: label, exact: true }).click();
  await expect(page.getByRole('option')).toHaveCount(0);
}

test('shows the month timeline and night-time best hours for every machine (AC-16)', async ({ page }) => {
  await page.goto('/scheduling/time-planning');
  await expect(page.getByText('Pick a machine')).toBeVisible();

  for (const [key, label] of machines) {
    await pickMachine(page, label);
    await expect(page.locator('[data-section="timeline"] .js-plotly-plot')).toBeVisible();
    for (const hour of ['best', 'secondBest']) {
      await expect(page.locator(`[data-hour="${hour}"] [data-field="range"]`)).toHaveText(/^0[0-5]:00–0[1-6]:00$/);
    }
    const timeline = await (await page.request.get(`/api/schedules/timeline?machine=${key}`)).json();
    const days = new Date(timeline.year, timeline.month, 0).getDate();
    expect(timeline.points).toHaveLength(days * 24);
    expect(timeline.best.score).toBeLessThanOrEqual(timeline.secondBest.score);
    // Reopening gives the same values.
    expect(await (await page.request.get(`/api/schedules/timeline?machine=${key}`)).json()).toEqual(timeline);
  }
});

test('applies a suggested hour as a draft and leaves the schedules unchanged', async ({ page }) => {
  const before = await (await page.request.get('/api/schedules')).json();
  const writes: string[] = [];
  page.on('request', request => {
    if (request.url().includes('/api/') && request.method() !== 'GET') {
      writes.push(`${request.method()} ${request.url()}`);
    }
  });
  await page.goto('/scheduling/time-planning');
  await pickMachine(page, 'HighBay #1');
  await expect(page.locator('[data-hour="best"]')).toBeVisible();
  const date = await page.locator('[data-hour="best"] [data-field="date"]').innerText();
  const range = await page.locator('[data-hour="best"] [data-field="range"]').innerText();

  await page.locator('[data-hour="best"] [data-action="apply"]').click();

  await expect(page.locator('[data-field="draft"]')).toHaveCount(1);
  await expect(page.locator('[data-field="draft"]')).toContainText(`${date}, ${range}`);
  expect(writes).toEqual([]);
  expect(await (await page.request.get('/api/schedules')).json()).toEqual(before);

  // The draft belongs to the open view only.
  await page.getByRole('navigation').locator('a[data-path="/scheduling"]').click();
  await expect(page).toHaveURL('/scheduling');
  await page.getByRole('navigation').locator('a[data-path="/scheduling/time-planning"]').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Time planning');
  await expect(page.locator('[data-field="draft"]')).toHaveCount(0);
});
