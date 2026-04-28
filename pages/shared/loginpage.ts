import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly inputEmail: Locator;
    readonly inputPassword: Locator;
    readonly btnLogin: Locator;
    readonly imgLogo: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inputEmail = page.getByRole('textbox', { name: 'Email atau Nomor Telepon' });
        this.inputPassword = page.getByRole('textbox', { name: 'Password' });
        this.btnLogin = page.getByRole('button', { name: 'Masuk' });
        this.imgLogo = page.getByRole('img', { name: 'Kazeer' });
    }

    async goto() {
        await this.page.goto('https://dev-kazeer.wins.web.id/login');
    }

    async login(email: string, password: string) {
        await this.inputEmail.fill(email);
        await this.inputPassword.fill(password);
        await this.btnLogin.click();
    }

    async clickLogo() {
        await this.imgLogo.click();
    }
}