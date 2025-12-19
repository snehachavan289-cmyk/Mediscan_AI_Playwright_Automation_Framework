import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async verifyDashboardLoaded() {
    await expect(this.page.getByText('Case Library')).toBeVisible();
    await expect(this.page.getByText('Team Settings')).toBeVisible();
    await expect(this.page.getByText('MediViews')).toBeVisible();
  }
}
