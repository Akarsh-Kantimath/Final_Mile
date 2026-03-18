import { Locator, Page, expect } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly beneficiariesNav: Locator;
    readonly SendMoneyToHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.beneficiariesNav = page.getByRole('link', {name : 'Beneficiaries'});
        this.SendMoneyToHeader = page.getByRole('heading', {name: 'Send money to'});

    }

    async leftNavBeneficiaries() {
        await this.beneficiariesNav.click();
        await expect(this.SendMoneyToHeader).toBeVisible();
        await expect(this.page).toHaveURL(`${process.env.BASE_URL}/beneficiaries`);

    }

}