import {Locator, Page, expect } from '@playwright/test';

export class LogoutPage {
    readonly page: Page;
    readonly accountButton: Locator;
    readonly logoutButton: Locator;
    readonly loginHeading: Locator;


    constructor(page: Page){
        this.page = page;
        this.accountButton = page.locator('nav[aria-label="mailbox folders"]').getByRole('button', { name: /Account/i });
        this.logoutButton = page.getByRole('button', { name: 'Logout' });
        this.loginHeading = page.getByRole('heading', { name: 'Log in to your Payset account' });

    }

    async logout(){
        await this.accountButton.click();
        await this.logoutButton.click();
        await expect(this.loginHeading).toBeVisible();
        await expect(this.page).toHaveURL(`${process.env.BASE_URL}/login/`);
    }

}