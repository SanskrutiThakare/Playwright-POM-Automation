
import { LoginPage } from "../PageObjects/LoginPageObject.spec.js";

export class LoginAction extends LoginPage {

    constructor(page, expect) {
        super(page, expect);
    }

    // Enter username
    async enterusername(username) {
        await this.username.fill(username);
    }

    // Enter password
    async enterpassword(password) {
        await this.password.fill(password);
    }

    // Click login button
    async clickonloginbutton() {
        await this.loginbutton.click();
    }

    // Wait for a specified number of seconds
    async waitforsmtime(seconds) {
        await this.page.waitForTimeout(seconds * 1000);
    }
}
