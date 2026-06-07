# Products Test Plan

## Application Overview

A test plan for the Saucedemo product cart and checkout flows implemented by tests/products.test.js.

## Test Scenarios

### 1. Products UI and Cart

**Seed:** `tests/auth.setup.js`

#### 1.1. Add and verify multiple items in the cart

**File:** `specs/products-operations.md`

**Steps:**
  1. Open the inventory page at /inventory.html.
    - expect: The inventory page loads successfully.
  2. Click Add to cart on two distinct products.
    - expect: The shopping cart badge updates to reflect the added items.
  3. Verify the shopping cart badge shows a count of 2.
    - expect: The cart badge contains text '2'.

#### 1.2. Verify cart contents and remove items

**File:** `specs/products-operations.md`

**Steps:**
  1. Open the shopping cart page.
    - expect: The cart page loads successfully.
  2. Confirm both added items are visible inside the cart.
    - expect: Both product entries are visible in the cart list.
  3. Remove one product from the cart.
    - expect: The cart badge count decrements to 1.
  4. Remove the second product from the cart.
    - expect: The cart shows the empty cart layout with expected labels.

#### 1.3. Complete checkout information flow

**File:** `specs/products-operations.md`

**Steps:**
  1. With at least one item in the cart, click the checkout button.
    - expect: The checkout information page loads.
  2. Fill first name, last name, and postal code fields.
    - expect: Each input accepts typed values.
  3. Click the continue button.
    - expect: The flow proceeds to the next checkout step.
