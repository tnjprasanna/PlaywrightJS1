import { test, expect, chromium } from '@playwright/test';

test('My First Test', async () => {

    const browser = await chromium.launch({
        headless : false,
        slowMo : 1000
    });

    const context = await browser.newContext({
        recordVideo: {
            dir: 'videos/',
            size: {width:800,height:600}
        }
    });

    const page = await context.newPage();

    await page.goto('https://www.google.com/');
     
    await context.close();
});