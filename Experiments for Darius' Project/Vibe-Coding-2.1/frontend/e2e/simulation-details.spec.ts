import { APIRequestContext, expect, Page, test } from '@playwright/test';

interface Run {
  simulationId: number;
  name: string;
  state: string;
}

/** Starts a run over the API; tests do not assume an empty database, so each gets a name of its own. */
async function startRun(request: APIRequestContext, fields: object): Promise<Run> {
  const response = await request.post('/api/simulations', {
    data: { simulationName: `details ${Date.now()}`, ...fields }
  });
  expect(response.status()).toBe(201);
  return response.json();
}

async function openDetails(page: Page, simulationId: number) {
  await page.getByRole('button', { name: `Details of run ${simulationId}`, exact: true }).click();
  return page.locator('mat-dialog-container');
}

test('stops a long run started from the form and restarts it', async ({ page, request }) => {
  await page.goto('/simulation');
  const nameField = page.getByLabel('Name', { exact: true });
  await expect(nameField).toHaveValue(/^Simulation \d+$/);
  const name = `long ${Date.now()}`;
  await nameField.fill(name);
  await page.getByLabel('Full run').check();
  await page.getByLabel('Red workpieces').fill('50');
  await page.getByRole('button', { name: 'Start run' }).click();

  await page.locator('tbody tr', { hasText: name }).getByRole('button', { name: /^Details/ }).click();
  const dialog = page.locator('mat-dialog-container');
  const summary = dialog.locator('[data-field="summary"]');
  await expect(summary).toHaveText(/^Running for \d+ s$/);
  await expect(dialog.locator('[data-field="mode"]')).toHaveText('full');
  await expect(dialog.locator('li[data-slot]')).toHaveCount(6);
  const sortingLine = dialog.locator('li[data-slot="sortingLine"]');
  await expect(sortingLine.locator('.line'), 'logs are collapsed').toHaveCount(0);
  await sortingLine.getByRole('button', { name: /Show log/ }).click();
  await expect(sortingLine.locator('.line').first()).toContainText('Tool swap to red');

  await dialog.getByRole('button', { name: 'Stop' }).click();

  await expect(summary).toHaveText(/^Stopped by user after \d+ s$/, { timeout: 2_000 });
  await expect(sortingLine.locator('[data-field="state"]')).toHaveText('ERROR');
  await expect(sortingLine.locator('.line').last()).toContainText('Stopped by user');
  const stoppedId = await dialog.locator('[data-field="id"]').innerText();

  await dialog.getByRole('button', { name: 'Restart' }).click();

  await expect(dialog.locator('[data-field="id"]')).not.toHaveText(stoppedId);
  await expect(summary).toHaveText(/^Running for \d+ s$/);
  const restartedId = Number(await dialog.locator('[data-field="id"]').innerText());
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('tbody tr', { hasText: name })).toHaveCount(2);
  await request.post(`/api/simulations/${restartedId}/stop`);
});

test('stays usable during a fast verbose run and bounds its logs', async ({ page, request }) => {
  await page.goto('/simulation');
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue(/^Simulation \d+$/);
  const run = await startRun(request, {
    machineKeys: 'multiProcessing,highBay',
    simulationSpeed: 10000,
    redPackagesCount: 2000,
    bluePackagesCount: 2000,
    verboseLog: true
  });

  const dialog = await openDetails(page, run.simulationId);
  const slots = ['multiProcessing', 'highBay'].map(key => dialog.locator(`li[data-slot="${key}"]`));
  for (const slot of slots) {
    await slot.getByRole('button', { name: /Show log/ }).click();
  }

  // The UI answers while lines keep coming.
  await expect(slots[0].locator('.line').first()).toContainText('lines skipped', { timeout: 5_000 });
  const asked = Date.now();
  await slots[1].getByRole('button', { name: /Hide log/ }).click();
  await slots[1].getByRole('button', { name: /Show log/ }).click();
  expect(Date.now() - asked).toBeLessThan(2_000);

  await expect(dialog.locator('[data-field="summary"]')).toHaveText(/^Completed in \d+ s$/, { timeout: 30_000 });
  for (const slot of slots) {
    await expect(slot.locator('.line')).toHaveCount(400);
    await expect(slot.locator('.line').first()).toContainText('lines skipped');
    await expect(slot.locator('.line').last()).toContainText('Slot finished: 4000/4000 workpieces');
  }
});

test('keeps the summary on screen while the details are scrolled', async ({ page, request }) => {
  await page.setViewportSize({ width: 900, height: 420 });
  await page.goto('/simulation');
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue(/^Simulation \d+$/);
  const run = await startRun(request, { allMachines: true, simulationSpeed: 10000, verboseLog: true });
  const dialog = await openDetails(page, run.simulationId);
  const summary = dialog.locator('[data-field="summary"]');
  await expect(summary).toHaveText(/^Completed in \d+ s$/);
  await dialog.locator('li[data-slot="sortingLine"]').getByRole('button', { name: /Show log/ }).click();

  await dialog.locator('mat-dialog-content').evaluate(content => (content.scrollTop = content.scrollHeight));

  await expect(dialog.locator('li[data-slot="highBay"] [data-field="state"]')).toBeInViewport();
  await expect(dialog.locator('li[data-slot="sortingLine"] [data-field="name"]')).not.toBeInViewport();
  await expect(summary).toBeInViewport({ ratio: 1 });
});
