import { expect, test } from '@playwright/test';
import { readFileSync } from 'fs';

const pad = (n: number) => String(n).padStart(2, '0');

test.describe('scheduling overview', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/scheduling');
    await expect(page.getByTestId('schedule-form')).toBeVisible();
  });

  test('a schedule is created, appears in the calendar with a warning mark and is exported', async ({ page }) => {
    const today = new Date();
    const typed = `${pad(today.getMonth() + 1)}/${pad(today.getDate())}/${today.getFullYear()}`;
    const iso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

    await page.getByTestId('sch-description').fill('Belt check e2e');
    await page.getByTestId('sch-machine').selectOption('conveyorBelt');
    await page.getByTestId('sch-date').fill(typed);
    await page.getByTestId('sch-date').press('Tab');
    await page.getByTestId('sch-duration').fill('30');
    await page.getByTestId('sch-every').fill('1');
    await page.getByTestId('sch-every-unit').selectOption('weeks');
    await page.getByTestId('sch-create').click();

    // the form is cleared
    await expect(page.getByTestId('sch-description')).toHaveValue('');
    await expect(page.getByTestId('sch-duration')).toHaveValue('');
    await expect(page.getByTestId('sch-error')).toHaveCount(0);

    // the first occurrence is on that day at 00:00 with a warning mark
    const day = page.locator(`[data-testid=cal-day][data-date="${iso}"]`);
    const chip = day.getByTestId('cal-occurrence').filter({ hasText: 'Belt check e2e' });
    await expect(chip).toHaveCount(1);
    await expect(chip).toContainText('00:00 Belt check e2e · ConveyorBelt #1');
    await expect(chip.getByTestId('cal-warning')).toHaveCount(1);
    await expect(chip).toHaveAttribute('data-unconfirmed', 'true');

    // the following weekly occurrences are in later months: 105 in all
    const response = await page.request.get(`/api/schedules/occurrences?from=${iso}&to=${today.getFullYear() + 3}-12-31`);
    const own = (await response.json()).filter((o: { description: string }) => o.description === 'Belt check e2e');
    expect(own.length).toBe(105);
    expect(own[0].startTime).toBe(`${iso}T00:00`);

    // the CSV export
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('sch-export').click()]);
    expect(download.suggestedFilename()).toBe('schedules.csv');
    const csv = readFileSync((await download.path())!, 'utf-8');
    const lines = csv.split('\n');
    expect(lines[0]).toBe('machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified');
    expect(lines).toContain(`"conveyorBelt","Belt check e2e","${iso}T00:00","30","minutes","1","weeks","false"`);
  });

  test('invalid input shows a message and creates nothing', async ({ page }) => {
    const before = (await (await page.request.get('/api/schedules')).json()).length;
    await page.getByTestId('sch-create').click();
    await expect(page.getByTestId('sch-error')).toContainText('description');
    await page.getByTestId('sch-description').fill('no machine');
    await page.getByTestId('sch-create').click();
    await expect(page.getByTestId('sch-error')).toContainText('machine');
    expect((await (await page.request.get('/api/schedules')).json()).length).toBe(before);
  });

  test('the calendar moves between months and back to today', async ({ page }) => {
    const title = await page.getByTestId('cal-title').innerText();
    await page.getByTestId('cal-next').click();
    await expect(page.getByTestId('cal-title')).not.toHaveText(title);
    await page.getByTestId('cal-prev').click();
    await page.getByTestId('cal-prev').click();
    await expect(page.getByTestId('cal-title')).not.toHaveText(title);
    await page.getByTestId('cal-today').click();
    await expect(page.getByTestId('cal-title')).toHaveText(title);
  });

  test('a day with many occurrences shows three and a "+n more" control', async ({ page }) => {
    const today = new Date();
    const iso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
    const response = await page.request.post('/api/schedules', {
      data: { description: 'hourly e2e', machine: 'highBay', startDate: iso, duration: 1, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'hours' },
    });
    expect(response.status()).toBe(201);
    await page.reload();
    const day = page.locator(`[data-testid=cal-day][data-date="${iso}"]`);
    await expect(day.getByTestId('cal-occurrence')).toHaveCount(3);
    await expect(day.getByTestId('cal-more')).toHaveText(/\+\d+ more/); // other tests may have schedules on this day too
    await day.getByTestId('cal-more').click();
    await expect(day.getByTestId('cal-occurrence').filter({ hasText: 'hourly e2e' })).toHaveCount(24);
  });

  test('an occurrence is opened, its time edited so it moves to the confirmed list, and then deleted', async ({ page }) => {
    // start from an empty set of schedules, so that the lists show only this one
    for (const s of await (await page.request.get('/api/schedules')).json()) {
      expect((await page.request.delete(`/api/schedules/${s.id}`)).status()).toBe(204);
    }
    const today = new Date();
    const iso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
    const created = await page.request.post('/api/schedules', {
      data: { description: 'edit flow e2e', machine: 'sortingLine', startDate: iso, duration: 45, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks' },
    });
    const id = (await created.json()).id as number;
    await page.reload();

    // it is listed as unconfirmed (AC-13) with a warning mark and no confirmed schedule exists
    const unconfirmed = page.locator(`[data-testid=unconfirmed-item][data-schedule="${id}"]`);
    await expect(unconfirmed).toHaveCount(1);
    await expect(unconfirmed).toContainText('SortingLine #1');
    await expect(unconfirmed).toContainText('45 minutes');
    await expect(unconfirmed.getByTestId('unconfirmed-warning')).toHaveCount(1);
    await expect(page.getByTestId('confirmed-item')).toHaveCount(0);

    // open the occurrence of today
    const day = page.locator(`[data-testid=cal-day][data-date="${iso}"]`);
    await day.getByTestId('cal-occurrence').first().click();
    await expect(page.getByTestId('sd-description')).toHaveText('edit flow e2e');
    await expect(page.getByTestId('sd-machine')).toHaveText('SortingLine #1');
    await expect(page.getByTestId('sd-duration')).toHaveText('45 minutes');
    await expect(page.getByTestId('sd-interval')).toHaveText('every 1 week');
    await expect(page.getByTestId('sd-applied')).toHaveText('no');
    await expect(page.getByTestId('sd-hint')).toBeVisible();

    // edit the time
    await page.getByTestId('sd-edit').click();
    await expect(page.getByTestId('schedule-edit')).toBeVisible();
    await page.getByTestId('se-time').fill('06:30');
    await page.getByTestId('se-save').click();
    await expect(page.getByTestId('schedule-edit')).toHaveCount(0);

    // it moved to the confirmed list
    await expect(unconfirmed).toHaveCount(0);
    const confirmed = page.locator(`[data-testid=confirmed-item][data-schedule="${id}"]`);
    await expect(confirmed).toHaveCount(1);
    await expect(confirmed.getByTestId('confirmed-next')).toHaveText(/ 06:30$/);
    await expect(day.getByTestId('cal-occurrence').first()).toContainText('06:30 edit flow e2e');
    await expect(day.getByTestId('cal-occurrence').first()).toHaveAttribute('data-unconfirmed', 'false');
    await expect(day.getByTestId('cal-warning')).toHaveCount(0);

    // delete it, with a confirmation
    await day.getByTestId('cal-occurrence').first().click();
    await expect(page.getByTestId('sd-hint')).toHaveCount(0);
    await page.getByTestId('sd-delete').click();
    await page.getByTestId('sd-delete-confirm').click();
    await expect(page.getByTestId('schedule-details')).toHaveCount(0);
    await expect(confirmed).toHaveCount(0);
    await expect(day.getByTestId('cal-occurrence')).toHaveCount(0);
    expect((await (await page.request.get('/api/schedules')).json()).length).toBe(0);
  });

  test('AC-14: suggested slots for 120 and 60 minutes, the best one picked and saved', async ({ page }) => {
    for (const s of await (await page.request.get('/api/schedules')).json()) {
      expect((await page.request.delete(`/api/schedules/${s.id}`)).status()).toBe(204);
    }
    const today = new Date();
    const iso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
    const created = await page.request.post('/api/schedules', {
      data: { description: 'Belt check', machine: 'conveyorBelt', startDate: iso, duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks' },
    });
    const id = (await created.json()).id as number;
    await page.reload();

    await page.locator(`[data-testid=unconfirmed-item][data-schedule="${id}"]`).getByTestId('unconfirmed-edit').click();
    await expect(page.getByTestId('se-window-start')).toHaveValue('08:00');
    await expect(page.getByTestId('se-window-end')).toHaveValue('16:00');
    await expect(page.locator('[data-testid=se-chart].js-plotly-plot')).toHaveCount(1, { timeout: 15_000 }); // Plotly marks its host
    await expect(page.locator('[data-testid=se-chart] svg.main-svg').first()).toBeVisible();

    await page.getByTestId('se-duration').fill('120');
    await expect(page.getByTestId('se-slot-best-range')).toHaveText('23:00-01:00');
    await expect(page.getByTestId('se-slot-best-depletion')).toHaveText('6 %');
    await expect(page.getByTestId('se-slot-alt-range')).toHaveText('00:15-02:15');
    await expect(page.getByTestId('se-slot-alt-depletion')).toHaveText('16 %');

    await page.getByTestId('se-duration').fill('60');
    await expect(page.getByTestId('se-slot-best-range')).toHaveText('23:30-00:30');
    await expect(page.getByTestId('se-slot-best-depletion')).toHaveText('3 %');
    await expect(page.getByTestId('se-slot-alt-range')).toHaveText('00:30-01:30');
    await expect(page.getByTestId('se-slot-alt-depletion')).toHaveText('12 %');

    // a different window changes the chart and the suggestions
    await page.getByTestId('se-window-start').fill('22:00');
    await page.getByTestId('se-window-end').fill('06:00');
    await expect(page.getByTestId('se-slot-best-range')).toHaveText('13:30-14:30');
    await page.getByTestId('se-window-start').fill('08:00');
    await page.getByTestId('se-window-end').fill('16:00');
    await expect(page.getByTestId('se-slot-best-range')).toHaveText('23:30-00:30');

    // pick the best slot: only the time of day changes; save
    await page.getByTestId('se-slot-best').click();
    await expect(page.getByTestId('se-time')).toHaveValue('23:30');
    await page.getByTestId('se-save').click();
    await expect(page.getByTestId('schedule-edit')).toHaveCount(0);

    const saved = (await (await page.request.get('/api/schedules')).json())[0];
    expect(saved.startTime).toBe(`${iso}T23:30`);
    expect(saved.duration).toBe(60);
    expect(saved.durationUnit).toBe('minutes');
    expect(saved.exactTimeSpecified).toBe(true);
    await expect(page.locator(`[data-testid=confirmed-item][data-schedule="${id}"]`)).toHaveCount(1);
  });
});
