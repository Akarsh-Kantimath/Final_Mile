//V2 POM + Fixture + AuthFlow
import {test as baseTest} from '@playwright/test';
import {AuthFlow} from '../../src/flows/AuthFlow';
import { ForgotPasswordFlow } from '../flows/ForgotPasswordFlow';
import { BeneficiaryFlow } from '../flows/BeneficiaryFlow';
import { DashboardFlow } from '../flows/DashboardFlow';


type Fixtures = {
    authFlow: AuthFlow;
    forgotPasswordFlow: ForgotPasswordFlow;
    beneficiaryFlow: BeneficiaryFlow;
    dashboardFlow: DashboardFlow;
    
};

export const test = baseTest.extend<Fixtures>({
    authFlow: async({page}, use) => {
        const authFlow = new AuthFlow(page);
        await use(authFlow);
    },
    forgotPasswordFlow: async({page}, use) => {
        const forgotPasswordFlow = new ForgotPasswordFlow(page);
        await use(forgotPasswordFlow);
    },
    beneficiaryFlow: async({page}, use) => {
        const beneficiaryFlow = new BeneficiaryFlow(page);
        await use(beneficiaryFlow);
    },
    dashboardFlow: async({page}, use) => {
        const dashboardFlow = new DashboardFlow(page);
        await use(dashboardFlow);
    }

});

export { expect } from '@playwright/test';


/* V1 POM + Fixture
import { LoginPage } from '../pages/login/Login';
import { OtpVerifyPage } from '../pages/login/OtpVerify';
import { EnableTwoFactorPage } from '../pages/login/EnableTwoFactor';
import { LogoutPage } from '../pages/login/Logout';

type Pages = {
    loginPage: LoginPage;
    otpVerifyPage: OtpVerifyPage;
    enableTwoFactorPage: EnableTwoFactorPage;
    logoutPage: LogoutPage;
};

export const test = baseTest.extend<Pages>({
    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    otpVerifyPage: async ({page}, use) => {
        const otpVerifyPage = new OtpVerifyPage(page);
        await use(otpVerifyPage);
    },

    enableTwoFactorPage: async({page}, use) => {
        const enableTwoFactorPage = new EnableTwoFactorPage(page);
        await use(enableTwoFactorPage);
    },

    logoutPage: async({page}, use) => {
        const logoutPage = new LogoutPage(page);
        await use(logoutPage);
    }
});

export {expect} from '@playwright/test';
*/