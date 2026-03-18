import { Locator, Page, expect } from "@playwright/test";

export class OtpVerifyPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly otpTextBox: Locator;


    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Verify it\'s you' });
        this.otpTextBox = page.getByPlaceholder('6-digit code');
    }

    async verifyOtp(code: string) {
        await expect(this.heading).toBeVisible();
        await this.otpTextBox.fill(code);
    }


}