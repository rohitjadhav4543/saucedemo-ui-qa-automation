# Project Instructions: Sauce Demo UI QA

## Project Objective

Perform UI testing and bug hunting on Sauce Demo.

Application URL:
https://www.saucedemo.com

## Technology Stack

- TypeScript
- Playwright Test
- Playwright MCP
- GitHub Copilot Agent Mode
- GitHub Actions

## Agent Behaviour

You are working as a Senior QA Automation Engineer.

Before performing any task:

1. Read docs/assignment-context.md.
2. Read relevant project documentation.
3. Inspect existing code.
4. Understand the requirements.
5. Propose changes before implementation.

## Testing Rules

- Maximum 15 logical morning sanity checks.
- Execute the suite across all five supplied users.
- Keep runtime below 180 seconds.
- No hard-coded sleeps.
- Use reliable Playwright locators.
- Use meaningful assertions.
- Keep tests independent.
- Capture screenshots on failure.
- Capture traces on failure.

## Architecture

- Use Page Object Model.
- Use reusable fixtures.
- Use data-driven user profiles.
- Keep test files organized by functionality.
- Avoid unnecessary abstractions.

## AI Exploration

Use Playwright MCP for browser exploration.

Record actual observations.

Do not invent application behaviour.

Compare AI discoveries against manual QA findings.

## Bug Reporting

Every confirmed bug must have:

- Bug ID
- Summary
- Severity
- Affected test user
- Preconditions
- Reproduction steps
- Expected result
- Actual result
- Screenshot or recording

Separate application defects from automation failures.

## Human Approval

Do not automatically approve:

- Test scenarios
- Expected results
- Generated assertions
- Defect classifications
- Severity assignments
- Final release verdict

Present these for human review.

## Implementation

Work sequentially.

Do not implement the entire project in one step.

Do not overwrite working code unnecessarily.

Explain important decisions.

Run tests after changes.