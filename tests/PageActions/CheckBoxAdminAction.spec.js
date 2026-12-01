import { CheckBoxAdminObject } from '../PageObjects/CheckBoxAdminObject.spec.js';

export class CheckBoxAdminAction extends CheckBoxAdminObject {

    constructor(page, expect) {
        super(page, expect);
    }

    async navigateToAdmin() {
        await this.adminMenuLink.click();
        await this.expect(this.page).toHaveURL(/viewSystemUsers/);
        console.log("Navigated to Admin Page");
    }

    async addEssUser(username) {   // ADDED: creates an ESS user so the search has a row to delete
        await this.page.getByRole('button', { name: 'Add' }).click();
        await this.page.locator("//label[text()='User Role']//parent::div//following-sibling::div//i").click();
        await this.dropdownOption('ESS').click();

        await this.page.locator("//label[text()='Employee Name']//parent::div//following-sibling::div//input").fill('a');
        await this.page.getByRole('option').filter({ hasNotText: 'Searching' }).first().click();

        await this.page.locator("//label[text()='Status']//parent::div//following-sibling::div//i").click();
        await this.dropdownOption('Enabled').click();

        await this.page.locator("//label[text()='Username']//parent::div//following-sibling::div//input").fill(username);
        await this.page.locator("//label[text()='Password']//parent::div//following-sibling::div//input").fill('Test@1234');
        await this.page.locator("//label[text()='Confirm Password']//parent::div//following-sibling::div//input").fill('Test@1234');

        await this.page.getByRole('button', { name: 'Save' }).click();
        await this.expect(this.page).toHaveURL(/viewSystemUsers/);
        console.log("ESS user created: " + username);
    }

    async selectUserRole(role) {
        await this.userRoleDropdown.click();
        await this.dropdownOption(role).click();
    }

    async clickSearch() {
        await this.searchButton.click();
        await this.expect(this.page.getByText(/\(\d+\) Records? Found/)).toBeVisible();
        console.log("Search Button Clicked");
    }

    async selectFirstCheckbox() {
        const firstRow = this.userRows.first();
        await this.expect(firstRow).toContainText('ESS');
        await firstRow.locator("input[type='checkbox']").check({ force: true });
        await this.deleteSelectedButton.waitFor({ state: 'visible' });
        console.log("First Record Selected");
    }

    async clickDelete() {

        await this.deleteSelectedButton.click();

        console.log("Delete Selected Clicked");
    }

    async confirmDelete() {
        await this.yesDeleteButton.waitFor({ state: 'visible' });
        await this.yesDeleteButton.click();
        console.log("User Deleted Successfully");
    }
}