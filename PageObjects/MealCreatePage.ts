import {expect, Locator, Page} from "@playwright/test"

export class MealCreatePage {
    
    readonly page: Page;
    readonly providerName: Locator;
    readonly colorInput: Locator;
    

    constructor(page: Page){
        this.page = page;
        this.providerName = page.locator("[aria-label=\"Provider Name\"]")
        this.colorInput = page.locator("[aria-label=\"Color\"]");
        
    }

    async goToPage(){
        await this.page.goto("https://lunch.devbstaging.com/login-password");
    }

    async FillProviderName(name: string){
        
    }

    async checkErrorMessage(errorMessage: string){
        
    }

}