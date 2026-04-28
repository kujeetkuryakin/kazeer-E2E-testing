import { test, expect } from '@playwright/test';
import { EmployeePage } from '../../pages/admin/add-nonaktifkaryawan';
import { LoginPage } from '../../pages/shared/loginpage';

test('admin create, deactivate, then login should fail', async ({ page, browser }) => {
    const employeePage = new EmployeePage(page);

    const timestamp = Date.now();

    const employee = {
        name: `Test Karyawan ${timestamp}`,
        phone: `08${timestamp.toString().slice(-10)}`,
        email: `test_${timestamp}@mail.com`,
        password: '12344321',
        role: 'Cashier'
    };

    await page.goto('/app/dashboard');

    await employeePage.goto();
    await employeePage.openCreate();
    await employeePage.fillForm(employee);
    await employeePage.submit();

    await expect(
        employeePage.getSuccessMessage(employee.name)
    ).toBeVisible();

    await employeePage.deactivateEmployee(employee.name);

    await expect(
        employeePage.getDeactivateSuccess(employee.name)
    ).toBeVisible();

    // Beri waktu lebih lama agar sistem memproses deaktivasi (sinkronisasi DB)
    await page.waitForTimeout(5000);

    const newContext = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const newPage = await newContext.newPage();

    const login = new LoginPage(newPage);

    await login.goto();
    await login.login(employee.email, employee.password);

    await expect(
        newPage.getByText(/nonaktif|inactive|tidak aktif/i)
    ).toBeVisible();

    await expect(newPage).toHaveURL(/login/);
});