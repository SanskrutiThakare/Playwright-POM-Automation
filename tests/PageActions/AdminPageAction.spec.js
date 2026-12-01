
import { AdminPage } from '../PageObjects/AdminPageObject.spec.js';

export class AdminAction extends AdminPage{

    constructor(page, expect) {

        super(page, expect);

    }

    async enterusername(username) {

        await this.username.fill(username);

    }

    async selectuserrole(role) {

        await this.userRole.click();

        await this.page.getByText(role, { exact: true }).click();

    }

    async enteremployeename(name) {

        await this.employeeName.fill(name);

    }

    async selectstatus(status) {

        await this.status.click();

        await this.page.getByText(status, { exact: true }).click();

    }

    async clicksearchbutton() {

        await this.search_button.click();

    }

    async clickresetbutton() {

        await this.reset_button.click();

    }

    async clickaddbutton() {

        await this.add_button.click();

    }

}
