import { test, expect,Locator } from '@playwright/test';
import{Login} from './PageObjectModel/Login';

test('LoginHomePage',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
   const loginpage= new Login(page);
   await loginpage.loginTest();
   /*  const username:Locator=page.getByPlaceholder('email@example.com');
    const userpwd:Locator=page.getByPlaceholder('enter your passsword');
    const loginbutton:Locator=page.getByTestId('#login'); */
})
