import {expect, Locator, Page} from "@playwright/test"

export class LunchEditPage {
    
    readonly page: Page;
    readonly lunchEditButton: Locator;
    readonly provider: Locator;
    readonly selectionInput: Locator;
    readonly translationInput: Locator;
    readonly countInput: Locator;
    readonly priceInput: Locator;
    readonly saveButton: Locator;
    readonly buildIcon: Locator;
    readonly newProviderButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.lunchEditButton = this.page.locator("span:has-text(\"Lunch Editing\")");
        this.provider = this.page.locator(".v-list__tile__title div:has-text(\"demo something\")");
        this.selectionInput = this.page.locator("[aria-label=\"Selection Name\"]").nth(0);
        this.translationInput = this.page.locator("[aria-label=\"Translation\"]").nth(0);
        this.countInput = this.page.locator("[aria-label=\"Count\"]").nth(0);
        this.priceInput = this.page.locator("[aria-label=\"Price\"]").nth(0);
        this.saveButton = this.page.locator("span:has-text(\"Save\")").nth(0);
        this.buildIcon = this.page.locator("i.v-icon:has-text(\"build\")");
        this.newProviderButton = this.page.locator("i:has-text(\"add\")");
    }

    async CloseRating(){
        await this.page.getByRole('button', { name: 'Close' }).click();
    }

    async OpenEditPage(){
        await this.lunchEditButton.click();
    }

    async OpenProvider(){
        await this.provider.click();
    }

    async ChangePrice(price: string){
        this.priceInput.fill(price);
    }

    async ChangeCount(count: string){
        this.countInput.fill(count);
    }

    async ChangeSelectionName(name: string){
        this.selectionInput.fill(name);
    }
    async ChangeTranslation(translation: string){
        this.translationInput.fill(translation);
    }

    async ClickSaveButton(){
        this.saveButton.click();
    }

    async OpenNewProviderPage(){
        this.buildIcon.hover();
        this.newProviderButton.click();
    }

  async checkSuccessMessage(message: string){
    expect(this.page.locator("v-snack__content")).toContainText(message);
  }

}