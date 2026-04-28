import { test, expect } from '@playwright/test';
import { EmployeePage } from '../../pages/admin/addkaryawan';


test('admin create employee success', async ({ page }) => {
    const employeePage = new EmployeePage(page);

    const timestamp = Date.now();

    const employee = {
        name: `Test Karyawan ${timestamp}`,
        phone: `08${timestamp.toString().slice(-10)}`,
        email: `testkaryawan_${timestamp}@mail.com`,
        password: '12344321',
        role: 'Cashier'
    };

    await page.goto('https://dev-kazeer.wins.web.id/app/dashboard');

    await employeePage.goto();
    await employeePage.openCreate();
    await employeePage.fillForm(employee);
    await employeePage.submit();

    await expect(
        employeePage.getSuccessMessage(employee.name)
    ).toBeVisible();
});