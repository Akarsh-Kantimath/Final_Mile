import {Locator, Page, expect} from '@playwright/test';

export type Credential = {
    Email: string;
    Password: string; 
}

export class LoginPage {

    readonly page: Page;
    readonly emailTextbox: Locator;
    readonly passwordTextbox: Locator;
    readonly loginButton: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.emailTextbox = page.getByRole('textbox', { name: 'Email' });
        this.passwordTextbox = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Log in' });
    }

    async open() {
        await this.page.goto(`${process.env.BASE_URL}`);
    }

    async login(user: Credential ) {
        await this.emailTextbox.fill(user.Email);
        await this.passwordTextbox.fill(user.Password);
        await this.loginButton.click();
    }

    async emailPassLogin(email: string,password:string){
        await this.emailTextbox.fill(email);
        await this.passwordTextbox.fill(password);
        await this.loginButton.click();        
    }
}