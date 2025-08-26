import { test, expect, Page } from '@playwright/test';
import { LogInPage } from '../PageObjects/LoginPage';
import { DashboardPage } from '../PageObjects/DashboardPage';


test.beforeEach('Log in', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
  
    
    const loginPage = new LogInPage(page);
    loginPage.goToPage();
    loginPage.signIn("deividas.sirvaitis@sft.com", "student922");
})


test("Order meal", async ({ context, page })=> {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.selectFriday();
    await dashboardPage.orderMeal();
    await dashboardPage.checkout();
    await dashboardPage.expectOrderMessage();
    await context.close();
});

test("Delete lunch from cart", async ({ context, page })=> {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.selectFriday();
    await dashboardPage.orderMeal();
    await dashboardPage.deleteItem();
    await context.close();
});


