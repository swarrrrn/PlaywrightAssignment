import { expect } from '@playwright/test';

export class FormPage {

    constructor(page) {
        this.page = page;

        // Create Form
        this.createDropdown = page
            .getByRole('heading', {
                name: 'Automation Create Manage'
            })
            .getByLabel('Create');

        this.formButton = page.getByRole('button', {
            name: ' Form…'
        });

        // Form Details
        this.nameTextBox = page.getByRole('textbox', {
            name: 'Name'
        });

        this.descriptionTextBox = page.getByRole('textbox', {
            name: 'Description (optional)'
        });

        this.createButton = page.getByRole('button', {
            name: 'Create & edit'
        });

        // Repository
        this.formLink = (formName) =>
            page.getByRole('link', {
                name: formName
            });

        // Form Builder (inside iframe)
        this.formFrame = page.locator('iframe').first().contentFrame();

        this.formCanvas = this.formFrame.locator(
            '.formcanvas__leftpane'
        );

        this.formToolbar = this.formFrame.locator(
            '.editor-layout__toolbar > .editor-layout__items-container'
        );

        this.propertiesPanel = this.formFrame.locator(
            '.editor-details__content'
        );

        // Components
        this.textBoxComponent = this.formFrame.getByRole('button', {
            name: ' Text Box'
        });
    }

    async clickCreate() {
        await this.createDropdown.click();
    }

    async selectForm() {
        await this.formButton.click();
    }

    async createForm(name, description) {
        await this.nameTextBox.fill(name);
        await this.descriptionTextBox.fill(description);
        await this.createButton.click();
    }

    async openForm(formName) {
        await this.formLink(formName).click();
    }

    async verifyFormEditorOpened() {

        await expect(this.formCanvas).toBeVisible({
            timeout: 30000
        });

        await expect(this.formToolbar).toBeVisible({
            timeout: 30000
        });

        await expect(this.propertiesPanel).toBeVisible({
            timeout: 30000
        });

    }

    async addTextBox() {

        await expect(this.textBoxComponent).toBeVisible({
            timeout: 30000
        });

        await this.textBoxComponent.dragTo(this.formCanvas);

    }

}