import { test, expect } from '@playwright/test';

let context;
let page;

test.beforeAll( async ({ browser }) => {
  context = await browser.newContext();
  await context.tracing.start(

    {
      snapshots:true,
      screenshots:true
    });
    page = await context.newPage();
})

test.afterAll(async() => {
  await context.tracing.stop({path: "test2_trace.zip"})
})

test('test', async () => {

    //await context.tracing.start({snapshots:true , screenshots:true});

    await page.goto('https://www.saucedemo.com/');
    
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('Test1');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('Test2');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('2342342');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  await page.locator('[data-test="back-to-products"]').click();
  //await context.tracing.stop({path:'test1_trace.zip'});
});