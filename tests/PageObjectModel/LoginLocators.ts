import {type Page,type Locator} from '@playwright/test';
export class LoginLocators{
 readonly un: Locator;
  readonly pw: Locator;
  readonly cl: Locator;
  readonly signout:Locator;
constructor(readonly page:Page){
   this.un=page.getByPlaceholder('email@example.com');
   this.pw=page.getByPlaceholder('enter your passsword');
   this.cl=page.locator('#login');
  this.signout= page.getByRole('button', { name: 'Sign Out' });
   
   

}
}
