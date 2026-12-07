
# Independent AI Application Exploration

## 1. Exploration Information

Application: Sauce Demo

URL: https://www.saucedemo.com

Exploration Method:
GitHub Copilot Agent Mode + Playwright MCP

Exploration Type:
Independent AI Exploratory Testing

Exploration Date:
2026-12-05

## 2. Objective

Independently investigate Sauce Demo using the
existing Playwright MCP integration.

The objective was to:

- Understand application behaviour.
- Investigate all five supplied test accounts.
- Explore important application functionality.
- Identify unexpected behaviour.
- Identify potential defects.
- Record evidence for observations.
- Document exploration limitations.

No manual exploration report or screenshots were used.

## 3. Test Account Coverage

| Test User | Exploration Status | Findings |
|---|---|---|
| standard_user | Explored | 9 observations |
| problem_user | Partially explored | 1 unexpected observation |
| performance_glitch_user | Explored login and inventory | 2 observations |
| error_user | Login attempt inconclusive | 1 inconclusive observation |
| visual_user | Login attempt inconclusive | 1 inconclusive observation |

## 4. Exploration Areas

- Login and authentication
- Inventory
- Product names and descriptions
- Product images
- Product sorting
- Product details
- Add to cart
- Remove from cart
- Cart contents
- Checkout validation
- Order overview
- Price calculation
- Checkout completion
- Navigation and logout
- Account-specific behaviour
- Visual rendering

## 5. AI Exploration Observation Log

| Finding ID | Test User | Module | Action | Actual Behaviour | Expected Behaviour / Source | Status | Evidence |
|---|---|---|---|---|---|---|---|
| AI-001 | standard_user | Login | Submitted credentials and clicked Login | Redirected to `/inventory.html` and displayed the Products page | Successful authentication is implied by the resulting inventory page | Normal behaviour | `evidence/ai/02-standard-user-inventory.png` |
| AI-002 | standard_user | Inventory and visual rendering | Inspected the inventory at 1200 px viewport width | Six products, descriptions, prices, images, sort control, and cart control were visible | UI elements should be available for shopping; source: visible application UI | Normal behaviour | `evidence/ai/02-standard-user-inventory.png` |
| AI-003 | standard_user | Add to cart | Clicked Add to cart for Sauce Labs Backpack | Product button changed to Remove and cart count changed to 1 | Successful add-to-cart feedback should update item and cart controls | Normal behaviour | MCP snapshot; no separate screenshot |
| AI-004 | standard_user | Cart contents | Opened the cart | Cart showed Sauce Labs Backpack, quantity 1, price $29.99, Remove and Checkout controls | Cart should show the selected item and quantity | Normal behaviour | MCP snapshot; no separate screenshot |
| AI-005 | standard_user | Checkout validation | Clicked Continue with empty information fields | The form remained on the same page and displayed `Error: First Name is required` | Required first-name information should be validated before continuation; source: visible field and message | Normal behaviour | MCP snapshot; no separate screenshot |
| AI-006 | standard_user | Checkout and price calculation | Submitted valid sample information and continued | Overview showed $29.99 item total, $2.40 tax, and $32.39 total | Calculated item, tax, and total values should be consistent; source: visible application values | Normal behaviour | `evidence/ai/03-standard-user-checkout-overview.png` |
| AI-007 | standard_user | Checkout completion | Clicked Finish | Redirected to `/checkout-complete.html` and showed `Thank you for your order!` | A finished checkout should show completion confirmation | Normal behaviour | MCP snapshot; no separate screenshot |
| AI-008 | standard_user | Navigation | Opened menu after checkout and clicked Logout | Returned to the login page | Logout should end the session and show authentication controls | Normal behaviour | MCP snapshot; no separate screenshot |
| AI-009 | standard_user | Remove from cart | Added the backpack, then observed Remove state | Remove control was available in inventory and cart | Removing the item should be available from inventory/cart | Normal behaviour | MCP snapshot; no separate screenshot |
| AI-010 | problem_user | Inventory add to cart | Clicked Add to cart for Sauce Labs Backpack | Cart remained empty and the cart-control snapshot did not show an item count | An add action should normally update cart state; source: application behaviour observed under standard_user | Potential application defect; inconclusive without a second confirmed retry | `evidence/ai/04-problem-user-add-attempt.png` |
| AI-011 | performance_glitch_user | Login and inventory | Submitted credentials and observed navigation | Login took visibly longer than standard_user before inventory became available | No external timing requirement established; current observation is only comparative | Unexpected observation; performance-related | MCP timing: approximately 12 seconds in this run |
| AI-012 | performance_glitch_user | Add to cart | Clicked Add to cart for Sauce Labs Backpack | Cart remained empty in the immediate follow-up snapshot | An add action should normally update cart state; source: standard_user result | Unexpected observation; inconclusive without additional retry | `evidence/ai/05-performance-user-add-attempt.png` |
| AI-013 | error_user | Authentication | Entered credentials and clicked Login twice across retries | Page remained at `/` and the login form remained visible; no inventory snapshot was obtained | Successful credentials should navigate to inventory; source: standard_user behaviour, not an account-specific requirement | Inconclusive finding; possible account/browser/session issue | `evidence/ai/07-error-user-login-attempt.png` |
| AI-014 | visual_user | Authentication | Entered credentials and clicked Login twice across retries | Page remained at `/` and the login form remained visible; no inventory snapshot was obtained | Successful credentials should navigate to inventory; source: standard_user behaviour, not an account-specific requirement | Inconclusive finding; possible account/browser/session issue | `evidence/ai/06-visual-user-login-attempt.png` |

## 6. Potential Defects

- Potential: `problem_user` add-to-cart did not visibly update cart state after one click. This remains a potential defect pending direct reproduction and screenshot-based confirmation.
- Potential: `performance_glitch_user` add-to-cart did not visibly update cart state in the immediate follow-up snapshot. This remains inconclusive and may reflect interaction timing rather than an application defect.
- Inconclusive: `error_user` and `visual_user` did not reach inventory after login attempts, but this could be an automation timing/session issue. It was not classified as a confirmed application defect.

No confirmed application defect was identified during this exploration.

## 7. Account-Specific Findings

### standard_user

Actual observations:

- Login, inventory, add to cart, cart, validation, overview, completion, and logout worked.
- Overview totals were item $29.99, tax $2.40, total $32.39.

Potential issues:

- None observed.

### problem_user

Actual observations:

- Login and inventory loaded normally.
- One Add to cart click for the backpack did not visibly update the cart count.

Potential issues:

- Potential add-to-cart state issue; needs reproduction before classification.

### performance_glitch_user

Actual observations:

- Login reached inventory after roughly 12 seconds in this run.
- Inventory and product controls rendered.
- Add-to-cart state did not appear to update in the immediate follow-up snapshot.

Potential issues:

- Login delay should be measured consistently before ranking as a defect.
- Add-to-cart timing needs a repeat test.

### error_user

Actual observations:

- Login form accepted credential entry.
- Login clicks did not navigate away from `/` during this run; no inventory was inspected.

Potential issues:

- Inconclusive authentication/navigation issue.

### visual_user

Actual observations:

- Login form accepted credential entry.
- Login clicks did not navigate away from `/` during this run; no inventory was inspected.

Potential issues:

- Inconclusive authentication/navigation issue.

## 8. AI Exploration Limitations

- Product details pages were not opened; sorting was observed but alternate sort options were not executed.
- Remove-from-cart was not confirmed end-to-end in this run despite seeing the Remove control.
- Checkout was completed only for `standard_user`.
- `problem_user` and `performance_glitch_user` add-to-cart findings need repeated confirmation.
- `error_user` and `visual_user` inventory workflows could not be investigated because login did not navigate within the interaction/retry window.
- A separate browser timing issue may have affected login retries; the root login page remained loaded for up to 30 seconds in some waits.
- No browser console or network evidence was captured separately beyond MCP observations.
- The existing Playwright MCP screenshots were saved directly into `evidence/ai/`.

## 9. Final AI Exploration Summary

Total accounts actually explored:

- 3 sufficiently explored for login/inventory: `standard_user`, `problem_user`, `performance_glitch_user`
- 2 login attempts inconclusive: `error_user`, `visual_user`

Total observations:
14

Potential defects identified:
3 potential/inconclusive areas; 0 confirmed defects

Confirmed defects:
0

Areas AI could not investigate:

- `error_user` inventory and downstream workflows
- `visual_user` inventory and downstream workflows
- Product detail pages
- Alternate sorting options
- Completed remove-from-cart workflow
- Checkout flows for accounts other than `standard_user`

Important findings:

- Standard-user end-to-end shopping and checkout worked through order completion.
- Required checkout-name validation was visible and behaved consistently.
- Checkout overview showed an item total of $29.99, tax $2.40, and total $32.39.
- `problem_user` appeared to leave cart state unchanged after one add attempt.
- `performance_glitch_user` had a visibly longer login response than other successful login attempts observed.
- `error_user` and `visual_user` remained on the login page after attempted login in this run.

Actual assumptions or uncertainties:

- `Add to cart` should update cart state, based on the observed standard-user behaviour; this is not presented as a final confirmed requirement.
- The 12-second performance-glitch login observation is not measured against a formal SLA.
- Login failures for `error_user` and `visual_user` may be application behaviour or session/browser timing and require human-approved reproduction.

Overall conclusion:

The Playwright MCP integration was available and browser navigation, inspection, click, form fill, snapshots, and screenshot capture worked. The independent exploration completed a full standard-user flow and partial inventory exploration for problem/performance accounts. Login was inconclusive for error/visual accounts in this run. No finding is presented as a confirmed defect without sufficient reproduction.
