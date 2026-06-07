import { test, expect } from '@playwright/test';

test.describe('Cart UI and Visual Validation', () => {
  test('Verify cart badge, cart page layout, button state, and empty cart UI', async ({ page }) => {
    const cartBadge = page.locator('.shopping_cart_badge');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const addBikeLight = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    const addBoltTShirt = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    const addOnesie = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
    const removeBikeLight = page.locator('[data-test="remove-sauce-labs-bike-light"]');
    const removeBackpack = page.locator('[data-test="remove-sauce-labs-backpack"]');
    const removeBoltTShirt = page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]');
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    const continueShopping = page.locator('button#continue-shopping');
    const checkoutButton = page.locator('button#checkout');

    // 4.1 Verify cart badge updates correctly
    // ensure we are on the inventory page and elements are ready
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(addBackpack).toBeVisible();

    await expect(cartBadge).toHaveCount(0);

    await addBackpack.click();
    await expect(cartBadge).toHaveText('1');
    await expect(page).toHaveURL(/inventory\.html/);

    await addBikeLight.click();
    await expect(cartBadge).toHaveText('2');

    await addBoltTShirt.click();
    await expect(cartBadge).toHaveText('3');

    await removeBikeLight.click();
    await expect(cartBadge).toHaveText('2');
    await expect(page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]')).toHaveText('Add to cart');

    // 4.2 Verify cart page displays items with correct layout
    await cartLink.click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.title')).toHaveText('Your Cart');

    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(2);

    const backpackItem = cartItems.filter({ hasText: 'Sauce Labs Backpack' });
    await expect(backpackItem.locator('.cart_quantity')).toHaveText('1');
    await expect(backpackItem.locator('.inventory_item_price')).toHaveText('$29.99');
    await expect(backpackItem.locator('button')).toHaveText('Remove');

    const boltTShirtItem = cartItems.filter({ hasText: 'Sauce Labs Bolt T-Shirt' });
    await expect(boltTShirtItem.locator('.cart_quantity')).toHaveText('1');
    await expect(boltTShirtItem.locator('.inventory_item_price')).toHaveText('$15.99');
    await expect(boltTShirtItem.locator('button')).toHaveText('Remove');

    // 4.3 Verify Add/Remove button styling and state changes
    await continueShopping.click();
    await expect(page).toHaveURL(/inventory\.html/);

    await expect(addOnesie).toHaveText('Add to cart');
    await expect(addOnesie).toHaveClass(/btn_primary/);

    await addOnesie.click();
    const onesieRemove = page.locator('[data-test="remove-sauce-labs-onesie"]');
    await expect(onesieRemove).toHaveText('Remove');
    await expect(onesieRemove).toHaveClass(/btn_secondary/);

    await onesieRemove.click();
    await expect(addOnesie).toHaveText('Add to cart');
    await expect(addOnesie).toHaveClass(/btn_primary/);

    // 4.4 Verify Continue Shopping and Checkout buttons are always visible
    await removeBackpack.click();
    await removeBoltTShirt.click();
    await expect(cartBadge).toHaveCount(0);

    await cartLink.click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(continueShopping).toBeVisible();
    await expect(checkoutButton).toBeVisible();
  });
});
