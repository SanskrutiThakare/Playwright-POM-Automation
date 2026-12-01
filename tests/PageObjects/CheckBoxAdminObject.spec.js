import { BaseClass } from '../BaseLibrary/BaseClass.spec.js';

export class CheckBoxAdminObject extends BaseClass {

    constructor(page, expect) {
        super(page, expect);


        this.adminMenuLink = this.page.locator("//span[text()='Admin']");
        this.userRoleDropdown = this.page.locator("//label[text()='User Role']//following::i[1]");
        this.dropdownOption = (role) => this.page.getByRole('option', { name: role, exact: true });
        this.searchButton = this.page.locator("//button[normalize-space()='Search']");
        this.userRows = this.page.locator(".oxd-table-body .oxd-table-row");
        this.firstCheckbox = this.page.locator(".oxd-table-body .oxd-table-row").first().locator("span.oxd-checkbox-input");   // CHANGED: targets the first row's checkbox
        this.deleteSelectedButton = this.page.locator("//button[normalize-space()='Delete Selected']");
        this.yesDeleteButton = this.page.locator("//button[normalize-space()='Yes, Delete']");

    }
}