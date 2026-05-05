const { test, expect } = require('@playwright/test');

test('model Flow', async ({ page }) => {
    await page.goto('/', {
        waitUntil: 'domcontentloaded',
        timeout: 10000
    });

    const responsive = page.getByTestId('responsive-tab');
 await expect(responsive).toBeVisible();
 await responsive.click();
 await page.mouse.wheel(0, 700);
 await page.locator("[data-testid='open-modal']").click()
 await page.locator("[data-testid='show-details']").click()
 await page.locator("[data-testid='final-confirm']").click()
 
await expect(page.getByTestId('modal-result')).toHaveText('Result: confirmed',{
    timeout:2000,
})
});