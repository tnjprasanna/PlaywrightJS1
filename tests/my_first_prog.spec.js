import { test, expect } from '@playwright/test';

test('My 1st Test @smoke', async ({page}) => {
    await page.goto('https://www.google.com/', { timeout: 60000 });
   // await page.pause();
   // await expect(page).toHaveScreenshot();
    await expect(page).toHaveTitle('Google');
    await page.close();
});

test('My 2nd Test @sanity', async ({page}) => {
    await page.goto('https://demoblaze.com/', { timeout: 60000 });
    await expect(page).toHaveTitle('STORE');
    await page.close();
});

test('My 3rd Test @Regression', async ({page}) => {
    await page.goto('https://www.tpointtech.com/', { timeout: 60000 });
    await expect(page).toHaveTitle('Tpoint Tech - Free Online Tutorials');
    await page.close();
});