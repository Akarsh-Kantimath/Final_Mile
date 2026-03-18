import { Page, expect } from '@playwright/test';
import { fakerData } from '../utils/fakerUtils';
import { ExcelUtils } from '../utils/excelUtils';
const fakeData = fakerData.createData();

export class ForgotPasswordFlow {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async resetPassword() {
        // Step 1. Read credentials from Excel
        const credentials = ExcelUtils.getCredentials();
        const email = credentials.Email;
        console.log("Account credentials: ", credentials);

        // Step 2. Open login page
        await this.page.goto(`${process.env.BASE_URL}`);

        // Step 3. Click on Forgot password
        await this.page.getByRole('link', { name: 'Forgot password?' }).click();

        //Step 4. Reset password page
        await expect(this.page.getByText('Reset password')).toBeVisible();
        await expect(this.page).toHaveURL(`${process.env.JOURNEY_URL}/reset-password`);
        await this.page.getByRole('textbox', { name: 'Email address' }).fill(credentials.Email);
        await this.page.getByRole('button', { name: 'Send the code' }).click();

        //Step 5. Email verification page
        await expect(this.page.getByText('Email verification')).toBeVisible();
        await expect(this.page).toHaveURL(`${process.env.JOURNEY_URL}/journey/email-verification`);
        await this.page.getByRole('textbox', { name: '123456' }).fill(fakeData.otp);
        await this.page.getByRole('button', { name: 'Verify email' }).click();

        //Step 6. Change Password Page
        await expect(this.page.locator('#journey-reset-password-text-3i3krhvsb4t8qb4gi8').getByText('Change password')).toBeVisible();
        await expect(this.page).toHaveURL(`${process.env.JOURNEY_URL}/journey/reset-password`);

        //Step 7. Generate new password
        const newPassword = fakeData.newPassword;
        console.log("New password: ", newPassword);
        await this.page.locator('#journey-reset-password-passwordpromptfield-0').fill(newPassword);
        await this.page.locator('#journey-reset-password-password-1').fill(newPassword);
        await this.page.getByRole('button', { name: 'Change password' }).click();

        //Step 8. Success Message Page
        await expect(this.page.getByText('Congrats. Your new password was created.')).toBeVisible();
        await expect(this.page).toHaveURL(`${process.env.JOURNEY_URL}/journey/Show_SuccessfulMessage`);

        //Step 9. Update Excel with new password
        ExcelUtils.updatePassword(newPassword);
        console.log('Excel new password updated');

        //Step 10: Return updated credentials for login reuse
        return {
            Email: email,
            Password: newPassword,

        }
    }

}