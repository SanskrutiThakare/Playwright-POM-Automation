
import { test, expect } from '@playwright/test';

import { AdminAction } from '../PageActions/AdminPageAction.spec.js';

test.describe('Admin Tests', () => {

    test('Search Admin User', async ({ page }) => {

        const adminActionRef = new AdminAction(page, expect);

        await adminActionRef.launchbrowserandgotourl(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        // Login
        await page.locator("//input[@name='username']").fill('Admin');

        await page.locator("//input[@name='password']").fill('admin123');

        await Promise.all([
    page.waitForURL('**/dashboard/**'),
    page.locator("//button[@type='submit']").click()
        ])
    
        await expect(page.getByRole('heading', {
            name: 'Dashboard'
        })).toBeVisible({ timeout: 15000 });

    
        await page.getByRole('link', { name: 'Admin' }).click();


        await adminActionRef.enterusername('Admin');

        await adminActionRef.clicksearchbutton();

    
        await expect(page.getByText(/Records? Found/)).toBeVisible({ timeout: 10000 });
        await adminActionRef.closebrowser();

    });

});
