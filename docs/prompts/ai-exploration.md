
ROLE:
You are acting as a Senior QA Engineer performing
independent exploratory testing of an e-commerce
application.

PROJECT:
Sauce Demo

APPLICATION:
https://www.saucedemo.com

TECHNOLOGY:
- GitHub Copilot Agent Mode
- Existing Playwright MCP integration
- Chrome browser

## 1. READ PROJECT CONTEXT

First read:

1. .github/copilot-instructions.md
2. docs/assignment-context.md

Do not read:

- docs/manual-exploration.md
- Manual bug reports
- Manual QA observations
- Manual screenshots

This is an independent AI exploration exercise.

## 2. OBJECTIVE

Explore Sauce Demo independently and identify:

- Application functionality.
- Unexpected behaviour.
- Account-specific differences.
- Potential application defects.
- UI inconsistencies.
- Performance anomalies.
- Validation problems.

## 3. TEST ACCOUNTS

Investigate all five supplied accounts:

1. standard_user
2. problem_user
3. performance_glitch_user
4. error_user
5. visual_user

Use the password documented in assignment-context.md.

Do not assume all users behave identically.

## 4. EXPLORATION SCOPE

Investigate these application modules:

A. Login and authentication
B. Inventory
C. Product names and descriptions
D. Product images
E. Product sorting
F. Product details
G. Add-to-cart behaviour
H. Remove-from-cart behaviour
I. Shopping cart contents
J. Checkout validation
K. Order overview
L. Price calculation
M. Checkout completion
N. Navigation and logout
O. Visual rendering
P. Account-specific behaviour

## 5. AUTONOMOUS EXPLORATION

Use the existing Playwright MCP integration
to interact with the actual application.

You are allowed to:

- Navigate between pages.
- Enter test credentials.
- Click application controls.
- Inspect visible elements.
- Add and remove products.
- Investigate form validation.
- Compare behaviour across accounts.
- Explore additional relevant functionality.

Do not merely execute a predefined test script.

Use QA reasoning to identify unusual behaviour
and investigate it further.

Do not perform load testing or excessive requests.

Use one controlled exploration session at a time.

## 6. OBSERVATION REQUIREMENTS

For every finding, record:

- Finding ID
- Test account
- Module
- Action performed
- Actual observed behaviour
- Expected behaviour, if established
- Source of expected behaviour
- Potential impact
- Reproducibility
- Supporting evidence

Classify observations as:

1. Normal behaviour.
2. Unexpected observation.
3. Potential application defect.
4. Automation or browser issue.
5. Inconclusive finding.

Do not invent expected results or defects.

## 7. SCREENSHOT EVIDENCE

Capture screenshots for important observations
using the available Playwright MCP capability.

Save screenshots in:

evidence/ai/

Only reference files that were actually captured.

If MCP cannot save screenshots directly
into the project folder, report this limitation.

## 8. RESTRICTIONS

- Do not access manual exploration findings.
- Do not modify manual-exploration.md.
- Do not modify Playwright automation files.
- Do not create deterministic test suites.
- Do not invent bugs or expected behaviour.
- Do not perform load testing.
- Do not use excessive requests.
- Do not claim that incomplete exploration
  was completed.

## 9. REPORTING

Update:

docs/ai-exploration.md

Document:

- Application exploration summary.
- All five account-wise findings.
- Modules investigated.
- Potential defects.
- Screenshots and evidence paths.
- Incomplete investigations.
- Exploration limitations.

## 10. FINAL SUMMARY

At the end, provide:

1. Number of accounts actually explored.
2. Number of modules investigated.
3. Total observations.
4. Potential defects identified.
5. Evidence successfully captured.
6. Important account-specific differences.
7. Areas that could not be investigated.
8. Actual assumptions or uncertainties.

Do not compare the findings with manual QA yet.

Do not start test design or automation.

Wait for human QA review before proceeding.
