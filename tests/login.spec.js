import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('User can login successfully', async ({ page }) => {

    page.setDefaultTimeout(30000);

    page.setDefaultNavigationTimeout(120000);

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.navigate();

    await loginPage.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );

    await dashboardPage.verifyDashboardLoaded();

});