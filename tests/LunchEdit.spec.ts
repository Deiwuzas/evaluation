import { test, expect, Page } from '@playwright/test';
import { LogInPage } from '../PageObjects/LoginPage';
import { LunchEditPage } from '../PageObjects/LunchEditPage';



test.beforeEach('Log in', async ({ page }) => {
    const loginPage = new LogInPage(page);
    loginPage.goToPage();
    loginPage.signIn("admin3@sft.com", "admin117");

})


test("Edit Lunch", async ({ page })=> {
    const lunchEditPage = new LunchEditPage(page);
    await lunchEditPage.OpenEditPage();
    await lunchEditPage.OpenProvider();
    await lunchEditPage.ChangePrice("15.99");
    await lunchEditPage.ChangeCount("75");
    await lunchEditPage.ChangeSelectionName("Sriubyte");
    await lunchEditPage.ChangeTranslation("Sriubyte");
    await lunchEditPage.ClickSaveButton();
    await lunchEditPage.checkSuccessMessage("saved");
});

test("Create new meal", async ({ page }) => {
    const lunchEditPage = new LunchEditPage(page);
    await lunchEditPage.OpenEditPage();
    await lunchEditPage.OpenNewProviderPage();
    

})


