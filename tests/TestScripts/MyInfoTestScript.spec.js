import { test, expect } from '@playwright/test';
import { LoginAction } from '../PageActions/LoginPageAction.spec.js';
import { MyInfoAction } from '../PageActions/MyInfoPageAction.spec.js';

test.describe('My Info Tests', () => {
  test('Enter data in my info page fields', async ({ page }) => {

    const loginActionRef = new LoginAction(page, expect);
    const myInfoActionRef = new MyInfoAction(page, expect);

    await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginActionRef.enterusername('Admin');
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.clickonloginbutton();
    await loginActionRef.waitforsmtime(2);

    await myInfoActionRef.clickmyinfo();
    await myInfoActionRef.enterfirstname('John');
    await myInfoActionRef.entermiddlename('M');
    await myInfoActionRef.enterlastname('Doe');
    await myInfoActionRef.selectnationality();
    await myInfoActionRef.selectmarriedstatus();
    await myInfoActionRef.clicksavebutton();
    await myInfoActionRef.verifyupdatesuccessmessage();
  });
});