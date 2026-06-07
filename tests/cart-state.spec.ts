import { test, expect } from '@playwright/test';

test.describe('Cart State Management and Edge Cases', () => {
  test('3.1 Cart state persists when navigating between pages', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const addFleece = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await expect(addBackpack).toBeVisible();
    await addBackpack.click();
    await addFleece.click();
    await expect(cartBadge).toHaveText('2');

    // open product detail (Backpack) then navigate back
    await page.locator('a', { hasText: 'Sauce Labs Backpack' }).first().click();
    await expect(page).toHaveURL(/inventory-item\.html/);
    await page.goBack();

    await expect(cartBadge).toHaveText('2');
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-fleece-jacket"]')).toBeVisible();

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Backpack' })).toHaveCount(1);
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Fleece Jacket' })).toHaveCount(1);
  });

  test('3.2 Add item with different sort orders applied', async ({ page }) => {
    await page.goto('/inventory.html');
    const sortSelect = page.locator('.product_sort_container');
    const addFleece = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
    const addOnesie = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await expect(sortSelect).toBeVisible();
    await sortSelect.selectOption({ label: 'Price (high to low)' });
    await expect(addFleece).toBeVisible();
    await addFleece.click();
    await expect(cartBadge).toHaveText('1');

    await sortSelect.selectOption({ label: 'Price (low to high)' });
    await expect(addOnesie).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-fleece-jacket"]')).toBeVisible();
    await addOnesie.click();
    await expect(cartBadge).toHaveText('2');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Fleece Jacket' })).toHaveCount(1);
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Onesie' })).toHaveCount(1);
  });

  test('3.3 Verify button states do not create duplicates under rapid clicks', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await expect(addBackpack).toBeVisible();
    await addBackpack.click();
    await expect(cartBadge).toHaveText('1');

    // Rapidly click Bike Light add button multiple times, but stop once the button changes to Remove.
    for (let i = 0; i < 5; i++) {
      const addBike = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
      if (await addBike.count() === 0) break;
      await addBike.click();
    }

    // Only one Bike Light should be added
    await expect(cartBadge).toHaveText('2');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Bike Light' })).toHaveCount(1);
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Backpack' })).toHaveCount(1);
  });

  test('3.4 Remove item does not affect other items in cart', async ({ page }) => {
    await page.goto('/inventory.html');
    const productIds = [
      'add-to-cart-sauce-labs-backpack',
      'add-to-cart-sauce-labs-bike-light',
      'add-to-cart-sauce-labs-bolt-t-shirt',
      'add-to-cart-sauce-labs-fleece-jacket',
      'add-to-cart-sauce-labs-onesie',
      'add-to-cart-test.allthethings()-t-shirt-(red)'
    ];

    for (const id of productIds) {
      await page.locator(`[data-test="${id}"]`).click();
    }

    await expect(page.locator('.shopping_cart_badge')).toHaveText('6');
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(6);

    // remove Bolt T-Shirt
    await page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(5);
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Bolt T-Shirt' })).toHaveCount(0);

    // verify other items remain
    const remaining = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)'];
    for (const name of remaining) {
      await expect(page.locator('.cart_item', { hasText: name })).toHaveCount(1);
    }

    // navigate back to inventory and check button states
    await page.locator('button#continue-shopping').click();
    await expect(page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')).toHaveText('Add to cart');
    for (const id of productIds.filter(id => !id.includes('bolt-t-shirt'))) {
      const removeSelector = id.replace('add-to-cart', 'remove');
      await expect(page.locator(`[data-test="${removeSelector}"]`)).toBeVisible();
    }
  });

  test('3.5 Add item to cart from different product sort orders', async ({ page }) => {
    await page.goto('/inventory.html');
    const sortSelect = page.locator('.product_sort_container');
    await expect(sortSelect).toBeVisible();

    // Sort A to Z and add first two items
    await sortSelect.selectOption({ label: 'Name (A to Z)' });
    const firstAItem = page.locator('.inventory_item').first();
    const secondAItem = page.locator('.inventory_item').nth(1);
    await firstAItem.locator('button').click();
    await secondAItem.locator('button').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    // Sort Z to A and add first two in this order
    await sortSelect.selectOption({ label: 'Name (Z to A)' });
    const firstZItem = page.locator('.inventory_item').first();
    const secondZItem = page.locator('.inventory_item').nth(1);
    await firstZItem.locator('button').click();
    await secondZItem.locator('button').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('4');

    await page.locator('[data-test="shopping-cart-link"]').click();
    // verify four distinct items present
    await expect(page.locator('.cart_item')).toHaveCount(4);
  });
});
