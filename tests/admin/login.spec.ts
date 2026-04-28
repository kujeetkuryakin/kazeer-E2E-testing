import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/shared/loginpage';

test('login test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('vladimirbatface@gmail.com', '12344321');
    await loginPage.clickLogo();
});