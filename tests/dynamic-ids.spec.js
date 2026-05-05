const { test, expect } = require('@playwright/test');

test('dynamicids Flow', async ({ page }) => {
    await page.goto('/', {
        waitUntil: 'domcontentloaded',
        timeout: 10000,
    });

 const Flaky=page.locator("[data-testid='flaky-tab']")
 await expect(Flaky).toBeVisible();
 await Flaky.click();
 await page.mouse.wheel(0, 300);
    page.locator("//button[@onclick='regenerateIds()']").click();
    await page.locator("[data-name='Beta']").click();
    await expect(page.getByTestId('selected-item')).toHaveText('Selected: Beta')
});