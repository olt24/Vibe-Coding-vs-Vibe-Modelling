import { expect, test } from '@playwright/test';

test('the form estimates both AC-11 setups while they are configured', async ({ page }) => {
  await page.goto('/simulation');
  await expect(page.getByTestId('estimate')).toHaveCount(0); // partial with no machine yet
  await page.getByTestId('mode-full').check();
  await expect(page.getByTestId('estimate-plant')).toHaveText('89 s');
  await expect(page.getByTestId('estimate-real')).toHaveText('89 s');

  await page.getByTestId('mode-partial').check();
  await page.getByTestId('machine-multiProcessing').check();
  await page.getByTestId('field-red').fill('10');
  await page.getByTestId('field-blue').fill('10');
  await page.getByTestId('field-order').selectOption('RANDOM');
  await page.getByTestId('field-error').fill('10');
  await page.getByTestId('field-recovery').fill('10');
  await page.getByTestId('field-speed').selectOption({ label: '100' });
  await expect(page.getByTestId('estimate-plant')).toHaveText('420 s');
  await expect(page.getByTestId('estimate-real')).toHaveText('4.2 s');
  await expect(page.getByTestId('estimate-long')).toHaveCount(0);

  await page.getByTestId('field-speed').selectOption({ label: '1' });
  await expect(page.getByTestId('estimate-long')).toHaveCount(0); // 420 s is under 10 minutes
  await page.getByTestId('field-red').fill('100');
  await expect(page.getByTestId('estimate-long')).toBeVisible();
});
