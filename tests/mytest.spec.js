import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('img', { name: 'First slide' }).click();
  await page.getByText('Samsung galaxy s6$360The').click();
});