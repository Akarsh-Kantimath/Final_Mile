import {Page} from '@playwright/test';
import { DashboardPage } from '../pages/dashboard/Dashboard';

export class DashboardFlow {
    readonly page: Page;
    readonly dashboardPage: DashboardPage;

    constructor(page: Page) {
        this.page = page;
        this.dashboardPage = new DashboardPage(page);

    }

    async gotoBeneficiariesPage() {
        await this.dashboardPage.leftNavBeneficiaries();
    }

}