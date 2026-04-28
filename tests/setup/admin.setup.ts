import { test as setup } from '@playwright/test';
import { LoginPage } from '../../pages/shared/loginpage';

setup('admin login and save session', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('vladimirbatface@gmail.com', '12344321');
    await page.waitForURL('https://dev-kazeer.wins.web.id/app/dashboard');
    await page.context().storageState({ path: 'Storage/admin.json' });
});