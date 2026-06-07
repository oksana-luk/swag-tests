import { test, expect } from '@playwright/test';

test.describe('Add to Cart Functionality', () => {
  test('1.1 Add single product to cart', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await expect(addBackpack).toBeVisible();
    await expect(cartBadge).toHaveCount(0);

    await addBackpack.click();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toHaveText('Remove');
    await expect(cartBadge).toHaveText('1');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart\.html/);
    const backpackItem = page.locator('.cart_item', { hasText: 'Sauce Labs Backpack' });
    await expect(backpackItem).toHaveCount(1);
    await expect(backpackItem.locator('.cart_quantity')).toHaveText('1');
    await expect(backpackItem.locator('.inventory_item_price')).toHaveText('$29.99');
    await expect(backpackItem.locator('button')).toHaveText('Remove');
  });

  test('1.2 Add multiple different products to cart', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const addBikeLight = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    const addBolt = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await expect(addBackpack).toBeVisible();

    await addBackpack.click();
    await addBikeLight.click();
    await addBolt.click();

    await expect(cartBadge).toHaveText('3');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart\.html/);

    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(3);

    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Backpack' }).locator('.inventory_item_price')).toHaveText('$29.99');
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Bike Light' }).locator('.inventory_item_price')).toHaveText('$9.99');
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Bolt T-Shirt' }).locator('.inventory_item_price')).toHaveText('$15.99');
  });

  test('1.3 Add highest and lowest priced items', async ({ page }) => {
    await page.goto('/inventory.html');
    const addFleece = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
    const addOnesie = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await expect(addFleece).toBeVisible();
    await expect(addOnesie).toBeVisible();

    await addFleece.click();
    await addOnesie.click();

    await expect(cartBadge).toHaveText('2');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart\.html/);

    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Fleece Jacket' }).locator('.inventory_item_price')).toHaveText('$49.99');
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Onesie' }).locator('.inventory_item_price')).toHaveText('$7.99');
  });

  test('1.4 Add same product from inventory multiple times', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const removeBackpack = page.locator('[data-test="remove-sauce-labs-backpack"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await expect(addBackpack).toBeVisible();

    await addBackpack.click();
    await expect(removeBackpack).toHaveText('Remove');
    await expect(cartBadge).toHaveText('1');

    // attempt to click Add again if present (should not increment)
    if (await addBackpack.count() > 0) {
      await addBackpack.click();
    }

    await expect(cartBadge).toHaveText('1');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.cart_item').locator('.cart_quantity')).toHaveText('1');
  });

  test('1.5 Add to cart persists across page navigation and sort changes', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const addBikeLight = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    const cartBadge = page.locator('.shopping_cart_badge');
    const sortSelect = page.locator('.product_sort_container');

    await expect(addBackpack).toBeVisible();

    await addBackpack.click();
    await addBikeLight.click();

    await expect(cartBadge).toHaveText('2');

    // change sort order
    await sortSelect.selectOption({ label: 'Price (low to high)' });
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
    await expect(cartBadge).toHaveText('2');

    await sortSelect.selectOption({ label: 'Name (Z to A)' });
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
    await expect(cartBadge).toHaveText('2');

    // navigate to a product and back
    await page.locator('a', { hasText: 'Sauce Labs Backpack' }).first().click();
    await expect(page).toHaveURL(/inventory-item\.html/);
    await page.goBack();

    await expect(cartBadge).toHaveText('2');
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
  });
});
