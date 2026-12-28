import {type Locator,type Page} from '@playwright/test';
export class Login{
readonly page:Page;    
readonly username:Locator;
readonly userpwd:Locator;
readonly loginbutton:Locator;
constructor(page:Page){
this.page=page;
this.username=page.getByPlaceholder('email@example.com');
this.userpwd=page.getByPlaceholder('enter your passsword');
this.loginbutton=page.locator('#login');
}
async loginTest(){
    await this.username.fill('shahnawazhadi200@gmail.com');
    await this.userpwd.fill('8744928101Idea');
    await this.loginbutton.click();
}
}