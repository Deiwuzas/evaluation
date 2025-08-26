import {expect, Locator, Page} from "@playwright/test"

export class LogInPage {
    
    readonly page: Page;
    readonly loginInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.loginInput = page.locator("[name=\"email\"]");
        this.passwordInput = page.locator("[name=\"password\"]");
        this.signInButton = page.locator(".v-btn__content");
    }

    async goToPage(){
        await this.page.goto("https://lunch.devbstaging.com/login-password");
    }

    async signIn(username: string, password: string){
        await this.loginInput.fill(username);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }

    async checkErrorMessage(errorMessage: string){
        await expect(this.page.locator("#alert")).toContainText(errorMessage);
    }

}