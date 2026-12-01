// Pre-code lanuching browser and hitting url of website
//Postcode closing the website and browser
//goto methods accepts the url
export class BaseClass{
    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     * 
     * 
     */


    //constructor  is also use for chaining two class or object& action
    constructor(page ,expect){
        this.page= page
        this.expect=expect
        

    }
    async launchbrowserandgotourl(url) {
    await this.page.goto(url, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });
}
    async closebrowser(){

    }


}