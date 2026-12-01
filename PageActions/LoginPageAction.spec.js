import { LoginPage } from "../PageObjects/LoginPageObject.spec";

 export class LoginAction extends LoginPage{
    constructor(page ,expect){
        super(page,expect)
    }
    //async for methods to synchronize
    //await for commands to wait
    async enterusername(username){
       await this.username.fill(username);
        await this.username.scrollIntoViewIfNeeded();
    }
    async enterpassword(password){
        await this.page.fill(this.password,password);
    }

    async clickonloginbutton(){
        await this.page.click(this.loginbutton);
    }
    async waitforsmtime(seconds){
        await this.page.waitForTimeout(seconds * 1000)
    }

}