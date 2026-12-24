import { expect, test } from '@playwright/test';

test('a new schedule is listed as unconfirmed, confirmed by editing its time, and deleted', async ({ page, request }) => {
  // the lists show only three entries, so start without the schedules of other tests
  for (const s of await (await request.get('/api/schedules')).json()) {
    await request.delete('/api/schedules/' + s.scheduleId);
  }
  const today = (await (await request.get('/api/schedules/occurrences?from=2000-01-01&to=2000-01-01')).json()).today;
  const description = 'Belt check ' + Date.now();
  await request.post('/api/schedules', {
    data: { description, machine: 'conveyorBelt', startDate: today, duration: 30, durationUnit: 'minutes', repeatEvery: 1, repeatUnit: 'weeks' },
  });

  await page.goto('/scheduling');
  const open = page.getByTestId('unconfirmed-entry').filter({ hasText: description });
  await expect(open).toContainText('ConveyorBelt');
  await expect(open).toContainText('30 minutes');
  await expect(open.getByTestId('warning-mark')).toBeVisible();
  await expect(page.getByTestId('upcoming-entry')).toHaveCount(0);

  const entry = page.locator(`[data-date="${today}"]`).getByTestId('occurrence').filter({ hasText: description });
  await entry.click();
  await expect(page.getByTestId('schedule-details-title')).toHaveText(description);
  await expect(page.getByTestId('schedule-apply')).toHaveText('no');
  await expect(page.getByTestId('schedule-hint')).toBeVisible();

  await page.getByTestId('schedule-edit').click();
  await expect(page.getByTestId('edit-time')).toHaveValue('00:00');
  await page.getByTestId('edit-time').fill('23:59');
  await page.getByTestId('edit-save').click();

  const upcoming = page.getByTestId('upcoming-entry').filter({ hasText: description });
  await expect(upcoming).toContainText(`${today} 23:59`);
  await expect(open).toHaveCount(0);
  await expect(entry).toContainText('23:59');
  await expect(entry.getByTestId('warning-mark')).toHaveCount(0);

  await entry.click();
  await expect(page.getByTestId('schedule-hint')).toHaveCount(0);
  await page.getByTestId('schedule-delete').click();
  await page.getByTestId('schedule-delete-confirm').click();
  await expect(page.getByTestId('schedule-details-title')).toHaveCount(0);
  await expect(upcoming).toHaveCount(0);
  await expect(page.getByTestId('occurrence').filter({ hasText: description })).toHaveCount(0);
});
