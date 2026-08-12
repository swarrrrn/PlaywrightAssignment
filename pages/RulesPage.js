import { expect } from '@playwright/test';

export class RulesPage {

    constructor(page) {

        this.page = page;
        this.frame = page.locator('iframe').first().contentFrame();

        // Tabs
        this.rulesTab = this.frame.getByRole('tab').nth(1);

        // Rule Buttons
        this.addRuleButton = this.frame.getByRole('button', {
            name: 'Add rule'
        });

        this.editButton = this.frame.getByRole('button', {
            name: 'edit',
            exact: true
        });

        // Rule Name
        this.ruleNameTextbox = this.frame.getByRole('textbox', {
            name: 'ruleName'
        });

        // Conditions
        this.addConditionButton = this.frame.getByRole('button', {
            name: 'Add condition'
        });

        this.andRadio = this.frame.getByRole('radio', {
            name: 'AND'
        });

        this.orRadio = this.frame.getByRole('radio', {
            name: 'OR',
            exact: true
        });

        // Actions
        this.addActionButton = this.frame.getByRole('button', {
            name: 'Add action'
        });

        // Save
        this.saveButton = this.frame.getByRole('button', {
            name: 'save'
        });

    }

    async openRulesTab() {
        await this.rulesTab.click();
    }

    async verifyAddRuleButton() {
        await expect(this.addRuleButton).toBeVisible();
    }

    async createRule(ruleName) {

        await this.addRuleButton.click();

        await this.editButton.click();

        await this.ruleNameTextbox.fill(ruleName);

    }

    async addCondition() {

        await this.addConditionButton.click();

    }

    async selectElement(elementName) {

        await this.frame
            .locator('.rio-bare-button--size_12px')
            .first()
            .click();

        await this.frame
            .getByText(elementName)
            .click();

    }

    async selectCondition(condition) {

        await this.frame
            .locator('.rio-select-input')
            .nth(1)
            .click();

        await this.frame
            .getByText(condition)
            .click();

    }

    async selectAND() {

        await this.andRadio.check();

    }

    async selectOR() {

        await this.orRadio.check();

    }

    async addSecondCondition(element, condition) {

        await this.addCondition();

        await this.selectAND();

        await this.selectElement(element);

        await this.selectCondition(condition);

    }

    async addAction(targetElement, value) {

        await this.addActionButton.click();

        await this.frame
            .locator('.rio-select-input')
            .last()
            .click();

        await this.frame
            .getByText(targetElement)
            .click();

        await this.frame
            .getByText('Set value')
            .click();

        await this.frame
            .getByRole('textbox', {
                name: 'Enter value'
            })
            .last()
            .fill(value);

    }

    async addRuleBelow(ruleId, ruleName) {

        await this.frame
            .locator(ruleId)
            .getByRole('button', {
                name: 'Details'
            })
            .click();

        await this.frame
            .locator('#btn-action-menu > .rio-focus')
            .click();

        await this.frame
            .getByRole('button', {
                name: 'Add rule'
            })
            .click();

        await this.editButton.click();

        await this.ruleNameTextbox.fill(ruleName);

    }

    async saveRules() {

        await this.saveButton.click();

    }

    async verifyRule(ruleName) {

        await expect(
            this.frame.getByText(ruleName)
        ).toBeVisible();

    }

    async verifyRulesExpanded() {

        await expect(
            this.frame.locator('.rules-widget-content')
        ).toBeVisible();

    }

}