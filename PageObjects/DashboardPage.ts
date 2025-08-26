import {expect, Locator, Page} from "@playwright/test"

export class DashboardPage {
    
    readonly page: Page;
    readonly checkoutButton: Locator;
    readonly orderList: Locator;
    readonly successMessage: Locator;
    readonly dayListItem: Locator;
    readonly dayItem: Locator;
    readonly deleteIcon: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutButton = page.locator(".orders-list-button");
        this.orderList = page.locator(".dish-card");
        this.successMessage = page.locator(".v-snack__content")
        this.dayListItem = page.locator("span:has-text(\"Friday\")");
        this.dayItem = page.locator("span:has-text(\"naujas tikrai\")");
        this.deleteIcon = page.locator("i:has-text(\"clear\")").nth(0);
    }

    async CloseRating(){
        await this.page.getByRole('button', { name: 'Close' }).click();
    }

    async orderMeal(){
        await this.orderList.nth(2).click();
        await this.orderList.last().click();

    }

    async checkout(){
        await this.checkoutButton.click();
    }

  async goToPage(){
    await this.page.goto("https://lunch.devbstaging.com/dishes/tuesday/demo%20something");
  }

  async expectOrderMessage(){
    await expect(this.successMessage).toBeVisible();
  }

  async selectFriday(){
    await this.dayListItem.click();
    await this.dayItem.click();
  }

  async deleteItem(){
    await this.deleteIcon.click();
  }



}