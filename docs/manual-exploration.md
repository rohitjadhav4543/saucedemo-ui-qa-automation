# Manual Application Exploration

## 1. Environment

| Field | Details |
|---|---|
| Application | Sauce Demo |
| URL | https://www.saucedemo.com |
| Browser | Google Chrome |
| Testing Type | Manual Exploratory Testing |
| Testing Approach | Independent Human QA |
| Automation | Not started during manual exploration |

## 2. Objective

Independently investigate the Sauce Demo application, understand its functionality, identify unexpected behaviour and collect evidence before performing AI-assisted exploration.

The objective is to:

- Understand the application's main functionality.
- Investigate the five supplied test accounts.
- Validate important user journeys.
- Identify potential application defects.
- Record actual application behaviour.
- Capture supporting evidence.
- Establish independent findings for comparison with AI exploration.

## 3. Test Accounts

All five accounts use the password `secret_sauce`.

| Test User | Exploration Status | Observations |
|---|---|---|
| standard_user | Partially explored | Login, checkout and input validation investigated |
| problem_user | Investigated | Incorrect product images observed |
| performance_glitch_user | Investigated | Slow inventory rendering observed |
| error_user | Investigated | Inventory product removal issue observed |
| visual_user | Exploration completed | Detailed findings to be documented |

Note: Exploration status indicates investigation progress, not successful completion of every application workflow.

## 4. Login Testing Results

The following login scenarios were manually tested using `standard_user`.

| Test ID | Scenario | Actual Result | Status |
|---|---|---|---|
| LOGIN-01 | Login page loading | Login form appeared correctly | Passed |
| LOGIN-02 | Valid login credentials | Successfully navigated to inventory | Passed |
| LOGIN-03 | Empty username | Validation displayed | Passed |
| LOGIN-04 | Empty password | Validation displayed | Passed |
| LOGIN-05 | Invalid credentials | Appropriate error displayed | Passed |
| LOGIN-06 | Password masking | Password characters were concealed | Passed |

### Login Testing Assessment

All six investigated login scenarios passed according to the manual observations.
These detailed manual login scenarios were performed with `standard_user`;
this section does not document manual login verification for the other four
accounts. The five-account login coverage is recorded separately in the
automated SD-SAN-01 Playwright results.

Additional documentation:

- Record the exact error messages displayed by the application.
- Capture screenshots of important validation responses where useful.
- Expand login coverage to other test accounts during subsequent testing.

## 5. Manual Exploration Findings

### 5.1 General Application Observation

#### OBS-001: Code-Like Text in Product Description

**Module:** Inventory

**Product:** Sauce Labs Backpack

**Observation:**

The product description contains the text:

`carry.allTheThings()`

It appears before the remaining product marketing description.

**Assessment:**

The text has been observed, but it has not been classified as a confirmed application defect.

Its intended content needs to be distinguished from accidental rendering.

**Status:** Observation only.

### 5.2 Potential Application Defects

#### M-BUG-001: Checkout Navigation with an Empty Cart

**Affected User:** standard_user

**Module:** Shopping Cart / Checkout

**Bug Category:** Functional / Business Logic Validation

**Preconditions:**

- User is logged into the application.
- Shopping cart contains no products.

**Steps to Reproduce:**

1. Log in using standard_user.
2. Ensure the shopping cart is empty.
3. Navigate to the shopping cart.
4. Attempt to proceed to checkout.
5. Observe the application behaviour.

**Actual Result:**

The application redirects the user while the shopping cart is empty.

**Expected Result:**

The application should prevent users from proceeding through checkout with an empty shopping cart.

**Severity:** High (Provisional)

**Priority:** High

**Status:** Partially investigated.

**Additional Investigation Required:**

- Record the exact destination page.
- Verify whether the order overview can be reached.
- Check whether final order confirmation is possible.
- Capture supporting screenshots.

**Evidence Location:** evidence/manual/

---

#### M-BUG-002 / SD-BUG-01: Inventory-Page Removal Does Not Update Cart State

**Affected Users:** `problem_user`, `error_user`

**Module:** Inventory / Shopping Cart

**Bug Category:** Functional / UI Behaviour

**Preconditions:**

- User is logged in using error_user.
- User is logged in using problem_user.
- Inventory page is accessible.
- At least one product has been added to the cart.

**Steps to Reproduce:**

1. Log in using either affected account.
2. Open the Inventory page.
3. Click Add to Cart for Sauce Labs Backpack.
4. Verify that the product is added to the cart.
5. Attempt to remove the Backpack directly from the Inventory page.
6. Observe the product button and cart badge.
7. Open the Cart page, inspect the product, and remove it there.

**Manually Reproduced Actual Result:**

For both `problem_user` and `error_user`, adding the Sauce Labs Backpack
works. Clicking Remove from the Inventory page does not correctly remove the
item: the Remove button remains visible and the cart badge does not update
appropriately.

The same removal flow works for `standard_user`: the Add to cart button
returns and the cart badge updates. Removing the item from the cart page also
works for both affected accounts.

**Expected Result:**

Using `standard_user` as the observed baseline, removing an added product
from Inventory should restore the Add to cart control and update the cart
badge. This is a comparison-based expected result for QA review, not a
separately approved product requirement.

**Baseline Comparison:**

`standard_user` inventory-page removal works. For the two affected accounts,
cart-page removal works as a workaround; this does not correct inventory-page
removal.

**Severity:** Medium (Proposed; subject to QA review)

**Evidence:**

- Manual reproduction screenshots: pending; no corresponding file is present
  under `evidence/manual/`.
- Playwright failure screenshots and traces are listed in
  `docs/bug-reports.md`. They support the automated observation, not the
  manual reproduction.

**Status:** Manually reproduced for both accounts; automation also failed the
same inventory-removal assertion for both. Final defect classification and
severity remain for QA review.

**Workaround:** Open the cart page and remove the item there.

---

#### M-BUG-003 / SD-BUG-02: Same Product Image Displayed Across Inventory Cards

**Affected User:** problem_user

**Module:** Inventory / Products

**Bug Category:** UI / Functional / Image Mapping

**Preconditions:**

- User is logged in using problem_user.
- Inventory page is accessible.

**Steps to Reproduce:**

1. Navigate to Sauce Demo.
2. Log in using problem_user.
3. Open the Inventory page.
4. Inspect product names and descriptions.
5. Compare each product image with its corresponding product information.

**Actual Result:**

The inventory product cards show the same dog image despite displaying
different product names.

**Expected Result:**

Each product card should show the image corresponding to its displayed
product. This is the expected product-identification behavior proposed for
QA review.

**Severity:** Medium (Proposed; subject to QA review)

**Priority:** High

**Impact:**

Incorrect product images can confuse users, reduce customer confidence and negatively affect the shopping experience.

**Status:** Manually reproduced for `problem_user`. The finding was missed
during AI exploration. The Playwright inventory check verifies that images
load, not that each image matches its product.

**Evidence:**

Manual screenshot: [evidence/manual/problem-user-product-images.png](../evidence/manual/problem-user-product-images.png).
The separate Playwright failure screenshot for `problem_user` is automation
evidence, not a substitute for this manual capture.

**Evidence Location:** evidence/manual/

---

#### M-BUG-004: Slow Inventory Page Rendering for performance_glitch_user

**Affected User:** performance_glitch_user

**Module:** Inventory / Performance

**Bug Category:** Performance / Page Rendering

**Preconditions:**

- User is logged in using performance_glitch_user.

**Steps to Reproduce:**

1. Navigate to Sauce Demo.
2. Log in using performance_glitch_user.
3. Observe the time taken to navigate to the Inventory page.
4. Monitor product names, descriptions, prices and images.
5. Observe the overall responsiveness of the Inventory page.

**Actual Result:**

The Inventory page takes noticeably longer to render product information and images.

**Expected Result:**

The Inventory page should render its product information and images within an acceptable response time.

**Baseline:**

standard_user should be used as the comparison account under comparable test conditions.

**Severity:** To Be Determined

**Priority:** High

**Status:** Performance anomaly observed.

**Additional Measurements Required:**

- Login-to-inventory usable time.
- DOM Content Loaded.
- Product rendering time.
- Largest Contentful Paint, where applicable.

**Evidence Location:** evidence/manual/

---

#### M-BUG-005: Checkout Form Accepts Whitespace-Only Mandatory Inputs

**Affected User:** standard_user

**Module:** Checkout Information

**Bug Category:** Functional / Input Validation

**Preconditions:**

- User is logged in.
- At least one product has been added to the shopping cart.
- User has navigated to the Checkout Information page.

**Steps to Reproduce:**

1. Log in using standard_user.
2. Add a product to the shopping cart.
3. Open the Cart page.
4. Click Checkout.
5. Enter whitespace-only characters in the First Name field.
6. Provide valid values in the remaining fields.
7. Click Continue.
8. Repeat separately for Last Name.
9. Repeat separately for Postal Code.
10. Observe whether the application allows progression.

**Actual Result:**

The application allows progression to the order overview when mandatory fields contain whitespace-only input.

**Expected Result:**

The application should reject mandatory fields containing only whitespace and display appropriate validation messages.

**Severity:** High (Provisional)

**Priority:** High

**Impact:**

Users can potentially submit invalid customer information, resulting in incomplete or incorrect order records.

**Status:** Observed during manual exploration.

**Additional Evidence Required:**

Capture the result for each individual field validation scenario.

**Evidence Location:** evidence/manual/

## 6. Visual User Exploration

**Test User:** visual_user

**Module Coverage:**

- Inventory
- Product images
- Product descriptions
- Product layout
- Product sorting
- Shopping cart
- Checkout navigation
- UI rendering

**Exploration Status:** Completed.

**Actual Observations:**

Detailed observations from the visual_user investigation must be added here.

**Potential Defects:**

To be updated based on the actual findings.

**Evidence Location:** evidence/manual/

Note: Completion of exploration does not automatically mean that all investigated features passed.

## 7. Potential Defect Summary

| Bug ID | Description | Affected User | Severity | Investigation Status |
|---|---|---|---|---|
| M-BUG-001 | Empty-cart checkout navigation | standard_user | High (Provisional) | Partial |
| M-BUG-002 / SD-BUG-01 | Inventory-page removal does not update cart state | problem_user, error_user | Medium (Proposed) | Manually reproduced; Playwright assertion also failed |
| M-BUG-003 / SD-BUG-02 | Same dog image across inventory product cards | problem_user | Medium (Proposed) | Manually reproduced; screenshot available at `evidence/manual/problem-user-product-images.png` |
| M-BUG-004 | Slow inventory rendering | performance_glitch_user | To Be Determined | Measurement pending |
| M-BUG-005 | Whitespace-only checkout inputs | standard_user | High (Provisional) | Observed |

### Defect Classification Rules

All findings must be investigated before being reported as confirmed defects.

Separate findings into:

1. Application defects.
2. Automation defects.
3. Environmental issues.
4. Inconclusive findings.

Do not classify every unusual behaviour as a confirmed application bug.

## 8. Evidence Management

Manual exploration evidence is maintained in:

`evidence/manual/`

Evidence should include:

- Screenshots of important application behaviours.
- Screenshots supporting suspected defects.
- Screenshots of incorrect product images.
- Checkout validation results.
- Relevant account-specific behaviour.

Use descriptive filenames containing the finding ID and affected test account.

Example:

- M-BUG-001-empty-cart.png
- M-BUG-002-error-user-removal.png
- M-BUG-003-problem-user-images.png
- M-BUG-005-whitespace-validation.png

Only use filenames after the corresponding evidence has actually been captured.

## 9. Final Manual Exploration Summary

**Login Testing**

Six login scenarios investigated and passed according to manual observations.

**General Observations**

One product-description observation recorded.

**Potential Application Defects**

Five potential findings remain listed in this exploration. SD-BUG-01 and
SD-BUG-02 have now been manually reproduced as described above; final
classification and proposed severities remain subject to QA review.

**Account Coverage**

All five supplied users have been explored to varying degrees.

**Outstanding Investigation**

1. Determine whether an empty-cart checkout can reach final order confirmation.
2. Capture quantitative performance measurements.
3. Complete detailed visual_user findings.
4. Capture/store a manual screenshot for SD-BUG-01; no manual removal
  screenshot is currently recorded. The SD-BUG-02 manual image screenshot
  is available at `evidence/manual/problem-user-product-images.png`.
5. Obtain QA review of the proposed severity and baseline-derived expected
   result for inventory-page removal.

**Current Conclusion**

Manual comparison reproduced the account-specific inventory removal behavior
for `problem_user` and `error_user`, using `standard_user` as the working
baseline. Manual testing also reproduced the repeated dog image across
`problem_user` product cards. Manual screenshots for these two findings are
not currently stored in `evidence/manual/`.

The findings and proposed severities require QA review. Other potential
functional, performance, and input-validation observations remain at their
previous investigation status.

The manual-versus-AI comparison is recorded in
`docs/manual-vs-ai-comparison.md`.