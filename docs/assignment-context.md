
# UI Testing Assignment — Sauce Demo

## 1. Assignment Overview

Selected Assignment: B — Morning Sanity & Bug Hunt (UI)

Application Name: Sauce Demo

Application URL:
https://www.saucedemo.com

Testing Objective:

Treat Sauce Demo as an inherited product.
Evaluate its UI functionality, identify important
defects, design a morning sanity suite and automate
the approved scenarios using Playwright.

## 2. Test User Credentials

All users share the password:

secret_sauce

Test accounts:

1. standard_user
2. problem_user
3. performance_glitch_user
4. error_user
5. visual_user

Each account may behave differently.

Do not assume identical behaviour.
Explore and record actual observations for each user.

## 3. Assignment Requirements

### A. Morning Sanity Suite

- Design a 30-minute morning sanity suite.
- Maximum 15 checks.
- Select checks that establish whether the
  application is safe to use today.
- Explain why each check is included.
- Prioritize important business functionality.

### B. UI Automation

- Use Playwright for UI automation.
- Execute the suite across all five test users.
- Complete the entire automated run in under
  180 seconds.
- Capture screenshots on failure.
- Capture a Playwright trace on failure.
- Do not use hard-coded sleeps.

### C. Bug Hunting

- Identify the 10 most important application bugs.
- Rank them by severity.
- Document reproduction steps.
- Include expected and actual results.
- Attach a screenshot or recording for each bug.

### D. AI Exploration — Bonus

- Explore Sauce Demo independently using
  Playwright MCP.
- Compare AI discoveries with manual QA findings.
- Identify what AI missed.
- Identify what AI incorrectly reported.
- Document the comparison and conclusions.

## 4. Technology Stack

- TypeScript
- Playwright Test
- Playwright MCP
- GitHub Copilot Agent Mode
- GitHub Actions
- Markdown documentation
- HTML and JSON test reports

## 5. Project Architecture

Use a simple, maintainable structure.

- Page Object Model
- Reusable test fixtures
- Centralized test data
- Independent test cases
- Reusable assertions
- Evidence collection
- Automated reporting

Do not introduce unnecessary framework complexity.

## 6. Testing Approach

The testing process must follow this sequence:

1. Manual application exploration.
2. Manual test observations and evidence.
3. Independent AI exploration.
4. Manual versus AI findings comparison.
5. Test scenario design.
6. Human approval of test scenarios.
7. Playwright automation.
8. Automated execution.
9. Failure investigation.
10. Manual bug reproduction.
11. Bug reporting and severity assignment.
12. Final QA assessment.

## 7. Human QA Responsibilities

Human QA must approve:

- Expected application behaviour.
- Test scenarios.
- Test assertions.
- AI-generated code.
- Failure classification.
- Bug severity.
- Final defect reports.
- Final QA conclusions.

Never treat an AI-generated assumption as
a confirmed application requirement.

## 8. Automation Quality Requirements

- Meaningful assertions.
- Reliable locators.
- Independent test cases.
- No unnecessary fixed waits.
- Appropriate test isolation.
- Screenshots on failure.
- Traces on failure.
- Measured execution time.
- Clear failure messages.

## 9. Bug Reporting Requirements

Every confirmed bug should include:

- Bug ID
- Title
- Module
- Affected test user
- Severity
- Preconditions
- Reproduction steps
- Expected result
- Actual result
- Screenshot or recording
- Reproducibility

Separate application defects from automation
defects and environmental issues.

Do not fabricate defects.

If fewer than 10 defects can be confirmed,
document the actual number honestly.

## 10. AI Tooling and Review

The planned implementation uses:

- GitHub Copilot Agent Mode.
- Playwright MCP.
- Playwright Test.

The original assignment specifies Claude Code
and requests a CLAUDE.md or prompt log.

This project uses Copilot instead, which is a
tooling deviation that must be disclosed.

Maintain an honest AI prompt and review log.

Record at least three genuine instances of
incorrect AI suggestions or generated behaviour,
and explain how each was identified and corrected.

Do not claim Claude was used if it was not.

## 11. Final Submission Requirements

Prepare:

1. Public GitHub repository or ZIP.
2. README with one-command execution.
3. Test cases in Markdown or a spreadsheet.
4. Bug reports in Markdown or a spreadsheet.
5. GitHub Actions CI execution.
6. Screenshots and Playwright traces.
7. CLAUDE.md or an appropriate prompt log,
   accurately reflecting the actual tool used.

A red CI result is acceptable if the failure
and its reason are properly explained.

## 12. Safety and Execution Constraints

- Use only the applications specified in the assignment.
- Do not load-test or hammer shared services.
- Scheduled runs must be limited to once daily.
- Never commit API keys or secrets.
- Use environment variables or GitHub Secrets.
- Document reasonable assumptions when blocked.

## 13. Evaluation Criteria

Test Design: 25%

Automation Quality: 25%

Use of  AI Assistant: 20%

Original evaluation criterion: Use of Claude.

Implementation tool:
GitHub Copilot Agent Mode with Playwright MCP.

- Maintain an honest prompt history.
- Review AI-generated code.
- Record at least three genuine AI mistakes.
- Explain how each mistake was identified.
- Document corrections and supporting evidence.

The use of Copilot instead of Claude is a
tooling deviation and must be disclosed.

Bug Reporting: 15%

Communication: 15%

## 14. Core Quality Principle

A small, reliable test suite that catches
real application defects is more valuable
than a large framework containing weak tests.

AI-generated tests and findings must be
critically reviewed before submission.
# UI Testing Assignment — Sauce Demo

## 1. Assignment Overview

**Selected Assignment:** B — Morning Sanity & Bug Hunt (UI)

**Application:** Sauce Demo

**Application URL:** https://www.saucedemo.com

**Testing Objective:**

Treat Sauce Demo as an inherited product.

Evaluate its UI functionality, identify important defects, design a morning sanity suite and automate the approved scenarios using Playwright.

The objective is to demonstrate QA engineering skills, test design, automation quality, AI-assisted testing, defect reporting and technical communication.

## 2. Test User Credentials

All five supplied accounts use the password:

`secret_sauce`

### Test Accounts

1. standard_user
2. problem_user
3. performance_glitch_user
4. error_user
5. visual_user

Each account may exhibit different behaviour.

Do not assume identical behaviour across accounts.

Explore and document actual account-specific behaviour.

## 3. Assignment Requirements

### A. Morning Sanity Suite

- Design a 30-minute morning sanity suite.
- Maximum 15 distinct logical checks.
- Select checks that establish whether the application is safe to use today.
- Explain why each check is included.
- Prioritize important business functionality.
- Include positive, negative and boundary scenarios where appropriate.
- Identify scenarios that should remain manual or exploratory.

The manual suite should be designed to fit within the 30-minute testing window.

### B. UI Automation

- Use Playwright for UI automation.
- Use TypeScript.
- Execute the approved sanity suite across all five test users.
- Complete the entire automated run in under 180 seconds.
- Capture screenshots on failure.
- Capture Playwright traces on failure.
- Do not use hard-coded sleeps.
- Use reliable locators and meaningful assertions.
- Maintain independent test execution.
- Measure the actual automated execution time.

### C. Bug Hunting

- Identify the 10 most important application bugs.
- Rank them by severity.
- Document reproduction steps.
- Include expected and actual results.
- Attach a screenshot or recording for each bug.
- Identify affected test users.
- Include preconditions and reproducibility information.

Do not fabricate defects.

If fewer than 10 defects can be confirmed, report the actual number honestly and document the remaining investigation gaps.

### D. AI Exploration — Bonus

Use the existing GitHub Copilot Agent and Playwright MCP integration to explore Sauce Demo independently.

Requirements:

- Investigate the supplied test accounts.
- Record actual AI browser observations.
- Identify unexpected application behaviour.
- Compare AI discoveries with manual QA findings.
- Identify what AI missed.
- Identify incorrect AI conclusions.
- Record exploration limitations.
- Preserve screenshots where available.

The initial AI exploration was completed with limitations:

- standard_user: End-to-end exploration completed.
- problem_user: Partially explored.
- performance_glitch_user: Partially explored.
- error_user: AI login attempts were inconclusive.
- visual_user: AI login attempts were inconclusive.

Manual QA independently confirmed that error_user and visual_user can log in successfully.

The AI exploration report must preserve these failed attempts as inconclusive AI exploration findings.

Do not classify them as confirmed application authentication defects.

The root cause of the AI exploration failure has not been established.

Further AI login retries are not part of the immediate implementation priority.

## 4. Technology Stack

- TypeScript
- Playwright Test
- Playwright MCP
- GitHub Copilot Agent Mode
- GitHub Actions
- Markdown documentation
- HTML test reports
- JSON test results

## 5. Existing Agentic AI Framework

The Agentic AI framework is already configured using:

- GitHub Copilot Agent Mode.
- Playwright MCP server.
- Browser interaction tools.

Reuse the existing framework throughout this assignment.

Do not:

- Rebuild the Agentic AI framework.
- Create multiple independent AI agents.
- Install or configure duplicate MCP servers.
- Introduce unnecessary LangChain or LangGraph components.
- Create unnecessary orchestration layers.

Use the existing Copilot Agent to assist with:

1. Application exploration.
2. Test design.
3. Playwright test implementation.
4. Code review.
5. Test failure analysis.
6. Bug report preparation.
7. Documentation.

Playwright MCP is used for exploratory browser interaction.

Playwright Test is used for deterministic and repeatable automated test execution.

Human QA remains responsible for reviewing and approving AI-generated work.

## 6. Project Architecture

Use a simple and maintainable architecture.

- Page Object Model.
- Reusable test fixtures.
- Centralized test data.
- Independent test cases.
- Reusable assertions.
- Evidence collection.
- Automated reporting.
- GitHub Actions integration.

Avoid unnecessary framework complexity.

## 7. Current Project Progress and Findings

### A. Manual Exploration

Manual exploratory testing has been performed.

Login scenarios tested with standard_user:

- Login page loading.
- Valid login.
- Empty username validation.
- Empty password validation.
- Invalid credentials.
- Password masking.

All six scenarios passed according to manual observations.

Manual QA also confirmed that error_user and visual_user can log in successfully.

### B. Manual Findings

The following findings have been recorded:

**M-BUG-001: Empty Cart Checkout Navigation**

The application redirects the user while the shopping cart is empty.

The exact destination and whether an empty order can reach final confirmation require further clarification.

**M-BUG-002: Inventory Product Removal Issue**

The error_user account does not allow successful removal of an added product directly from the Inventory page.

**M-BUG-003: Incorrect Product Images**

The problem_user account displays product images that do not correspond to the respective product names and descriptions.

Screenshots have been captured.

**M-BUG-004: Slow Inventory Rendering**

The performance_glitch_user account experiences noticeable delays while rendering the Inventory page.

Quantitative performance measurements remain pending.

**M-BUG-005: Whitespace-Only Checkout Validation**

Whitespace-only values in mandatory checkout fields allow progression to the order overview.

Fields investigated:

- First Name.
- Last Name.
- Postal Code.

### C. General Observation

The product description containing `carry.allTheThings()` was observed.

This is treated as a content observation rather than a confirmed defect.

### D. AI Exploration Findings

The existing AI exploration report is maintained in:

`docs/ai-exploration.md`

AI observations include:

- Successful standard_user shopping and checkout workflow.
- Potential add-to-cart issues for problem_user and performance_glitch_user.
- Approximately 12-second login response observed for performance_glitch_user during one AI run.
- Inconclusive login attempts for error_user and visual_user.

No AI finding should be treated as a confirmed application defect without validation.

### E. Manual vs AI Comparison

The initial comparison is documented in:

`docs/manual-vs-ai-comparison.md`

The comparison identifies:

- Issues discovered manually.
- Issues discovered by AI.
- Issues missed by AI.
- Inconclusive AI exploration attempts.
- AI-only potential findings.
- Areas needing further investigation.

This comparison is a supporting evaluation document and is not a replacement for the mandatory Playwright automation.

## 8. Human QA Responsibilities

Human QA must independently review and approve:

- Expected application behaviour.
- Test scenarios.
- Test priorities.
- Test assertions.
- AI-generated automation code.
- Automated execution results.
- Failure classification.
- Bug severity.
- Defect reports.
- Final QA conclusions.

Never treat an AI-generated assumption as an official application requirement.

Do not report an automation failure as an application defect without investigation.

## 9. Automation Quality Requirements

- Meaningful assertions.
- Reliable locators.
- Independent test cases.
- No unnecessary fixed waits.
- Appropriate test isolation.
- Reusable page objects.
- Centralized test data.
- Screenshots on failure.
- Playwright traces on failure.
- Measured execution time.
- Clear failure messages.
- One-command execution.

The entire automated sanity suite must execute across all five users in under 180 seconds.

Measure the complete test command's elapsed time.

Do not reduce test coverage or reliability merely to achieve the runtime target.

## 10. Test Design Requirements

Create:

`docs/test-strategy.md`

`docs/test-cases.md`

The test design must:

- Contain no more than 15 distinct logical sanity scenarios.
- Fit within a 30-minute manual sanity window.
- Cover important business workflows.
- Include appropriate positive, negative and boundary scenarios.
- Include account-specific scenarios based on actual findings.
- Explain why each test was selected.
- Identify tests that remain manual.
- Identify test coverage gaps.

Document account-specific executions separately from the logical scenario count.

Human QA must review and approve the test cases before automation begins.

## 11. Bug Reporting Requirements

Create:

`docs/bug-reports.md`

Each confirmed bug should include:

- Bug ID.
- Title.
- Module.
- Affected test user.
- Severity.
- Preconditions.
- Reproduction steps.
- Expected result.
- Actual result.
- Screenshot or recording.
- Reproducibility.

Separate:

1. Application defects.
2. Automation defects.
3. Environmental issues.
4. Inconclusive findings.

The target is 10 important, evidence-backed application bugs.

Do not invent or exaggerate defects to reach the target.

## 12. AI Tooling and Review

### Original Assignment Requirement

The original assignment specifies Claude Code / Claude as the AI assistant.

It requests a CLAUDE.md or a short prompt log and at least three instances where the AI made mistakes and how the tester caught them.

### Current Implementation

This project uses GitHub Copilot Agent Mode with Playwright MCP.

The substitution of Copilot for Claude must be disclosed honestly.

Maintain:

- Repository-specific Copilot instructions.
- AI exploration prompts.
- Automation prompts.
- Honest AI prompt history.
- AI code review findings.
- At least three genuine AI mistakes, where observed.
- Explanation of how each mistake was identified.
- Corrections and supporting evidence.

Do not fabricate AI mistakes.

Do not claim that Claude was used.

The existing AI login exploration limitations must remain documented rather than being rewritten as successful AI tests.

## 13. GitHub Repository and CI Requirements

Maintain a public GitHub repository.

The repository should contain:

- Source code.
- Playwright configuration.
- Test cases.
- Test strategy.
- Manual exploration report.
- AI exploration report.
- Manual versus AI comparison.
- Bug reports.
- AI prompt and review logs.
- README.
- GitHub Actions workflow.

GitHub Actions should execute the automated test suite.

Provide an actual green or red CI run.

A red CI result is acceptable if the failure and its cause are explained.

Upload relevant reports and failure evidence as CI artifacts.

Push meaningful project changes incrementally rather than waiting until the end.

## 14. Final Submission Requirements

Prepare:

1. Public GitHub repository or ZIP.
2. README with one-command execution instructions.
3. Test cases in Markdown or spreadsheet format.
4. Bug reports in Markdown or spreadsheet format.
5. GitHub Actions CI execution.
6. Screenshots and Playwright traces.
7. Honest AI prompt and review log.
8. Five-minute screen recording demonstrating the completed project and one proposed future improvement.

### Five-Minute Demonstration

The recording should explain:

- Project objective.
- Test strategy and scenarios.
- Playwright automation.
- Execution across five users.
- Test results and important defects.
- GitHub repository and CI.
- One genuine AI mistake and how it was identified.
- One proposed future improvement.

The recording is a final submission activity and does not need to be produced during initial project development.

## 15. Evaluation Criteria

### 1. Test Design — 25%

- Test scenarios derive from user needs and application behaviour.
- Positive, negative, boundary and failure scenarios are included.
- Test priorities are sensible.
- Reasons for selecting or excluding tests are explained.

### 2. Automation Quality — 25%

- One-command execution.
- CI execution.
- Independent tests.
- Controlled test data.
- Meaningful assertions.
- No hard-coded sleeps.
- Failures that clearly explain what broke.

### 3. Use of Available AI Assistant — 20%

Original evaluation criterion: Use of Claude.

Current implementation: GitHub Copilot Agent Mode with Playwright MCP.

Maintain honest prompt history, review generated work, document genuine mistakes and explain how they were caught.

Disclose the tooling deviation.

### 4. Bug Reporting — 15%

- Reproducible defects.
- Sensible severity.
- Complete reproduction steps.
- Expected versus actual results.
- Relevant screenshots or recordings.

### 5. Communication — 15%

- Clear README.
- Honest summary.
- Actual execution results.
- Five-minute screen recording.

## 16. Safety and Execution Constraints

- Use only the applications specified in the assignment.
- Do not load-test or hammer shared services.
- Limit scheduled runs to once daily.
- Never commit API keys or secrets.
- Use environment variables or GitHub Secrets.
- Keep sensitive browser session information out of the public repository.
- Document reasonable assumptions when blocked.
- Avoid unnecessary paid API usage.

## 17. Revised Implementation Roadmap

The current focus is completing the remaining assignment deliverables efficiently.

### Phase 1 — Preparation and Exploration

Status: Completed / documented.

- Project initialization.
- Assignment context.
- Existing Agentic AI framework.
- Manual exploratory testing.
- AI exploratory testing.
- Manual versus AI comparison.

### Phase 2 — Test Design

Current priority.

- Create test strategy.
- Design a maximum of 15 sanity checks.
- Define five-account coverage.
- Define manual and automated execution approaches.
- Obtain human QA approval.

### Phase 3 — Automation Development

- Implement Page Object classes.
- Implement reusable fixtures.
- Centralize test data.
- Automate approved test scenarios.
- Add meaningful assertions.
- Configure screenshots and traces.
- Measure execution under 180 seconds.

### Phase 4 — Execution and Defect Investigation

- Run the suite across all five accounts.
- Investigate failures.
- Distinguish application and automation defects.
- Reproduce manual findings.
- Prepare the 10 most important genuine bug reports.

### Phase 5 — CI and Submission

- Configure GitHub Actions.
- Verify CI execution.
- Update README.
- Finalize the AI prompt/review log.
- Push all approved changes to the public repository.
- Prepare the five-minute demonstration.

## 18. Core Quality Principle

A small, reliable test suite that catches real defects is more valuable than a large framework containing weak tests.

AI should assist exploration, implementation and analysis.

Human QA must critically evaluate AI-generated work, approve expected behaviour and validate reported defects.

The priority is reliable automation, meaningful defect discovery and an honest, reproducible final submission.