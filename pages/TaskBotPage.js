import { expect } from '@playwright/test';

export class TaskBotPage {

    constructor(page) {
        this.page = page;

        // Create Task Bot
        this.createDropdown = page
            .getByRole('heading', {
                name: 'Automation Create Manage'
            })
            .getByLabel('Create');

        this.taskBotButton = page.getByRole('button', {
            name: ' Task Bot…'
        });

        // Task Bot Details
        this.nameTextBox = page.getByRole('textbox', {
            name: 'Name'
        });

        this.descriptionTextBox = page.getByRole('textbox', {
            name: 'Description (optional)'
        });

        this.createButton = page.getByRole('button', {
            name: 'Create & edit'
        });

        // Editor
        this.searchActionTextBox = page.getByPlaceholder('Search actions');

        this.messageBoxAction = page
            .getByRole('region', {
                name: 'Actions'
            })
            .locator('button[name="item-button"]');

        this.messageBoxNode = page.getByText('Message box').nth(2);

        // Save
        this.saveButton = page.getByRole('button', {
            name: 'Save'
        });

        // Repository
        this.newTag = page
            .locator('div')
            .filter({
                hasText: /^New$/
            })
            .nth(1);
    }

    getTaskBot(name) {
        return this.page
            .locator('.clipped-text__string--for_presentation')
            .filter({
                hasText: name
            })
            .first();
    }

    async clickCreate() {
        await this.createDropdown.click();
    }

    async selectTaskBot() {
        await this.taskBotButton.click();
    }

    async createTaskBot(name, description) {
        await this.nameTextBox.fill(name);
        await this.descriptionTextBox.fill(description);
        await this.createButton.click();
    }

    async addMessageBox() {
        await expect(this.searchActionTextBox).toBeVisible({
            timeout: 30000
        });

        await this.searchActionTextBox.fill('Message Box');

        await this.messageBoxAction.dblclick();
    }

    async verifyMessageBoxAdded() {
        await expect(this.messageBoxNode).toBeVisible({
            timeout: 30000
        });
    }

    async saveTaskBot() {
        await this.saveButton.click();
    }

    async verifyTaskBotExists(name) {
        await expect(this.getTaskBot(name)).toBeVisible({
            timeout: 30000
        });

        await expect(this.newTag).toBeVisible({
            timeout: 30000
        });
    }

}