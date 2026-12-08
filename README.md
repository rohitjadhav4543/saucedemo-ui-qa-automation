# Sauce Demo UI Testing & QA Automation

**Playwright | TypeScript | GitHub Actions | GitHub Copilot | Playwright MCP**

[![Playwright Tests](https://github.com/rohitjadhav4543/saucedemo-ui-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/rohitjadhav4543/saucedemo-ui-qa-automation/actions/workflows/playwright.yml)

## 1. Project Overview

This project evaluates the UI functionality and quality of the Sauce Demo application through manual testing, exploratory testing, and Playwright automation.

The objective is to design a focused 30-minute morning sanity suite, identify important UI defects, automate approved scenarios across five supplied test accounts, and execute the automated suite through GitHub Actions.

**Application:** https://www.saucedemo.com/

**Repository:** https://github.com/rohitjadhav4543/saucedemo-ui-qa-automation

## 2. Project Objectives

- Design a morning sanity suite containing no more than 15 logical scenarios.
- Complete the planned manual sanity execution within 30 minutes.
- Automate approved scenarios using Playwright and TypeScript.
- Cover all five supplied Sauce Demo test accounts.
- Keep the complete automated run below 180 seconds.
- Capture screenshots and Playwright traces on failures.
- Document reproducible defects with expected and actual results.
- Integrate automated execution with GitHub Actions.
- Use AI-assisted exploration while retaining human QA review.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Automation programming language |
| Playwright Test | UI automation framework |
| Playwright MCP | Browser interaction and AI-assisted exploration |
| GitHub Copilot Agent Mode | AI-assisted development and exploration |
| Page Object Model | Maintainable automation architecture |
| Node.js / npm | Runtime and dependency management |
| Git / GitHub | Version control and repository hosting |
| GitHub Actions | Continuous Integration |
| HTML Reporter | Test execution reporting |

## 4. Test Accounts

The project covers five publicly supplied Sauce Demo accounts.

| Test User | Purpose |
|---|---|
| `standard_user` | Baseline functional testing |
| `problem_user` | Account-specific UI and image behaviour |
| `performance_glitch_user` | Slower application rendering |
| `error_user` | Account-specific functional behaviour |
| `visual_user` | Visual behaviour testing |

The shared demo password is maintained in the centralized test data file.

## 5. Test Strategy

The morning sanity suite contains **13 logical scenarios**, within the assignment limit of 15.

The planned manual execution time is 28 minutes, within the 30-minute allowance.

### Automated scenarios

| Test ID | Scenario | Coverage |
|---|---|---|
| SD-SAN-01 | Valid login | All five accounts |
| SD-SAN-02 | Negative login validation | Standard user |
| SD-SAN-03 | Inventory visibility and image loading | All five accounts |
| SD-SAN-07 | Add/remove product and cart verification | All five accounts |
| SD-SAN-09 | Required checkout field validation | Standard user |
| SD-SAN-11 | Successful checkout and order completion | Standard user |
| SD-SAN-13 | Logout and session navigation | Standard user |

Seven logical scenarios have been automated, producing 21 independent Playwright test executions.

### Deferred scenarios

The following cases remain documented for further manual investigation or QA approval:

- SD-SAN-04: Product-image association verification.
- SD-SAN-05: Product sorting.
- SD-SAN-06: Product detail navigation.
- SD-SAN-08: Empty-cart checkout behaviour.
- SD-SAN-10: Whitespace-only checkout validation.
- SD-SAN-12: Comparative performance measurement.

## 6. Automation Architecture

The project uses the Page Object Model (POM), reusable fixtures, centralized test data, and independent test specifications.

```text
saucedemo-ui-qa-automation/
│
├── .github/
│   ├── copilot-instructions.md
│   └── workflows/
│       └── playwright.yml
│
├── docs/
│   ├── assignment-context.md
│   ├── test-strategy.md
│   ├── test-cases.md
│   ├── manual-exploration.md
│   ├── ai-exploration.md
│   ├── ai-review-log.md
│   ├── bug-reports.md
│   ├── manual-vs-ai-comparison.md
│   └── prompts/
│
├── evidence/
│   ├── ai/
│   └── manual/
│
├── fixtures/
│   └── test-fixtures.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── test-data/
│   └── users.ts
│
├── tests/
│   ├── authentication.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── navigation.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## 7. Installation and Execution

### Prerequisites

- Node.js LTS
- npm
- Git
- VS Code (recommended)

### Clone the repository

```bash
git clone https://github.com/rohitjadhav4543/saucedemo-ui-qa-automation.git

cd saucedemo-ui-qa-automation
```

### Install dependencies

```bash
npm ci
```

### Install Playwright Chromium

```bash
npx playwright install chromium
```

### Run TypeScript validation

```bash
npm run typecheck
```

### Execute the morning sanity suite

```bash
npm run test:morning
```

### Execute all configured Playwright tests

```bash
npm test
```

### Open the HTML report

```bash
npx playwright show-report
```

## 8. GitHub Actions CI

The project uses GitHub Actions to execute the morning sanity suite automatically.

### Workflow triggers

- Push to the `main` branch.
- Pull requests targeting `main`.
- Manual workflow execution through `workflow_dispatch`.

### CI execution

1. Checkout repository.
2. Set up Node.js.
3. Install dependencies using `npm ci`.
4. Validate TypeScript.
5. Install Chromium.
6. Execute the morning sanity suite.
7. Upload Playwright reports and failure evidence as workflow artifacts.

### Runtime requirement

The complete automated execution must finish in less than 180 seconds.

The latest observed GitHub Actions run completed the test execution in **49 seconds**, meeting the runtime requirement.

### Latest observed execution results

| Result | Count |
|---|---:|
| Total executions | 21 |
| Passed | 19 |
| Failed | 2 |
| Test execution time | 49 seconds |

The two failures concern the manually reproduced inventory-page removal behaviour for `problem_user` and `error_user`.

The test failures have been retained rather than weakening the assertions to force a green result.

## 9. Documented Bug Reports

Two manually reproduced findings have been documented.

### SD-BUG-01: Inventory-page product removal does not update cart state

**Affected accounts:** `problem_user`, `error_user`

**Observed behaviour:**

After adding a product, clicking Remove on the inventory page does not correctly update the button state or cart badge.

Removing the product from the cart page works.

The same inventory-page workflow works for `standard_user`.

**Proposed severity:** Medium, subject to QA review.

### SD-BUG-02: Repeated product images on inventory cards

**Affected account:** `problem_user`

**Observed behaviour:**

Different product cards display the same dog image despite having different product names.

**Proposed severity:** Medium, subject to QA review.

Detailed reproduction steps and supporting evidence are maintained in `docs/bug-reports.md`.

## 10. Evidence and Reporting

The project preserves:

- Manual exploration screenshots.
- AI exploration screenshots.
- Playwright failure screenshots.
- Playwright execution traces.
- HTML test reports.
- GitHub Actions execution results.

Failure screenshots, traces, and HTML reports are available through the GitHub Actions workflow artifacts.

Raw trace files are not committed to the public repository because they may contain browser session information.

## 11. AI-Assisted Testing

GitHub Copilot Agent Mode and Playwright MCP were used for AI-assisted browser exploration and automation development.

AI observations were compared against manual testing results.

Human QA review was retained for:

- Expected behaviour.
- Test scenario approval.
- Generated automation code.
- Assertion validation.
- Failure classification.
- Bug severity.
- Final conclusions.

The AI exploration report, prompt history, review log, and manual-versus-AI comparison are maintained in the `docs/` directory.

**Tooling disclosure:** This submission used GitHub Copilot Agent Mode and Playwright MCP rather than Claude Code.

## 12. Current Limitations

- Two account-specific inventory removal failures remain reproducible.
- Product-image association checks require an approved reference mapping for automation.
- Performance testing remains observational until an acceptable threshold is approved.
- Additional deferred scenarios require further manual verification.
- The latest CI run is not fully green because the two known cart-removal assertions fail.

These limitations are documented rather than hidden or represented as successful results.

## 13. Future Improvements

- Establish approved product-image reference mappings and add visual association checks.
- Expand automated coverage for sorting and product detail navigation.
- Establish a controlled performance benchmark.
- Improve test reporting with clearer account-specific failure summaries.
- Add further approved checkout and boundary scenarios.

## 14. Project Objective

The goal of this assignment is to demonstrate practical QA engineering skills through structured test design, manual investigation, maintainable Playwright automation, AI-assisted exploration, evidence-based defect reporting, and CI integration.

**Test quality and accurate reporting are prioritized over obtaining a green test result by hiding application failures.**