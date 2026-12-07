# Sauce Demo Morning Sanity Test Strategy

## Objective

Provide a focused, repeatable morning health check for the core Sauce Demo
shopping journey. The manual run is designed to fit within 30 minutes. The
proposed automated run covers all five supplied accounts and has a measured
runtime requirement of less than 180 seconds.

The suite prioritizes access to inventory, product selection, cart integrity,
checkout validation, and order completion. It is not a substitute for
exploratory testing or a complete regression suite.

## Scope

- Login success and rejection paths.
- Account-specific access to the inventory.
- Basic inventory content and image-load checks.
- Product-image association review for `problem_user`.
- Product sorting and product details.
- Add/remove/cart contents, including the `error_user` removal observation.
- Empty-cart checkout boundary.
- Required and whitespace-only checkout input validation.
- Checkout overview totals and order completion.
- Logout/session navigation.
- Comparative inventory-rendering observation for
  `performance_glitch_user`.

The suite contains 13 distinct logical scenarios. Running a shared scenario
with multiple account profiles is a data-driven repetition, not a new logical
scenario. Account repetitions do not expand the manual time budget beyond the
estimates listed in [test-cases.md](./test-cases.md).

## Out of Scope

- Full product catalogue/content audit.
- Payment-provider, shipping-provider, or backend integration testing.
- Load, stress, broader security, accessibility, and cross-browser testing.
  Basic functional login/logout and session navigation checks remain in scope.
- Full responsive-layout coverage.
- PDF order generation and external social-media links.
- Comprehensive visual regression baselines.
- Confirming or ranking defects solely from exploratory observations.
- Automating deferred scenarios before expected outcomes or thresholds are
  reviewed.

## Testing Approach

1. Use the actual application at `https://www.saucedemo.com` and the five
   supplied accounts from `docs/assignment-context.md`.
2. Keep manual and automated results separate from the exploratory notes.
   Record actual outcomes and supporting evidence; do not convert an
   unexplained difference directly into a defect.
3. Execute independent functional scenarios with clean account/cart state.
   Use one account per isolated run and reset state through the UI where
   needed.
4. Repeat the common authentication, inventory, and cart smoke path for all
   five accounts. Apply account-specific checks where an observation calls for
   them.
5. Use UI-visible outcomes and stable accessible locators for the eventual
   Playwright implementation. Avoid fixed sleeps. Capture screenshots and
   traces on failure.
6. Measure automated elapsed time from runner start to completion. The
   180-second limit is a requirement, not an already demonstrated runtime.
7. Keep human QA ownership of expected results and defect classifications.
   The initial implementation scope is explicitly requested; deferred
   scenarios, disputed rules, and release conclusions still require review.

## Risk Assessment

| Risk | Evidence / uncertainty | Proposed response |
|---|---|---|
| Empty cart may proceed toward checkout | Manual report calls out an empty-cart checkout redirect, but the destination and whether an order can complete are explicitly unverified. | Treat as a boundary investigation. Record the observed destination and stop before completion unless QA approves it. Do not assert a block or successful empty order until approved. |
| `error_user` removal may not work from inventory | Manual exploration reports that removal could not be completed; exact reproducibility and downstream cart state need confirmation. | Reproduce using `standard_user` as a comparison. Capture both inventory and cart states; classify only after confirmation. |
| `problem_user` images may be mismatched | Manual exploration reports incorrect images, but a canonical name-to-image mapping is not recorded here. | Inspect the displayed product cards and obtain an approved mapping/baseline before adding image-association assertions. |
| `performance_glitch_user` inventory may render slowly | Manual and AI reports note a delay; no agreed response-time threshold or controlled measurement exists. | Collect comparable timings against `standard_user`; leave pass/fail threshold unassigned pending QA approval. |
| Whitespace-only checkout values may pass validation | Manual report says whitespace-only mandatory values advanced to overview. This is an observed behaviour and the rejection expectation is a QA assumption pending approval. | Exercise each field independently with whitespace-only input; preserve the observed result and require QA to approve validation rules before asserting failure. |
| Broad account matrix can exceed runtime | Performance-glitch account had a roughly 12-second login observation in the AI run; this was not a controlled benchmark. | Keep repetitions focused, run Chromium only for the sanity job, avoid unnecessary retries in timing measurement, and record an actual baseline before declaring the 180-second target met. |

## Account Coverage

| Account | Shared automated coverage | Focused account-specific coverage |
|---|---|---|
| `standard_user` | Login, inventory, cart, checkout validation, order overview/completion, logout | Baseline for cart-removal and rendering comparisons |
| `problem_user` | Login, inventory, cart operations | Manual product-name/image association review; mapping requires an approved reference |
| `performance_glitch_user` | Login, inventory, cart operations | Manual comparative inventory-render timing; no pass/fail threshold until approved |
| `error_user` | Login, inventory, cart operations | Reproduce removal-from-inventory observation and verify resulting cart state |
| `visual_user` | Login, inventory, cart operations | Account-specific layout/image review if a discrepancy is observed; no known confirmed defect in the supplied findings |

Common automated checks are executed against all five account profiles where
the case table indicates a matrix. The checkout happy path is proposed for
`standard_user`; all five accounts still receive core authenticated inventory
and cart coverage. QA may require a full checkout matrix before implementation.

## Manual Versus Automation Coverage

### Initial automation scope

- SD-SAN-01 login success for all five accounts.
- SD-SAN-02 empty username, empty password, and invalid credentials, asserting
  only that the login page remains and an error is visible.
- SD-SAN-03 visible product cards and image loading for all five accounts;
  assert a nonzero card count, not a fixed catalogue count.
- SD-SAN-07 add/remove and cart state for all five accounts. An
  `error_user` inventory-removal failure must fail the test and retain
  evidence; it must not be treated as a successful alternate outcome.
- SD-SAN-09 the observed empty-form checkout validation for `standard_user`,
  including the recorded First Name error and staying on checkout step one.
- SD-SAN-11 standard-user purchase with the observed overview totals and
  completion confirmation.
- SD-SAN-13 standard-user logout returning to the login page.

### Deferred from automation

- SD-SAN-04 image association until a canonical reference is approved.
- SD-SAN-05 sorting until manually verified.
- SD-SAN-06 product details until manually inspected.
- SD-SAN-08 empty-cart checkout until expected behavior is approved.
- SD-SAN-10 whitespace-only validation until expected behavior is approved.
- SD-SAN-12 performance pass/fail until a threshold is approved.
- Visual comparison across accounts/viewports without an approved baseline.

These are deferrals, not claims that the functionality is correct or
incorrect. They may become automation candidates after human review.

## Test Prioritization

- **P0:** SD-SAN-01 valid login, SD-SAN-03 inventory visibility, SD-SAN-07
  cart add/remove integrity, and SD-SAN-11 standard-user purchase and order
  completion.
- **P1:** SD-SAN-02 invalid login outcomes, SD-SAN-09 observed empty
  checkout-form validation, and SD-SAN-13 logout/session navigation.
- **P2:** SD-SAN-04 image association, SD-SAN-05 sorting, SD-SAN-06 product
  details, SD-SAN-08 empty-cart checkout, SD-SAN-10 whitespace-only values,
  and SD-SAN-12 comparative performance measurement.

Priority indicates morning-suite value, not confirmed defect severity.

## Execution Approach

### Manual

- Execute the 13 logical scenarios in the order and estimated durations in
  [test-cases.md](./test-cases.md).
- Total planned execution time is **28 minutes**, including account
  repetitions noted in each case. This leaves 2 minutes of the 30-minute
  allowance for brief recording and navigation overhead.
- Use a controlled single browser session at a time; do not load-test.
- Capture evidence for each anomalous observation and document exact account,
  state, action, result, and uncertainty.
- If an unexpected checkout path appears, do not place a potentially
  unintended order without human direction.

### Automation

- Keep the requested initial scenarios on the existing TypeScript/Playwright
  stack, with independent tests, reusable fixtures, and data-driven profiles.
  Do not implement the deferred scenarios until their listed criteria are
  reviewed.
- Run the focused sanity suite in Chromium. The current Playwright
  configuration also declares Firefox and WebKit projects; those projects
  should not be included in this sub-180-second sanity run unless separately
  approved and measured.
- Keep a **150-second or less** target to leave margin against the strict
  **under 180 seconds** requirement. The initial local run measured
  15.94 seconds, though two application-behavior assertions failed; CI timing
  has not been measured. Record actual elapsed time and environment for each
  complete run.
- Keep account repetitions focused and avoid redundant setup or duplicate
  scenarios. Do not use hard-coded sleeps.
- Capture screenshots on failure and Playwright traces on failure/retry as
  configured by the approved runner setup. Review failure evidence to
  distinguish application defects from automation or environment failures.
- A run at or above 180 seconds does not meet the requirement, even if all
  assertions pass.

## Entry Criteria

- Application is reachable and the test environment/browser is available.
- The five test accounts and shared password are available as documented in
  `docs/assignment-context.md`.
- Test data and application state can be reset between independent checks.
- The explicitly requested initial automation scope is approved for
  implementation; any additional scenarios and disputed expected outcomes
  require separate QA approval.
- Any assertion involving empty-cart checkout, image mapping, whitespace
  validation, or performance has an explicit approved rule or is kept
  observational/manual.

## Exit Criteria

- All approved in-scope checks have an outcome for the applicable account(s).
- All five accounts have completed the common authenticated inventory and
  cart coverage, or the account-specific blocker is documented.
- The automated run completes in less than 180 seconds, with its elapsed
  time and environment recorded.
- Failures have evidence and have been classified as application,
  automation, environment, or inconclusive only after review.
- Potential defects are reported with reproducible steps and evidence; no
  unverified observation is represented as a confirmed defect.
- Human QA reviews results and retains ownership of final severity and
  release decisions.

## Initial Automation Validation

Measured on 2026-12-07 by `/usr/bin/time -p npm run test:morning`:

- 21 Playwright test executions completed in **15.94 seconds wall-clock**
  (15.5 seconds reported by the Playwright runner), below the strict
  180-second runtime limit for this run.
- Result: **19 passed, 2 failed**.
- Both failures were SD-SAN-07 inventory-removal assertions for
  `problem_user` and `error_user`. After Remove was clicked, the Add to cart
  control did not return and the cart badge remained at 1. This is a
  reproduced application observation, not a final defect classification.
- Playwright failure screenshots and traces were captured under
  `test-results/` for both failures.

The runtime measurement does not imply that the suite passed or that the
removal behavior is an approved product requirement. Human QA should review
the evidence and decide the finding classification.