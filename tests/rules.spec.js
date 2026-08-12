import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { FormPage } from '../pages/FormPage';
import { RulesPage } from '../pages/RulesPage';

test('Rules Builder Flow', async ({ page }) => {

    page.setDefaultTimeout(30000);

    page.setDefaultNavigationTimeout(120000);

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const formPage = new FormPage(page);
    const rulesPage = new RulesPage(page);

    const formName = `Form_${Date.now()}`;

    // Login
    await loginPage.navigate();

    await loginPage.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );

    await dashboardPage.verifyDashboardLoaded();

    // Open Automation
    await dashboardPage.openAutomation();

    // Create Form
    await formPage.clickCreate();

    await formPage.selectForm();

    await formPage.createForm(
        formName,
        'Created using Playwright'
    );

    // Form Editor
    await formPage.verifyFormEditorOpened();

    // ---------- TextBox 1 ----------
    await formPage.addTextBox();

    await formPage.configureTextBox(
        0,
        'TextBox-1',
        'text_box_1',
        '5',
        '50',
        'This is the first textbox',
        'This is the first textbox for the test'
    );

    // ---------- TextBox 2 ----------
    await formPage.addTextBox();

    await formPage.configureTextBox(
        1,
        'TextBox-2',
        'text_box_2',
        '5',
        '50',
        'This is the second textbox',
        'This is the second textbox for the test'
    );

    // Save before Rules
    await formPage.saveForm();

    // ---------- Rules ----------
    await rulesPage.openRulesTab();

    await rulesPage.verifyAddRuleButton();

    // Rule 1
    await rulesPage.createRule('Rule1');

    await rulesPage.addCondition(
        'TextBox-1 - TextBox1',
        'Is Not Empty'
    );

    await rulesPage.addSecondCondition(
        'TextBox-2 - TextBox2',
        'Contains'
    );

    await rulesPage.selectAND();

    await rulesPage.addSetValueAction(
        'TextBox-2 - TextBox2',
        'then value'
    );

    // Rule 2
    await rulesPage.addRuleBelow(
        'Rule1',
        'Rule2'
    );

    // Rule 3
    await rulesPage.addRuleBelow(
        'Rule2',
        'Rule3'
    );

    // Save
    await rulesPage.saveRules();

    // Verification
    await rulesPage.verifyRulesExpanded();

    await rulesPage.verifyRule('Rule1');

    await rulesPage.verifyRule('Rule2');

    await rulesPage.verifyRule('Rule3');

    await rulesPage.verifyEditButton('Rule1');

    await rulesPage.verifyEditButton('Rule2');

    await rulesPage.verifyEditButton('Rule3');

    await rulesPage.verifyConditionConfigured();

    await rulesPage.verifyActionConfigured();

});