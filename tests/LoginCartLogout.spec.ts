import { test, expect } from '@playwright/test';
import { Login } from './PageObjectModel/Login';

test('log in, add Zara Coat to cart, and log out', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const loginPage = new Login(page);
    await loginPage.loginTest();

    const signOut = page.getByRole('button', { name: 'Sign Out' });
    await expect(signOut).toBeVisible();

    const search = page.getByRole('textbox', { name: 'search' });
    await search.fill('ZARA COAT');
    await search.press('Enter');

    await expect(page.getByRole('heading', { name: 'ZARA COAT 3' })).toBeVisible();
    const zaraCoat = page.locator('.card').filter({
        has: page.getByRole('heading', { name: 'ZARA COAT 3' }),
    });
    await expect(zaraCoat).toHaveCount(1);
    await zaraCoat.getByRole('button', { name: /add to cart/i }).click();
    await page.getByRole('navigation').getByRole('button', { name: /cart/i }).click();
    await expect(page.getByText('ZARA COAT 3', { exact: true })).toBeVisible();
    await expect(signOut).toBeVisible();

    await signOut.click();
    await expect(page.getByPlaceholder('email@example.com')).toBeVisible();
});
