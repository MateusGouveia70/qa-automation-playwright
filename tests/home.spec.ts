import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'

test.describe('Home Page', () => {
    test('should display the homepage successfully', async ({ page }) => {
        const homepage = new HomePage(page)

        await homepage.goto();

        await expect(page).toHaveTitle(/Automation Exercise/);

        await page.reload({
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await expect(homepage.mainHeading).toBeVisible();
    });
});