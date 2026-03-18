import { Page, Locator, expect } from '@playwright/test';

export class BeneficiaryPage {
    readonly page: Page;
    readonly beneficiaryList: Locator;
    readonly moreButton: Locator;
    readonly removeBeneficairy: Locator;
    readonly removeBenPopupMessage: Locator;
    readonly removeButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.beneficiaryList = page.locator("ul[class*='css-1ontqvh']");
        this.moreButton = page.getByRole('button', {name: 'More'});
        this.removeBeneficairy = page.getByText('Remove beneficiary');
        this.removeBenPopupMessage = page.locator('#modal-description');
        this.removeButton = page.getByRole('button', {name: 'Remove'});
    }

    //Reusable Assertion Method
    async verifyBeneficiaryAddedAndRemoveIt(beneficiaryName: string) {
        await this.page.waitForTimeout(4000);
        await this.page.reload();
        await expect(this.beneficiaryList.getByText(beneficiaryName)).toBeVisible();
        await this.beneficiaryList.getByText(beneficiaryName).click();

        //Beneficiary details page
        await this.moreButton.click();
        await this.removeBeneficairy.click();
        await expect(this.removeBenPopupMessage).toContainText('Are you sure you want to remove beneficiary from your beneficiaries list? You can not undo this action.');
        await this.removeButton.click();

        await this.page.waitForTimeout(5000);

        await expect(this.beneficiaryList.getByText(beneficiaryName)).toBeHidden();
    }
}
