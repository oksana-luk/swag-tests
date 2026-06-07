require('dotenv').config();

const { test: setup, expect } = require('@playwright/test');
const path = require('path');

// Path where the session will be stored (gitignored)
const SESSION_FILE = path.resolve(__dirname, '../.auth/session.json');

// Read credentials from env (never hard-code passwords in source!)
const LOGIN    = process.env.SWAG_USERNAME    ?? 'your-username';
const PASSWORD = process.env.SWAG_PASSWORD ?? 'your-password';

setup('authenticate with Saucedemo', async ({ page }) => {
  // ── 1. Open sign-in page ────────────────────────────────────────────────────
  await page.goto('https://www.saucedemo.com/');

  // ── 2. Enter login ──────────────────────────────────────────────────────────
  await page.locator('#user-name').fill(LOGIN);

  // ── 3. Enter password ───────────────────────────────────────────────────────
  await page.locator('#password').fill(PASSWORD);
  await page.locator('#login-button').click();

  // ── 5. Verify we are logged in ──────────────────────────────────────────────
  await expect(page).toHaveURL(/saucedemo\.com/, { timeout: 20_000 });


await expect(page.locator('[data-test="primary-header"]')).toContainText('Swag Labs');
await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
await expect(page.getByText('Swag Labs')).toBeVisible();
await expect(page.locator('[data-test="title"]')).toBeVisible();

  // ── 6. Save session to disk ─────────────────────────────────────────────────
  await page.context().storageState({ path: SESSION_FILE });
});
