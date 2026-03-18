import {Locator, Page, expect} from '@playwright/test';

export class EnableTwoFactorPage {
    readonly page: Page;
    readonly skipButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.skipButton = page.getByRole('button', { name: 'I’ll do it later in settings' });
    }
    async skipTwoFactorSetup() {
        await expect(this.page).toHaveURL(`${process.env.BASE_URL}/secure-account/ `);
        await this.skipButton.click();
        
    }
}
