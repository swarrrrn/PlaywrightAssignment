import { expect } from '@playwright/test';

export class LoginPage {

    constructor(page) {
        this.page = page;

        this.usernameTextBox = page.getByRole('textbox', {
            name: 'Username'
        });

        this.passwordTextBox = page.getByRole('textbox', {
            name: 'Password'
        });

        this.rememberUsernameCheckbox = page
            .locator('label')
            .filter({ hasText: 'Remember my username' });

        this.loginButton = page.getByRole('button', {
            name: 'Log in'
        });
    }

    async navigate() {

        await this.page.goto(
            'https://community.cloud.automationanywhere.digital/#/login',
            {
                waitUntil: 'commit',
                timeout: 120000
            }
        );
    
        await this.page.waitForLoadState('domcontentloaded');
    
        await expect(this.usernameTextBox).toBeVisible({
            timeout: 30000
        });
    }

    async login(email, password) {

        await this.usernameTextBox.fill(email);
    
        await this.passwordTextBox.fill(password);
    
        await this.rememberUsernameCheckbox.check();
    
        await Promise.all([
            this.page.waitForURL(/index|home|bots/, {
                timeout: 120000
            }),
            this.loginButton.click()
        ]);
    }

}