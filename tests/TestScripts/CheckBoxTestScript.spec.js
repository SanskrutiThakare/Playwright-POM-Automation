import { test, expect } from '@playwright/test';
import { LoginAction } from '../PageActions/LoginPageAction.spec.js';               // FIXED: PageAction -> PageActions
import { CheckBoxAdminAction } from '../PageActions/CheckBoxAdminAction.spec.js';   // FIXED: PageAction -> PageActions

test.describe('Delete First ESS User Using Checkbox', () => {

    test('Delete First ESS User Using Checkbox', async ({ page }) => {

        const loginActionRef = new LoginAction(page, expect);
        const adminActionRef = new CheckBoxAdminAction(page, expect);

        try {

            await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

            await loginActionRef.enterusername('Admin');
            await loginActionRef.enterpassword('admin123');
            await loginActionRef.clickonloginbutton();

            await adminActionRef.navigateToAdmin();
            await adminActionRef.addEssUser('ess' + String(Date.now()).slice(-6));   // ADDED: creates an ESS user so the search has a row
            await adminActionRef.selectUserRole('ESS');
            await adminActionRef.clickSearch();

            await expect(adminActionRef.userRows.first()).toBeVisible();

            await adminActionRef.selectFirstCheckbox();
            await adminActionRef.clickDelete();
            await adminActionRef.confirmDelete();

            console.log("First ESS User Deleted Successfully");

        }
        catch (error) {

            console.error('Test execution failed:', error);
            throw error;

        }

    });

});