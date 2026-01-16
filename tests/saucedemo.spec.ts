import {test, expect} from '@playwright/test';
import { SauceDemoUsers } from '../utils/test-data';

test('login to sauce demo', async ({page}, testInfo) => {
  console.log('baseURL: '+testInfo.project.use.baseURL);
  await page.goto('/');



   await page.getByPlaceholder('Username').fill(SauceDemoUsers.standard.username);
   await page.getByPlaceholder('Password').fill(SauceDemoUsers.standard.password);
   await page.getByRole('button', { name: 'Login' }).click();

   await page.waitForURL('**/inventory.html');
   await expect(page.getByText('Products')).toBeVisible();

 console.log('Environment Variable TEST_ENV:', process.env.TEST_ENV);


});