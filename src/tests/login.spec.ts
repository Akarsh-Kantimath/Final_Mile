//V2 POM + Fixture + AuthFlow
import { test, expect } from "../../src/fixtures/pageFixtures";
import testData from "../../src/test-data/qa/testdata.json";

type TestData = {
    Account1: {
        Type: string;
        Email: string;
        Password: string;
    },
    Account2: {
        Type: string;
        Email: string;
        Password: string;
    }
}

const accountCredentials = testData as TestData;

for(const account in accountCredentials){

    const credentials = accountCredentials[account as keyof TestData];

    test(`Logs into client app as a ${credentials.Type} account`, async({page, authFlow})=> {
        await authFlow.login(credentials);

        
        await expect(page).toHaveURL(`${process.env.BASE_URL}`);
        await expect(page.locator("h1").nth(0)).toContainText('EUR');
        const walletCount = await page.locator('[data-cy="wallet-list"]').locator('div[role="button"]').count();
        expect(walletCount).toBeGreaterThan(0);

        await authFlow.logout();
    })

}


/* V1 POM + Fixture
import { test, expect } from '../../src/fixtures/pageFixtures';
import testData from '../test-data/qa/testdata.json';

type TestData = {
    Account1: {
        Type: string,
        Email: string,
        Password: string
    },
    Account2: {
        Type: string,
        Email: string,
        Password: string
    }
}

const accountCredentials = testData as TestData;

for (const account in accountCredentials) {

    const credentials = accountCredentials[account as keyof TestData];

    test(`Logs into client app as a ${credentials.Type} account`, async ({ page, loginPage, otpVerifyPage, enableTwoFactorPage, logoutPage }) => {
        
        //Login.ts
        await loginPage.open();
        await loginPage.login(credentials);

        //OtpVerify.ts
        await otpVerifyPage.verifyOtp('123456');

        //EnableTwoFactor.ts
        await enableTwoFactorPage.skipTwoFactorSetup();

        //Home Assertion
        await expect(page).toHaveURL(`${process.env.BASE_URL}`);
        await expect(page.locator("h1").nth(0)).toContainText('EUR');

        //Logout.ts
        await logoutPage.logout();

    })


}

*/