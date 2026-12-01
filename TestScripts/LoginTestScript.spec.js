
import { test, expect } from '@playwright/test';
import { LoginAction } from '../PageActions/LoginPageAction.spec.js';

test.describe('Login Tests', () => {

    test('Valid login test', async ({ page }) => {
         test.setTimeout(60000);


        const loginActionRef = new LoginAction(page, expect);

        await loginActionRef.launchbrowserandgotourl(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        await loginActionRef.enterusername('admin');
        await loginActionRef.enterpassword('admin123');
        await loginActionRef.clickonloginbutton();

        await expect(page).toHaveURL(/dashboard/);

    });

});
