const { test, expect } = require('@playwright/test');

test('Delayed Button Flow', async ({ page }) => {
    await page.goto('/', {
        waitUntil: 'domcontentloaded',
        timeout: 1000,
    });
    const startProcessButton = page.locator("//button[@data-testid='start-process']");
  await expect(startProcessButton).toBeVisible();
  await startProcessButton.click();
  
   const confirmButton=page.locator("//button[@data-testid='confirm-button']")
   await expect(confirmButton).toBeVisible();
   await confirmButton.click()
   //Action Confirmed Successfully!
   await expect(page.getByText('Action Confirmed Successfully!')).toBeVisible();
});