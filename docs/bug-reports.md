# Sauce Demo Bug Reports

These reports distinguish manually reproduced behavior from automation
evidence. The proposed severity levels and expected behavior are for QA
review; they are not final classifications or product requirements.

## SD-BUG-01: Inventory-page product removal does not update cart state for `problem_user` and `error_user`

- **Module:** Inventory / Cart
- **Affected accounts:** `problem_user`, `error_user`
- **Status:** Manually reproduced; Playwright SD-SAN-07 removal assertion also
  failed for both accounts. Final defect classification is pending QA review.
- **Proposed severity:** Medium — subject to QA review.

### Preconditions

- The user is logged in as `problem_user` or `error_user`.
- Inventory is available and the cart is initially empty.

### Reproduction steps

1. Log in using one affected account.
2. On Inventory, click Add to cart for Sauce Labs Backpack.
3. Confirm the product is added and the cart badge reflects the item.
4. Click Remove for Sauce Labs Backpack on Inventory.
5. Observe the product button and cart badge.
6. Open the cart page and verify whether the backpack remains in the cart.
7. If it remains, remove it from the cart page as a workaround.
8. Compare with the same inventory-page add/remove flow using
   `standard_user`.

### Expected result

Using `standard_user` as the observed baseline, removing the product from
Inventory should restore the Add to cart control and update the cart badge.
This comparison-based expected result is proposed for QA review.

### Actual result

- `problem_user`: adding the backpack works. Inventory-page removal does not
  correctly remove it; the Remove button remains visible and the badge does
  not update appropriately.
- `error_user`: adding the backpack works. Inventory-page removal does not
  correctly remove it; the Remove button remains visible and the badge does
  not update appropriately.
- Baseline: inventory-page removal works for `standard_user`; the Add to cart
  control returns and the badge updates.
- For both affected accounts, removing the item from the cart page works.

### Workaround

Open the cart page and remove the item there. This is a workaround, not a fix
for inventory-page removal.

### Impact

Affected users cannot reliably remove an item from the inventory card after
adding it. The stale Remove state and cart badge can mislead users about
whether their cart has changed. Cart-page removal remains available according
to the manual reproduction.

### Proposed severity rationale

**Medium (proposed):** a shopping-cart control is inconsistent for two
accounts and may leave users with an item they intended to remove. A cart-page
workaround exists, so High severity is not proposed from the evidence
currently recorded. QA must review severity and intended behavior.

### Evidence

No manual inventory-removal screenshot is present in
`evidence/manual/`; the manual removal result is documented above.

Playwright evidence from the latest Chromium run:

- `problem_user` screenshot:
  `test-results/cart-Cart-sanity-SD-SAN-07-dc13c-ve-product-for-problem-user-chromium/test-failed-1.png`
- `problem_user` trace:
  `test-results/cart-Cart-sanity-SD-SAN-07-dc13c-ve-product-for-problem-user-chromium/trace.zip`
- `error_user` screenshot:
  `test-results/cart-Cart-sanity-SD-SAN-07-1b766-move-product-for-error-user-chromium/test-failed-1.png`
- `error_user` trace:
  `test-results/cart-Cart-sanity-SD-SAN-07-1b766-move-product-for-error-user-chromium/trace.zip`

These Playwright artifacts show that the add/cart flow progressed to the
inventory removal assertion; they are automation evidence and do not replace
the manual screenshots.

## SD-BUG-02: Same product image displayed across inventory cards for `problem_user`

- **Module:** Inventory / Product identification
- **Affected account:** `problem_user`
- **Status:** Manually reproduced; final defect classification is pending QA
  review.
- **Proposed severity:** Medium — subject to QA review.

### Preconditions

- The user is logged in as `problem_user`.
- Inventory is available.

### Reproduction steps

1. Log in using `problem_user`.
2. Open Inventory.
3. Compare the images displayed on product cards with their different
   product names.

### Expected result

Each product card should display the image corresponding to its displayed
product name. This is the expected product-identification behavior proposed
for QA review.

### Actual result

The product cards show the same dog image despite having different product
names.

### Impact on product identification

When product imagery is identical across cards with different names, users
cannot use the image to distinguish the products. This can cause confusion
during product selection and reduce confidence in the catalogue. The finding
is specific to `problem_user` based on the manual result provided; no claim is
made about other accounts.

### Proposed severity rationale

**Medium (proposed):** the product images are misleading for one account and
impair visual product identification, while the product names remain visible.
QA should review the impact and severity.

### Evidence

Manual screenshot (verified present):
`evidence/manual/problem-user-product-images.png`

The Playwright failure screenshot for `problem_user` also visibly shows the
dog image on the inventory cards:

- `test-results/cart-Cart-sanity-SD-SAN-07-dc13c-ve-product-for-problem-user-chromium/test-failed-1.png`

That image was captured by Playwright during SD-SAN-07, not during the manual
reproduction. The SD-SAN-03 automated check only verifies image loading and
does not validate the product-to-image association.
