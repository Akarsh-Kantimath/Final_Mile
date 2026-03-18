//V2 with ForgotPasswordFlow.ts
import { test, expect } from '../fixtures/pageFixtures';

test('Forgot password flow and login with new password', async ({ page, authFlow, forgotPasswordFlow }) => {
    //Reset password and update Excel
    const updatedCredentials = await forgotPasswordFlow.resetPassword();

    //Login using new password
    await authFlow.emailPassLogin(updatedCredentials.Email, updatedCredentials.Password);

    //HomePage validation
    await expect(page).toHaveURL(`${process.env.BASE_URL}`);
    await expect(page.locator("h1").nth(0)).toContainText('EUR');
    const walletCount = await page.locator('[data-cy="wallet-list"]').locator('div[role="button"]').count();
    expect(walletCount).toBeGreaterThan(0);

    //Logout
    await authFlow.logout();
})




/* //V1 without the ForgotPasswordFlow.ts

import { test, expect } from '../fixtures/pageFixtures'
import { LoginPage } from '../pages/login/Login';
import { fakerData } from '../utils/fakerUtils';
const fakeData = fakerData.createData();
import { ExcelUtils } from '../utils/excelUtils';

import { OtpVerifyPage } from '../pages/login/OtpVerify';

test('Forgot password flow as a business member', async ({ page, authFlow }) => {

    //Fetch email/password from Excel
    const credentials = ExcelUtils.getCredentials();
    console.log(credentials);

    const loginPage = new LoginPage(page);
    await loginPage.open();

    await page.getByRole('link', { name: 'Forgot password?' }).click();

    //Reset password page
    await expect(page.getByText('Reset password')).toBeVisible();
    await expect(page).toHaveURL(`${process.env.JOURNEY_URL}/reset-password`);
    await page.getByRole('textbox', { name: 'Email address' }).fill(credentials.Email);
    await page.getByRole('button', { name: 'Send the code' }).click();

    //Email verification page
    await expect(page.getByText('Email verification')).toBeVisible();
    await expect(page).toHaveURL(`${process.env.JOURNEY_URL}/journey/email-verification`);
    await page.getByRole('textbox', { name: '123456' }).fill(fakeData.otp);
    await page.getByRole('button', { name: 'Verify email' }).click();

    //Change password page
    await expect(page.locator('#journey-reset-password-text-3i3krhvsb4t8qb4gi8').getByText('Change password')).toBeVisible();
    await expect(page).toHaveURL(`${process.env.JOURNEY_URL}/journey/reset-password`);
    const newPassword = fakeData.newPassword;
    console.log(newPassword);
    await page.locator('#journey-reset-password-passwordpromptfield-0').fill(newPassword);
    await page.locator('#journey-reset-password-password-1').fill(newPassword);
    await page.getByRole('button', { name: 'Change password' }).click();

    //SuccessfulMessage page
    await expect(page.getByText('Congrats. Your new password was created.')).toBeVisible();
    await expect(page).toHaveURL(`${process.env.JOURNEY_URL}/journey/Show_SuccessfulMessage`);

    
    //Update Excel with new password
    ExcelUtils.updatePassword(newPassword);
    console.log('Excel new password updated');

    //log into client app again with new password
    await authFlow.emailPassLogin(credentials.Email, newPassword)


    await expect(page).toHaveURL(`${process.env.BASE_URL}`);
    await expect(page.locator("h1").nth(0)).toContainText('EUR');
    const walletCount = await page.locator('[data-cy="wallet-list"]').locator('div[role="button"]').count();
    expect(walletCount).toBeGreaterThan(0);

    await authFlow.logout();
    
})

*/