import { Page, Locator } from '@playwright/test';

type Employee = {
    name: string;
    phone: string;
    email: string;
    password: string;
    role: string;
};

export class EmployeePage {
    page: Page;

    menuKaryawan: Locator;
    addBtn: Locator;

    nameInput: Locator;
    phoneInput: Locator;
    emailInput: Locator;
    passwordInput: Locator;

    roleDropdown: Locator;
    saveBtn: Locator;

    successNotif: Locator;

    constructor(page: Page) {
        this.page = page;

        this.menuKaryawan = page.getByRole('link', { name: 'Karyawan' });
        this.addBtn = page.getByRole('button', { name: '+ Tambah Karyawan' });

        this.nameInput = page.getByRole('textbox', { name: 'Masukkan nama lengkap' });
        this.phoneInput = page.getByRole('textbox', { name: 'Masukkan nomor Whatsapp' });
        this.emailInput = page.getByRole('textbox', { name: 'Masukkan email login' });
        this.passwordInput = page.getByRole('textbox', { name: 'Masukkan password login' });

        this.roleDropdown = page.getByRole('combobox');
        this.saveBtn = page.getByRole('button', { name: 'Simpan Perubahan' });

        this.successNotif = page.getByText(/Karyawan/);
    }

    async goto() {
        await this.menuKaryawan.click();
    }

    async openCreate() {
        await this.addBtn.click();
    }

    async fillForm(data: Employee) {
        await this.nameInput.fill(data.name);
        await this.phoneInput.fill(data.phone);
        await this.emailInput.fill(data.email);
        await this.passwordInput.fill(data.password);

        await this.roleDropdown.click();
        await this.page.getByRole('option', { name: data.role }).click();
    }

    async submit() {
        await this.saveBtn.click();
    }

    getSuccessMessage(name: string) {
        return this.page.getByText(`Karyawan "${name}"`);
    }

    async deactivateEmployee(name: string) {
        await this.page
            .getByRole('row', { name })
            .getByLabel('Aksi')
            .click();

        await this.page.getByRole('menuitem', { name: 'Nonaktifkan' }).click();
        await this.page.getByRole('button', { name: 'Ya, Lanjutkan' }).click();
    }

    getDeactivateSuccess(name: string) {
        return this.page.getByText(`Status ${name}`);
    }
}