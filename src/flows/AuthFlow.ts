import {Page} from '@playwright/test';

import { fakerData } from '../../src/utils/fakerUtils';
const fakeData = fakerData.createData();

import { LoginPage } from '../pages/login/Login';
import { OtpVerifyPage } from '../pages/login/OtpVerify';
import { EnableTwoFactorPage } from '../pages/login/EnableTwoFactor';
import { LogoutPage } from '../pages/login/Logout';

export class AuthFlow {
    readonly page: Page;
    readonly loginPage: LoginPage;
    readonly otpVerifyPage: OtpVerifyPage;
    readonly enableTwoFactorPage: EnableTwoFactorPage;
    readonly logoutPage: LogoutPage;

    constructor(page: Page){
        this.page = page;

        //Initialize all related pages internally
        this.loginPage = new LoginPage(page);
        this.otpVerifyPage = new OtpVerifyPage(page);
        this.enableTwoFactorPage = new EnableTwoFactorPage(page);
        this.logoutPage = new LogoutPage(page);

    }

    //Complete Login Flow
    async login(credentials: {Email: string; Password: string}) {
        await this.loginPage.open();
        await this.loginPage.login(credentials);

        await this.otpVerifyPage.verifyOtp(fakeData.otp);

        await this.enableTwoFactorPage.skipTwoFactorSetup();

    }

    //Login to account with email and password
    async emailPassLogin(email: string, password: string) {
        await this.loginPage.open();
        await this.loginPage.emailPassLogin(email, password);

        await this.otpVerifyPage.verifyOtp(fakeData.otp);

        await this.enableTwoFactorPage.skipTwoFactorSetup();       

    }


    //Complete Logout Flow
    async logout(){
        await this.logoutPage.logout();
    }
}