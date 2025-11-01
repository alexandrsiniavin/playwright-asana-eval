import {test, expect} from '../fixtures/auth';

test('logs in with demo credentials', async ({page, login})=>{
    await login();

    await expect(page.getByRole('heading', { name: 'Web Application', level: 1 })).toBeVisible();
    await expect(page.getByRole('button', { name: /Web Application/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Mobile Application/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Marketing Campaign/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    await expect(page.getByText(/^To Do \(\d+\)$/)).toBeVisible();
})