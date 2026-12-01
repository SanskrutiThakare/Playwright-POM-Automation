
import { BaseClass } from '../BaseLibrary/BaseClass.spec.js';

export class AdminPage extends BaseClass {

    constructor(page, expect) {

        super(page, expect);

        this.username = this.page.locator("//label[text()='Username']/../following-sibling::div//input");
        this.userRole = this.page.locator("(//div[@class='oxd-select-text-input'])[1]");
        this.employeeName = this.page.locator("//input[@placeholder='Type for hints...']");
        this.status = this.page.locator("(//div[@class='oxd-select-text-input'])[2]");
        this.search_button = this.page.locator("//button[@type='submit']");
        this.reset_button = this.page.locator("//button[normalize-space()='Reset']");
        this.add_button = this.page.locator("//button[normalize-space()='Add']");

    }
}
