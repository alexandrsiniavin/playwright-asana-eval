import {test as base, expect, Page} from '@playwright/test';
import { LoginPage} from '../pages/login.page';

type Fixtures = {
    login: (opts?: {user?: string; pass?: string}) => Promise<void>;
}

export const test = base.extend<Fixtures>({
    login: async ({page}, use) => {
        const fn = async ({user, pass}: {user?: string; pass?: string} = {}) =>{
            const u = user ?? process.env.LOGIN_USER ?? 'admin';
            const p = pass ?? process.env.LOGIN_PASS ??'password123' 

            const loginPage = new LoginPage(page as Page);
            await loginPage.goto();
            await loginPage.signIn(u,p)

            // fixtures/auth.ts (inside login fixture, after clicking "Sign in")
            await expect(page.getByRole('heading', { name: 'Web Application', level: 1 })).toBeVisible();
            await expect(page.getByRole('button', { name: /Web Application/ })).toBeVisible();
            await expect(page.getByRole('button', { name: /Mobile Application/ })).toBeVisible();
            await expect(page.getByRole('button', { name: /Marketing Campaign/ })).toBeVisible();
            await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

        };
        await use(fn)
    }
})

export { expect} from '@playwright/test'