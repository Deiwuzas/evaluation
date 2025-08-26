import { test, expect, Page } from '@playwright/test';
import { LogInPage } from '../PageObjects/LoginPage';


test('Log in with wrong credentials', async ({ page }) => {

  const loginPage = new LogInPage(page);
  await loginPage.goToPage();
  await loginPage.signIn("test123", "test123");
  await loginPage.checkErrorMessage("Wrong email or password");
})
test('Log in with correct credentials', async ({ page }) => {

  const loginPage = new LogInPage(page);
  await loginPage.goToPage();
  await loginPage.signIn("admin3@sft.com", "admin117");
  await expect(page.url()).toContain("https://lunch.devbstaging.com/dishes");
});
