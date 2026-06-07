import { test, expect } from '@playwright/test';

test.describe('Remove from Cart Functionality', () => {
  test('2.1 Remove single item from cart via cart page', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const addBike = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await expect(addBackpack).toBeVisible();
    await addBackpack.click();
    await addBike.click();
    await expect(cartBadge).toHaveText('2');

    await cartLink.click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(2);

    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(cartBadge).toHaveText('1');
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Bike Light' })).toHaveCount(1);
  });

  test('2.2 Remove item from cart via inventory page', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const addBike = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    const addBolt = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await addBackpack.click();
    await addBike.click();
    await addBolt.click();

    await expect(cartBadge).toHaveText('3');

    await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
    await expect(page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]')).toHaveText('Add to cart');
    await expect(cartBadge).toHaveText('2');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(2);
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Bike Light' })).toHaveCount(0);
  });

  test('2.3 Remove all items from cart one by one', async ({ page }) => {
    await page.goto('/inventory.html');
    const adds = [
      'add-to-cart-sauce-labs-backpack',
      'add-to-cart-sauce-labs-bike-light',
      'add-to-cart-sauce-labs-bolt-t-shirt',
      'add-to-cart-sauce-labs-fleece-jacket',
      'add-to-cart-sauce-labs-onesie',
      'add-to-cart-test.allthethings()-t-shirt-(red)'
    ].map(id => page.locator(`[data-test="${id}"]`));
    const cartBadge = page.locator('.shopping_cart_badge');

    for (const add of adds) await add.click();
    await expect(cartBadge).toHaveText('6');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(6);

    const removes = [
      'remove-sauce-labs-backpack',
      'remove-sauce-labs-bike-light',
      'remove-sauce-labs-bolt-t-shirt',
      'remove-sauce-labs-fleece-jacket',
      'remove-sauce-labs-onesie',
      'remove-test.allthethings()-t-shirt-(red)'
    ];

    for (let i = 0; i < removes.length; i++) {
      await page.locator(`[data-test="${removes[i]}"]`).click();
      const expected = String(6 - (i + 1));
      if (expected === '0') {
        await expect(cartBadge).toHaveCount(0);
      } else {
        await expect(cartBadge).toHaveText(expected);
      }
      await expect(page.locator('.cart_item')).toHaveCount(6 - (i + 1));
    }

    await expect(page.locator('[data-test="continue-shopping"], button#continue-shopping')).toBeVisible();
    await expect(page.locator('[data-test="checkout"], button#checkout')).toBeVisible();
  });

  test('2.4 Remove and re-add the same item', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const removeBackpack = page.locator('[data-test="remove-sauce-labs-backpack"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await addBackpack.click();
    await expect(cartBadge).toHaveText('1');

    await removeBackpack.click();
    await expect(cartBadge).toHaveCount(0);

    await addBackpack.click();
    await expect(cartBadge).toHaveText('1');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item', { hasText: 'Sauce Labs Backpack' })).toHaveCount(1);
  });

  test('2.5 Verify empty cart state', async ({ page }) => {
    await page.goto('/inventory.html');
    // ensure cart is empty
    const cartBadge = page.locator('.shopping_cart_badge');
    if ((await cartBadge.count()) > 0) {
      await page.locator('[data-test="shopping-cart-link"]').click();
      const items = await page.locator('.cart_item').count();
      for (let i = 0; i < items; i++) {
        await page.locator('.cart_item').first().locator('button').click();
      }
    }

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.title')).toHaveText('Your Cart');
    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(page.locator('[data-test="continue-shopping"], button#continue-shopping')).toBeVisible();
    await expect(page.locator('[data-test="checkout"], button#checkout')).toBeVisible();
  });

  test('2.6 Remove item then verify button state on inventory', async ({ page }) => {
    await page.goto('/inventory.html');
    const addBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const removeBackpack = page.locator('[data-test="remove-sauce-labs-backpack"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    await addBackpack.click();
    await expect(removeBackpack).toHaveText('Remove');
    await expect(cartBadge).toHaveText('1');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(0);

    await page.locator('button#continue-shopping').click();
    await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toHaveText('Add to cart');
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });
});
