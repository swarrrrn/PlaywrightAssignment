import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { FormPage } from '../pages/FormPage';

test('Create Form', async ({ page }) => {

    page.setDefaultTimeout(30000);

    page.setDefaultNavigationTimeout(120000);

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const formPage = new FormPage(page);

    const formName = `Form_${Date.now()}`;

    console.log(`Creating Form: ${formName}`);

    await loginPage.navigate();

    await loginPage.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );

    await dashboardPage.openAutomation();

    await formPage.clickCreate();

    await formPage.selectForm();

    await formPage.createForm(
        formName,
        'Created using Playwright'
    );

    await dashboardPage.openAutomation();

    await formPage.openForm(formName);

    await formPage.verifyFormEditorOpened();

    await formPage.addTextBox();

});