import {Page, Locator, expect} from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly submit: Locator;
    readonly heading: Locator;

    constructor(page: Page){
        this.page = page;
        this.username = page.getByLabel('Username');
        this.password = page.getByLabel('Password');
        this.submit = page.getByRole('button', {name: 'Sign in'})
        this.heading = page.getByRole('heading', {name: 'Project Board Login'})
    }

    async goto(){
        await this.page.goto('/') // uses baseURL from config
        await expect(this.heading).toBeVisible();
    }

    async signIn(user: string, pass: string){
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.submit.click();
    }
}