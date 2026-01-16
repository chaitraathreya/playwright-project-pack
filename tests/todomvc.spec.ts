import {test, expect} from '@playwright/test';

test('login to todo mvc', async ({page}, testInfo) => {
  console.log('baseURL: '+testInfo.project.use.baseURL);
  await page.goto('/');
  //await page.goto('https://demo.playwright.dev/todomvc/');

   await page.getByPlaceholder('What needs to be done?').fill('Buy groceries');

   await page.getByPlaceholder('What needs to be done?').press('Enter');

   await expect(page.getByText('Buy groceries')).toBeVisible();

 console.log('Environment Variable TEST_ENV:', process.env.TEST_ENV);


});