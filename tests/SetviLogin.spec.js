import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://engage-dev.setvi.com/login');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Sign In' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('textbox', { name: 'Email' }).fill('sriram@setvi.com');
  await page1.getByRole('textbox', { name: 'Password' }).fill('Sriram123#');
  await page1.getByRole('button', { name: 'Log In' }).click();
  await page.goto('https://engage-dev.setvi.com/?tab=featured');
});