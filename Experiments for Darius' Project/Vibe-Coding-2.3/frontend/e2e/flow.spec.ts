import { expect, test } from '@playwright/test';

test('machine flow draws six nodes and six edges and a legend of seven states', async ({ page }) => {
  await page.goto('/monitoring/flow');
  await expect(page.getByTestId('view-title')).toHaveText('Machine Flow');
  await expect(page.getByTestId('flow-node')).toHaveCount(6);
  await expect(page.getByTestId('flow-edge')).toHaveCount(6);
  await expect(page.getByTestId('legend-entry')).toHaveCount(7);
  await expect(page.getByTestId('flow-node').first()).toContainText('SortingLine #1');
  // every machine starts stopped, so all nodes carry the same state and a fill colour
  for (const node of await page.getByTestId('flow-node').all()) {
    await expect(node).toHaveAttribute('data-state', 'STOPPED');
    await expect(node.locator('rect')).toHaveAttribute('fill', /^#[0-9a-f]{6}$/);
  }
});

test('a flow node opens the machine details', async ({ page }) => {
  await page.goto('/monitoring/flow');
  await page.getByTestId('flow-node').nth(5).click();
  await expect(page.getByTestId('details-title')).toHaveText('HighBay #1');
  await expect(page.getByTestId('detail-Cantilever forward')).toBeVisible();
  await page.getByTestId('details-close').click();
  await expect(page.getByTestId('details-title')).toHaveCount(0);
});
