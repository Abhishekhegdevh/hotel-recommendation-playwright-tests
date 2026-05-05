const { test, expect } = require('@playwright/test');

test('lazy list flow', async ({ page }) => {
    await page.goto('/', {
        waitUntil: 'domcontentloaded',
        timeout: 1000,
       });
    const lazyListButton= page.getByTestId('load-more-items');
  await expect(lazyListButton).toBeVisible();
  await expect(lazyListButton).toBeEnabled();
  for(let i=0;i<3;i++){
    await lazyListButton.click();
  }
  //exactly 15 items should be visible
  const itemList=page.locator("//div[@data-testid='item-list']/div");
  await expect(itemList).toHaveCount(15);
  //const active iteams
  const activeItems=page.locator("//div[@data-testid='item-list']//span[contains(@class,'active-status')]");
const activeItemsCount=await activeItems.count();
expect(activeItemsCount).toBeGreaterThan(0);
  const inactiveItems=page.locator("//div[@data-testid='item-list']//span[contains(@class,'pending-status')]");
  const inactiveItemsCount=await inactiveItems.count();
  expect(inactiveItemsCount).toBeGreaterThan(0);
});