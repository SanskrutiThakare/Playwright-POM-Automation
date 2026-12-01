
import { test, expect } from '@playwright/test';
import { LoginAction } from '../PageActions/LoginPageAction.spec.js';

test.describe('Login Tests', () => {

    test('Valid login test', async ({ page }) => {

        // Increase overall test timeout to 60 seconds
        test.setTimeout(60000);

        // Create object of LoginAction
        const loginActionRef = new LoginAction(page, expect);

        // Open OrangeHRM website
        await loginActionRef.launchbrowserandgotourl(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        // Perform login actions
        await loginActionRef.enterusername('admin');
        await loginActionRef.enterpassword('admin123');
        await loginActionRef.clickonloginbutton();

        // Verify successful login
        await expect(page).toHaveURL(/dashboard/);

    });

});
