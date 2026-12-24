import { expect, test } from '@playwright/test';

test('forwards /api requests to the backend', async ({ request }) => {
  const response = await request.get('/api/stats');

  expect(response.status()).toBe(200);
  // The tests do not assume an empty database, so only the shape is checked.
  expect(await response.json()).toEqual({
    healthScore: expect.any(Number),
    totalCo2Emissions: expect.any(Number),
    totalEnergyConsumption: expect.any(Number)
  });
});
