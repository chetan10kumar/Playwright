import { test, expect } from '@playwright/test';

test('tests', async ({ page }) => {
     await page.goto('https://demoqa.com/automation-practice-form');
    // await expect(page.locator('#firstName')).toBeEnabled();
    await page.locator('#firstName').fill('Chetan');
    await page.locator('#lastName').fill('Kumar');
    await page.locator('#userEmail').fill('chetan027kumar@gmail.com');

});