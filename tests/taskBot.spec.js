import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { TaskBotPage } from '../pages/TaskBotPage';

test('Create Task Bot', async ({ page }) => {

    page.setDefaultTimeout(30000);

    page.setDefaultNavigationTimeout(120000);

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const taskBotPage = new TaskBotPage(page);

    const botName = `TaskBot_${Date.now()}`;

    await loginPage.navigate();

    await loginPage.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );

    await dashboardPage.openAutomation();

    await taskBotPage.clickCreate();

    await taskBotPage.selectTaskBot();

    await taskBotPage.createTaskBot(
        botName,
        'Created using Playwright'
    );

    await taskBotPage.addMessageBox();

    await taskBotPage.verifyMessageBoxAdded();

    await taskBotPage.saveTaskBot();

    await dashboardPage.openAutomation();

    await taskBotPage.verifyTaskBotExists(botName);

});