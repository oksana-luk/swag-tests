# Saucedemo Cart Management Test Plan

## Application Overview


Test plan for the Sauce Demo e-commerce application focusing on shopping cart functionality, specifically testing the ability to add items to the cart, remove items from the cart, manage cart state, and verify proper cart behavior across different user interactions. The application allows authenticated users to browse 6 products and manage their shopping cart through Add/Remove buttons that toggle based on cart state.


## Test Scenarios

### 1. Add to Cart Functionality

**Seed:** `tests/auth.setup.js`

#### 1.1. Add single product to cart

**File:** `tests/add-to-cart.spec.ts`

**Steps:**
  1. Navigate to inventory page and verify 6 products are displayed
    - expect: All 6 products (Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test T-Shirt) are visible with 'Add to cart' buttons
  2. Click 'Add to cart' button for Sauce Labs Backpack
    - expect: Button changes to 'Remove'
    - expect: Shopping cart badge displays '1'
    - expect: Page remains on inventory
  3. Navigate to cart page by clicking shopping cart icon
    - expect: Cart page displays 1 item
    - expect: Backpack is listed with quantity 1
    - expect: $29.99 price is displayed
    - expect: Remove button is visible for the item

#### 1.2. Add multiple different products to cart

**File:** `tests/add-to-cart.spec.ts`

**Steps:**
  1. Start from inventory page
    - expect: All 6 products displayed with 'Add to cart' buttons
  2. Add Sauce Labs Backpack to cart
    - expect: Cart badge shows '1'
    - expect: Backpack button changes to 'Remove'
  3. Add Sauce Labs Bike Light to cart
    - expect: Cart badge shows '2'
    - expect: Bike Light button changes to 'Remove'
  4. Add Sauce Labs Bolt T-Shirt to cart
    - expect: Cart badge shows '3'
    - expect: T-Shirt button changes to 'Remove'
  5. Navigate to cart page
    - expect: Cart displays 3 items with quantities: Backpack (qty 1), Bike Light (qty 1), Bolt T-Shirt (qty 1)
    - expect: All three items show their respective prices: $29.99, $9.99, $15.99

#### 1.3. Add highest and lowest priced items

**File:** `tests/add-to-cart.spec.ts`

**Steps:**
  1. From inventory, identify the most expensive item (Fleece Jacket - $49.99) and least expensive (Onesie - $7.99)
    - expect: Both items are visible on the page
  2. Add Sauce Labs Fleece Jacket ($49.99) to cart
    - expect: Cart badge shows '1'
    - expect: Fleece Jacket button changes to 'Remove'
  3. Add Sauce Labs Onesie ($7.99) to cart
    - expect: Cart badge shows '2'
    - expect: Onesie button changes to 'Remove'
  4. View cart
    - expect: Both items displayed with correct quantities (qty 1 each)
    - expect: Prices shown: $49.99 and $7.99

#### 1.4. Add same product from inventory multiple times

**File:** `tests/add-to-cart.spec.ts`

**Steps:**
  1. From inventory, click 'Add to cart' for Sauce Labs Backpack
    - expect: Cart badge shows '1'
    - expect: Button changes to 'Remove'
  2. Click 'Add to cart' for Backpack again
    - expect: Button remains 'Remove'
    - expect: No error message appears
    - expect: Cart badge remains '1' (not incrementing quantity)
  3. Navigate to cart to verify state
    - expect: Cart shows 1 item (Backpack)
    - expect: Quantity displays as 1, not 2

#### 1.5. Add to cart persists across page navigation

**File:** `tests/add-to-cart.spec.ts`

**Steps:**
  1. From inventory, add Sauce Labs Backpack and Bike Light to cart
    - expect: Cart badge shows '2'
  2. Change sort order to 'Price (low to high)'
    - expect: Products re-sort
    - expect: Backpack and Bike Light buttons still show 'Remove'
    - expect: Cart badge still shows '2'
  3. Change sort order to 'Name (Z to A)'
    - expect: Products re-sort again
    - expect: Cart state persists
    - expect: Cart badge still shows '2'
  4. Navigate away to Logout menu and then cancel (go back)
    - expect: Cart badge still shows '2'
    - expect: Added items' buttons still show 'Remove'

### 2. Remove from Cart Functionality

**Seed:** `tests/auth.setup.js`

#### 2.1. Remove single item from cart via cart page

**File:** `tests/remove-from-cart.spec.ts`

**Steps:**
  1. From inventory, add Backpack and Bike Light to cart (cart badge shows '2')
    - expect: Both items added successfully
  2. Navigate to cart page
    - expect: Cart displays 2 items
    - expect: Each item has a 'Remove' button
  3. Click 'Remove' button for Backpack
    - expect: Backpack is removed from cart display
    - expect: Cart badge changes from '2' to '1'
    - expect: Bike Light remains in cart
    - expect: Bike Light's Remove button is still visible

#### 2.2. Remove item from cart via inventory page

**File:** `tests/remove-from-cart.spec.ts`

**Steps:**
  1. From inventory, add Backpack, Bike Light, and Bolt T-Shirt to cart
    - expect: Cart badge shows '3'
    - expect: All three buttons show 'Remove'
  2. Click 'Remove' button for Bike Light while on inventory page
    - expect: Bike Light button changes to 'Add to cart'
    - expect: Cart badge changes from '3' to '2'
  3. Navigate to cart page
    - expect: Cart displays 2 items: Backpack and Bolt T-Shirt
    - expect: Bike Light is not in cart

#### 2.3. Remove all items from cart one by one

**File:** `tests/remove-from-cart.spec.ts`

**Steps:**
  1. From inventory, add all 6 products to cart
    - expect: Cart badge shows '6'
    - expect: All 6 product buttons show 'Remove'
  2. Navigate to cart page
    - expect: Cart displays all 6 items
  3. Click Remove button for each item sequentially: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test T-Shirt
    - expect: After each removal, the item disappears from cart display
    - expect: Cart badge decrements: 6 → 5 → 4 → 3 → 2 → 1 → 0
    - expect: After final removal, cart is empty with only 'Continue Shopping' and 'Checkout' buttons visible
    - expect: No items listed in QTY/Description columns

#### 2.4. Remove and re-add the same item

**File:** `tests/remove-from-cart.spec.ts`

**Steps:**
  1. From inventory, add Sauce Labs Backpack to cart
    - expect: Cart badge shows '1'
    - expect: Button shows 'Remove'
  2. Click 'Remove' button for Backpack
    - expect: Button changes to 'Add to cart'
    - expect: Cart badge shows '0'
  3. Click 'Add to cart' button for Backpack again
    - expect: Button changes back to 'Remove'
    - expect: Cart badge shows '1'
  4. Navigate to cart
    - expect: Backpack is in cart with quantity 1

#### 2.5. Verify empty cart state

**File:** `tests/remove-from-cart.spec.ts`

**Steps:**
  1. Remove all items from cart (either via cart page or inventory)
    - expect: Cart badge shows '0' or disappears
  2. Navigate to cart page
    - expect: 'Your Cart' heading is displayed
    - expect: QTY and Description column headers are visible
    - expect: No items are listed between headers and buttons
    - expect: Continue Shopping button is visible and clickable
    - expect: Checkout button is visible

#### 2.6. Remove item then verify button state on inventory

**File:** `tests/remove-from-cart.spec.ts`

**Steps:**
  1. From inventory, add Backpack to cart
    - expect: Button shows 'Remove'
    - expect: Cart badge shows '1'
  2. Navigate to cart and remove Backpack
    - expect: Item removed from cart
  3. Navigate back to inventory
    - expect: Backpack button now shows 'Add to cart' instead of 'Remove'
    - expect: Cart badge shows '0' or is not visible

### 3. Cart State Management and Edge Cases

**Seed:** `tests/auth.setup.js`

#### 3.1. Cart state persists when navigating between pages

**File:** `tests/cart-state.spec.ts`

**Steps:**
  1. From inventory, add Backpack ($29.99) and Fleece Jacket ($49.99) to cart
    - expect: Cart badge shows '2'
  2. Click on product name link (Backpack) to view product details
    - expect: Product detail page loads
  3. Navigate back to inventory
    - expect: Cart badge still shows '2'
    - expect: Backpack and Fleece Jacket buttons show 'Remove'
  4. Navigate to cart
    - expect: Both items are still in cart

#### 3.2. Add item with different sort orders applied

**File:** `tests/cart-state.spec.ts`

**Steps:**
  1. Sort inventory by 'Price (high to low)'
    - expect: Fleece Jacket appears first
    - expect: All products are sorted
  2. Add Fleece Jacket (first item) to cart
    - expect: Cart badge shows '1'
  3. Change sort to 'Price (low to high)'
    - expect: Onesie now appears first
    - expect: Fleece Jacket button still shows 'Remove'
    - expect: Cart badge still shows '1'
  4. Add Onesie to cart
    - expect: Cart badge shows '2'
  5. View cart
    - expect: Both Fleece Jacket and Onesie are in cart

#### 3.3. Verify button states don't change incorrectly

**File:** `tests/cart-state.spec.ts`

**Steps:**
  1. Add Backpack to cart
    - expect: Backpack button shows 'Remove'
  2. Rapidly click another product's 'Add to cart' button (e.g., Bike Light) multiple times
    - expect: Button toggles between 'Remove' and 'Add to cart'
    - expect: Only one instance of Bike Light in cart (quantity 1)
    - expect: No duplicate entries
  3. View cart
    - expect: Backpack shows qty 1
    - expect: Bike Light shows qty 1
    - expect: No duplicate items

#### 3.4. Remove item does not affect other items in cart

**File:** `tests/cart-state.spec.ts`

**Steps:**
  1. Add all 6 products to cart
    - expect: Cart badge shows '6'
  2. Navigate to cart and remove Bolt T-Shirt
    - expect: Bolt T-Shirt is removed
    - expect: Cart badge shows '5'
  3. Verify remaining items: Backpack, Bike Light, Fleece Jacket, Onesie, Test T-Shirt
    - expect: All 5 remaining items are still in cart with correct quantities and prices
    - expect: Remove buttons are visible for all remaining items
  4. Navigate to inventory
    - expect: Bolt T-Shirt button shows 'Add to cart'
    - expect: Other 5 product buttons show 'Remove'

#### 3.5. Add item to cart from different product sort orders

**File:** `tests/cart-state.spec.ts`

**Steps:**
  1. Sort by 'Name (A to Z)'
    - expect: Products sorted alphabetically
  2. Add first 2 items (Backpack, Bike Light) to cart
    - expect: Cart badge shows '2'
  3. Sort by 'Name (Z to A)'
    - expect: Products reverse sorted
  4. Add first 2 items in new sort order (Test T-Shirt, Onesie) to cart
    - expect: Cart badge shows '4'
  5. View cart
    - expect: All 4 items present: Backpack, Bike Light, Test T-Shirt, Onesie

### 4. Cart UI and Visual Validation

**Seed:** `tests/auth.setup.js`

#### 4.1. Verify cart badge updates correctly

**File:** `tests/cart-ui.spec.ts`

**Steps:**
  1. Verify initial cart badge is not visible or shows '0'
    - expect: Empty cart has no visible badge or badge shows 0
  2. Add Backpack to cart
    - expect: Cart badge appears and shows '1'
  3. Add Bike Light to cart
    - expect: Cart badge updates to '2'
  4. Add Bolt T-Shirt to cart
    - expect: Cart badge updates to '3'
  5. Remove Bike Light from cart
    - expect: Cart badge updates to '2'

#### 4.2. Verify cart page displays items with correct layout

**File:** `tests/cart-ui.spec.ts`

**Steps:**
  1. Add Backpack ($29.99) and Bike Light ($9.99) to cart
    - expect: Both items added
  2. Navigate to cart page
    - expect: 'Your Cart' heading is present
    - expect: Column headers 'QTY' and 'Description' are visible
    - expect: Each item displays: quantity (1), product name, description, price
    - expect: Each item has a Remove button
  3. Verify item layout for each product
    - expect: Quantity '1' is displayed
    - expect: Product name is a clickable link
    - expect: Product description is shown
    - expect: Price is displayed correctly ($29.99 for Backpack, $9.99 for Bike Light)

#### 4.3. Verify Add/Remove button styling and state changes

**File:** `tests/cart-ui.spec.ts`

**Steps:**
  1. Observe buttons for items not in cart
    - expect: Buttons display 'Add to cart'
    - expect: Buttons have primary button styling (lighter color)
  2. Add an item to cart
    - expect: Button text changes to 'Remove'
    - expect: Button styling changes (secondary button style - darker color)
  3. Remove item from cart
    - expect: Button text changes back to 'Add to cart'
    - expect: Button styling changes back to primary

#### 4.4. Verify Continue Shopping and Checkout buttons are always visible

**File:** `tests/cart-ui.spec.ts`

**Steps:**
  1. Navigate to empty cart page
    - expect: Continue Shopping button is visible
    - expect: Checkout button is visible
  2. Add items to cart and navigate to cart page
    - expect: Both Continue Shopping and Checkout buttons remain visible below items
  3. Remove all items from cart
    - expect: Buttons remain visible in empty cart
