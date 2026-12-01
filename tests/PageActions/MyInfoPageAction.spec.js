// PageActions/MyInfoPageAction.spec.js
import { MyInfoPage } from '../PageObjects/MyInfoPageObject.spec.js';

export class MyInfoAction extends MyInfoPage {
   /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
     super(page,expect);
  }
    async clickmyinfo() {   
    await this.myinfotab.scrollIntoViewIfNeeded();
    await this.myinfotab.click();
    await this.waitForSomeSeconds(2);
  }

   async enterfirstname(firstname) {
    await this.firstname.scrollIntoViewIfNeeded();
    await this.firstname.clear();
    await this.firstname.screenshot({ path: 'screenshots/firstnamebeforeclear.png' });    await this.firstname.fill(firstname);
    await this.waitForSomeSeconds(2);
    await this.firstname.screenshot({ path: 'screenshots/firstnameafterfill.png' });  }

  async entermiddlename(middlename) {
    await this.middlename.scrollIntoViewIfNeeded();
    await this.middlename.fill(middlename);
    await this.waitForSomeSeconds(2);
  }

  async enterlastname(lastname) {
    await this.lastname.scrollIntoViewIfNeeded();
    await this.lastname.fill(lastname);
    await this.waitForSomeSeconds(2);
  }

  async selectnationality() {
    await this.nationalitydropdownarrow.scrollIntoViewIfNeeded();
    await this.nationalitydropdownarrow.click();
    await this.waitForSomeSeconds(2);
    await this.nationalitydropdownvalue.scrollIntoViewIfNeeded();
    await this.nationalitydropdownvalue.click();
    await this.waitForSomeSeconds(2);
  }

  async selectmarriedstatus() {
    await this.marriedstatusdropdownarrow.scrollIntoViewIfNeeded();
    await this.marriedstatusdropdownarrow.click();
    await this.waitForSomeSeconds(2);
    await this.marriedstatusdropdownvalue.scrollIntoViewIfNeeded();
    await this.marriedstatusdropdownvalue.click();
    await this.waitForSomeSeconds(2);
  }

  async clicksavebutton() {
    await this.savebutton.scrollIntoViewIfNeeded();
    await this.savebutton.click();
    await this.waitForSomeSeconds(1);
  }

  async verifyupdatesuccessmessage() {
    await this.successmessage.scrollIntoViewIfNeeded();
    await this.expect(this.successmessage).toBeVisible();
    var message = await this.successmessage.textContent();
    await this.expect(message).toContain("Successfully Updated");
    
  }
async waitForSomeSeconds(seconds) {
    await this.page.waitForTimeout(seconds * 1000);
}
  

}

// module.exports = { LoginPage };
