import {type Locator,type Page,expect} from '@playwright/test';
import {LoginLocators} from './LoginLocators';
export class Login{
    readonly page:Page; 
/* readonly page:Page;    
readonly username:Locator;
readonly userpwd:Locator;
readonly loginbutton:Locator; */
readonly loginloc:LoginLocators;
constructor(page:Page){
this.page=page;
/* this.username=page.getByPlaceholder('email@example.com');
this.userpwd=page.getByPlaceholder('enter your passsword');
this.loginbutton=page.locator('#login'); */
this.loginloc=new LoginLocators(page);
}
async loginTest(){
    await this.loginloc.un.fill('shahnawazhadi200@gmail.com');
    await this.loginloc.pw.fill('8744928101Idea');
    await this.loginloc.cl.click();
    const signOut = this.loginloc.signout;
    await expect(signOut).toBeVisible();
   
    
}
}