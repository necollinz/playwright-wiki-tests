const { test, expect } = require('@playwright/test');

test.describe('Wikipedia main page', () => {

    test('should display main heading and search input', async ({ page }) => {
        await page.goto('/');

        await expect(page.locator('h1')).toContainText('Wikipedia');
        await expect(page.locator('.central-textlogo__image')).toBeVisible();
        await expect(page.locator('input[name="search"]')).toBeVisible();
    });

    test('should search and show results', async ({ page }) => {
        await page.goto('/');

        const searchInput = page.locator('input[name="search"]');
        await searchInput.fill('Playwright');
        await searchInput.press('Enter');

        // при точном совпадении википедия сразу открывает статью, а не страницу результатов
        await expect(page).toHaveURL(/\/wiki\/Playwright/);
        await expect(page.locator('h1')).toContainText('Playwright');
    });

    test('should navigate to English Wikipedia', async ({ page }) => {
        // ссылки на языки на главной скрыты, поэтому иду напрямую
        await page.goto('https://en.wikipedia.org/');

        // en.wikipedia.org редиректит на /wiki/Main_Page
        await expect(page).toHaveURL('https://en.wikipedia.org/wiki/Main_Page');

        // на странице два h1, поэтому беру конкретный по роли
        await expect(
            page.getByRole('heading', { name: 'Welcome to Wikipedia' })
        ).toBeVisible();
    });
});