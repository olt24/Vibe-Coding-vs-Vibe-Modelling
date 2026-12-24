import { expect, test } from '@playwright/test';

test('the AC-13 schedule gets the AC-14 suggestions; picking the best slot and saving confirms it', async ({ page, request }) => {
  for (const s of await (await request.get('/api/schedules')).json()) {
    await request.delete('/api/schedules/' + s.scheduleId);
  }
  const today = (await (await request.get('/api/schedules/occurrences?from=2000-01-01&to=2000-01-01')).json()).today;
  await request.post('/api/schedules', {
    data: { description: 'Belt check', machine: 'conveyorBelt', startDate: today, duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks' },
  });

  await page.goto('/scheduling');
  await page.getByTestId('unconfirmed-edit').click();
  await expect(page.getByTestId('window-start')).toHaveValue('08:00');
  await expect(page.getByTestId('window-end')).toHaveValue('16:00');

  const slots = page.getByTestId('slot-suggestion');
  await page.getByTestId('edit-duration').fill('120');
  await expect(slots).toHaveText(['Best: 23:00–01:00 · 6 % depletion', 'Alternative: 00:15–02:15 · 16 % depletion']);
  await page.getByTestId('edit-duration').fill('60');
  await expect(slots).toHaveText(['Best: 23:30–00:30 · 3 % depletion', 'Alternative: 00:30–01:30 · 12 % depletion']);
  await expect(page.getByTestId('profile-chart').locator('.main-svg').first()).toBeVisible();

  await slots.first().click();
  await expect(page.getByTestId('edit-time')).toHaveValue('23:30');
  await page.getByTestId('edit-save').click();
  await expect(page.getByTestId('upcoming-entry')).toContainText(`60 minutes · ${today} 23:30`);

  const [saved] = await (await request.get('/api/schedules')).json();
  expect(saved.exactTimeSpecified).toBe(true);
  expect(saved.startTime).toBe(`${today}T23:30`);
  expect(saved.duration).toBe(60);
});
