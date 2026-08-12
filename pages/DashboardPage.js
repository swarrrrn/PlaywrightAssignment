import { expect } from '@playwright/test';

export class DashboardPage {

    constructor(page) {
        this.page = page;

        this.automationMenu = page.getByRole('link', {
            name: 'Automation',
            exact: true
        });
    }

    async verifyDashboardLoaded() {

        await this.page.waitForLoadState('networkidle');
    
        await expect(this.automationMenu).toBeVisible({
            timeout: 30000
        });
    }

    async openAutomation() {

        await this.verifyDashboardLoaded();

        await this.automationMenu.click();

    }

}