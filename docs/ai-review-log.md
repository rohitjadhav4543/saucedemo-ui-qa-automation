# AI Review Log: Sauce Demo UI Testing Assignment

## Review Scope and Tool Disclosure

This review compares the independent AI exploration with the subsequent
human-QA notes and recorded Playwright results. It does not replace the
exploration report or approve expected behavior, defect classifications,
severity, or a release verdict.

**AI tools used:** GitHub Copilot Agent Mode and the existing Playwright MCP
integration. No other AI coding or browser-exploration tool is claimed.

The exploration report records its date as 2026-12-05. Its saved prompt
artifact is [prompts/ai-exploration.md](prompts/ai-exploration.md); no
timestamped conversation transcript is available in the project evidence.
The preserved report is [ai-exploration.md](ai-exploration.md).

## How AI Exploration Was Conducted

GitHub Copilot Agent Mode was used to reason about and record an independent
exploratory pass. Playwright MCP supplied browser navigation and interaction,
form entry, visible-page inspection/snapshots, and screenshot capture against
the live Sauce Demo application. The saved prompt directed the exploration
not to consult the manual findings before reporting its observations.

The AI report records these account-level outcomes:

| Account | Recorded AI coverage |
|---|---|
| `standard_user` | Login, inventory, add-to-cart, cart, empty checkout-form validation, order overview/completion, and logout. |
| `problem_user` | Login and inventory; one add-to-cart attempt was recorded as potentially not updating cart state. |
| `performance_glitch_user` | Login and inventory; a roughly 12-second observation and one inconclusive add-to-cart attempt were recorded. The timing was not measured against an approved threshold. |
| `error_user` | Login attempts remained inconclusive; inventory and downstream workflows were not reached in the AI run. |
| `visual_user` | Login attempts remained inconclusive; inventory and downstream workflows were not reached in the AI run. |

The AI report records 14 observations and no confirmed defects. The run
identified standard-user shopping and checkout behavior, including the
observed $29.99 item, $2.40 tax, and $32.39 total. It also correctly recorded
checkout's first-name-required message and that logout returned to the login
page. These are observations from that run, not general product requirements.

## AI Mistakes and Exploration Limitations

These are evidence-based limitations, not a claim that every inconclusive
result was an AI error. The account-level outcomes and later findings are
compared in [manual-vs-ai-comparison.md](manual-vs-ai-comparison.md).

### 1. Login Coverage Was Inconclusive for Two Accounts

**AI action/observation:** AI-013 and AI-014 report that login attempts for
`error_user` and `visual_user` stayed on the login page, and that no inventory
snapshot was obtained. The report itself marked both results inconclusive.

**Assessment:** This did not establish that either account could not log in.
The detailed manual login section documents its six scenarios for
`standard_user`; it does not establish manual login for all five users. The
five-profile SD-SAN-01 Playwright check asserts arrival at Inventory for each
account. The automated test source is
[authentication.spec.ts](../tests/authentication.spec.ts); the recorded run
summary is in [test-strategy.md](test-strategy.md).

**How QA resolved it / outcome:** The later automated SD-SAN-01 run passed
for all five profiles, including `error_user` and `visual_user`. This resolves
the account login question through automation, not through documented manual
login evidence for these two accounts. The initial AI result is an
exploration/session limitation, not a confirmed application login defect.

**Evidence:** [AI error-user login capture](../evidence/ai/07-error-user-login-attempt.png),
[AI visual-user login capture](../evidence/ai/06-visual-user-login-attempt.png),
[SD-SAN-01 test](../tests/authentication.spec.ts), and
[manual-vs-AI comparison](manual-vs-ai-comparison.md).

**Evidence boundary:** [manual-exploration.md](manual-exploration.md) details
six login checks for `standard_user` only. It does not provide per-account
manual login steps or screenshots for the other four accounts. The recorded
five-profile automated check is the account-by-account verification
available for all five.

### 2. Add-to-Cart Concerns Were Not Reproduced Later

**AI action/observation:** AI-010 reports no visible cart update after one
`problem_user` add attempt. AI-012 reports no visible update in the immediate
follow-up snapshot for `performance_glitch_user`. The AI report classified
these as potential or inconclusive, not confirmed defects.

**Assessment:** The later comparison says manual reproduction showed that
adding the backpack worked for `problem_user`; SD-SAN-07 also passed its
add-to-cart and cart-content assertions for `problem_user`,
`performance_glitch_user`, and the other accounts before the two removal
failures. Thus the AI's one-attempt observations were not reliable evidence
of an add-to-cart defect. For `performance_glitch_user`, the later automation
is evidence; the comparison does not claim a separate manual reproduction.

**How QA resolved it / outcome:** Human QA considered the later manual
observation and reviewed the automated add/cart assertions independently of
the subsequent removal assertion. Neither assigned add concern is included
as a defect. This is best described as an unconfirmed early signal, not a
proven false statement about every run.

**Evidence:** [problem-user AI capture](../evidence/ai/04-problem-user-add-attempt.png),
[performance-glitch AI capture](../evidence/ai/05-performance-user-add-attempt.png),
[cart test](../tests/cart.spec.ts),
[test-strategy execution summary](test-strategy.md), and
[comparison assessment](manual-vs-ai-comparison.md).

### 3. Inventory-Page Removal Was Not Tested End-to-End by AI

**AI action/observation:** AI-009 noted that a Remove control was available
for `standard_user`, but the exploration report explicitly says removal was
not confirmed end-to-end. The AI did not investigate inventory removal for
`problem_user` or `error_user`; it had not reached their inventory pages.

**Assessment:** Seeing a Remove control did not validate its effect on the
button state, cart badge, or cart contents. This was an exploration coverage
gap. Human QA subsequently reproduced the behavior documented as SD-BUG-01:
inventory-page removal did not update cart state appropriately for
`problem_user` and `error_user`; the standard-user comparison worked, and
removal from the cart page worked for the affected accounts.

**How QA identified and investigated it:** Manual account comparison
identified the issue. SD-SAN-07 then independently passed add/cart checks and
failed on the expected return of Add to cart for the two affected users. Its
failure context shows the badge still at 1 and the Remove button still
present after the click.

**Final recorded outcome:** SD-BUG-01 is manually reproduced and supported by
automation. Its defect classification and proposed Medium severity remain
subject to human QA review; this log does not approve or change them.

**Evidence:** [manual observations](manual-exploration.md),
[bug report SD-BUG-01](bug-reports.md),
[problem-user screenshot](../test-results/cart-Cart-sanity-SD-SAN-07-dc13c-ve-product-for-problem-user-chromium/test-failed-1.png),
[problem-user trace](../test-results/cart-Cart-sanity-SD-SAN-07-dc13c-ve-product-for-problem-user-chromium/trace.zip),
[error-user screenshot](../test-results/cart-Cart-sanity-SD-SAN-07-1b766-move-product-for-error-user-chromium/test-failed-1.png),
[error-user trace](../test-results/cart-Cart-sanity-SD-SAN-07-1b766-move-product-for-error-user-chromium/trace.zip).

### 4. Product-Image Association Was Visible but Not Reported

**AI action/observation:** AI inspected inventory images and captured
`problem_user` inventory during its add-to-cart attempt, but did not compare
the images across differently named products or report the repeated dog
image.

**Assessment:** The saved AI screenshot itself shows the same dog image on
multiple product cards. The AI report discussed the add-to-cart state but did
not flag the image-to-product association. The later manual investigation
identified SD-BUG-02. The automated SD-SAN-03 check only verifies that images
load, so a passing load check cannot validate correct product association.

**How QA identified and investigated it:** Human QA compared product names
with the images shown for `problem_user`. The manual screenshot and the
separate Playwright failure screenshot both show the repeated image. The
finding is limited to the account recorded in the manual report.

**Final recorded outcome:** SD-BUG-02 is manually reproduced and recorded as
a proposed finding with proposed Medium severity, pending human QA review.
No additional defect is inferred here.

**Evidence:** [AI problem-user inventory capture](../evidence/ai/04-problem-user-add-attempt.png),
[manual problem-user image capture](../evidence/manual/problem-user-product-images.png),
[Playwright problem-user failure screenshot](../test-results/cart-Cart-sanity-SD-SAN-07-dc13c-ve-product-for-problem-user-chromium/test-failed-1.png),
[bug report SD-BUG-02](bug-reports.md), and
[test-strategy scope/limitations](test-strategy.md).

The manual screenshot is present at the path above and is also referenced in
the manual exploration and bug report. The manual removal screenshot for
SD-BUG-01 is a separate evidence gap; Playwright screenshots and traces
support that automated observation but do not constitute manual evidence.

## Human QA Review

Human QA retained responsibility for deciding what an observation meant and
whether its expected result was justified. The documented review included:

- **Login:** The five-account SD-SAN-01 check is data-driven and asserts
	inventory navigation for every supplied account. The detailed manual
	login section documents six scenarios for `standard_user` only; manual
	login evidence for the other four accounts is not documented.
- **Inventory:** AI and the later checks inspected usable inventory content.
	SD-SAN-03 checks visible cards and loaded images for all five accounts; it
	does not assert a canonical image mapping. Account-specific comparison
	exposed the repeated `problem_user` dog image.
- **Cart:** Manual QA compared add/remove behavior across accounts. SD-SAN-07
	verified add and cart contents, then exposed inventory removal failures for
	`problem_user` and `error_user`. Cart-page removal remained a workaround.
- **Checkout:** The available record covers empty-form validation, the
	whitespace-only input observation, and the standard-user checkout overview
	and completion. The AI report captured the observed totals and completion
	message; SD-SAN-09 and SD-SAN-11 are the implemented automated checks.
	Empty-cart behavior and whitespace rejection expectations remain subject
	to review, not approved requirements.
- **Failure evidence:** The latest documented Playwright run completed 21
	executions in 15.94 seconds: 19 passed and 2 failed, both SD-SAN-07
	removal assertions. Failure screenshots and traces were captured. The
	report and test sources distinguish these application observations from
	automation failures; final defect decisions remain with QA.
- **Classification and severity:** SD-BUG-01 and SD-BUG-02 are the only
	findings compared as the requested defects here. Their proposed Medium
	severity and classification remain unapproved. The other AI concerns are
	not added as defects. No root cause or release verdict is asserted.

See [test cases](test-cases.md), [test strategy](test-strategy.md), and
[bug reports](bug-reports.md) for scope and evidence details.

## AI Versus Manual and Automated Testing

| Area | AI findings | Manual QA findings | Automated Playwright findings | Review conclusion |
|---|---|---|---|---|
| Login coverage | Reached inventory for standard, problem, and performance users; error/visual attempts were inconclusive. | Detailed manual login scenarios cover `standard_user` only; all-five manual login is not documented. | SD-SAN-01 covers all five profiles; the recorded run summary has no login failure. | Automation verifies all five accounts. The available record does not support claiming manual login verification for all five. |
| Add-to-cart | One attempt each for problem and performance users appeared not to update immediately. | Manual comparison says problem-user add worked; it does not claim manual performance-user reproduction. | Add and cart-content assertions passed for all accounts before the two removal failures. | AI's concerns remain unconfirmed and should not be classified as defects. |
| Inventory-page removal | Remove control observed for standard user; end-to-end removal and account-specific behavior not tested. | SD-BUG-01 behavior manually reproduced for problem and error users; standard-user baseline and cart-page workaround recorded. | SD-SAN-07 passed standard-user removal and failed removal assertions for problem/error users. | AI missed a meaningful workflow/account variation. SD-BUG-01 remains pending QA classification/severity approval. |
| Product imagery | Images were viewed, but association was not checked or reported; dog image is present in the AI screenshot. | Same dog image across differently named product cards manually reported for problem user. | SD-SAN-03 verifies loading only; SD-SAN-07 screenshot also shows repeated dog image. | AI missed SD-BUG-02. Manual and automation artifacts support investigation; the automated assertion does not validate mapping. |
| Checkout validation and completion | Standard-user empty-form validation, overview totals, completion, and logout observed. | Manual notes cover checkout/input validation; whitespace-only inputs reportedly advanced. | SD-SAN-09 checks the recorded empty-form error; SD-SAN-11 covers standard-user overview/completion. | AI correctly reported the observed standard flow. Empty-cart and whitespace expected outcomes remain unapproved; do not treat them as additional confirmed defects. |
| Performance observation | Roughly 12 seconds noted for performance-user login-to-inventory, without a threshold. | Slower inventory rendering noted, quantitative measurement pending. | No performance threshold/assertion is implemented. | A performance anomaly is documented, not a pass/fail defect conclusion. |

## Final AI Review Summary

AI accelerated initial browser exploration and captured useful screenshots
and page observations. It correctly mapped the standard-user purchase path
and surfaced useful behavior for human follow-up. It did not provide complete
account coverage: two login attempts remained unresolved, removal was not
validated end-to-end across accounts, and a visible product-image mismatch
was not recognized. Its two add-to-cart concerns were not reproduced by the
later recorded checks and remain unconfirmed.

Human QA supplied independent comparison, repeated account-specific
workflows, reviewed Playwright failures and traces, distinguished an
application behavior from an automation assertion failure, and retained
ownership of expected results, defect classification, severity, and final QA
conclusions. Human verification remained necessary because a single browser
snapshot or control state does not establish a workflow's final state, and
the automated image check verified loading rather than product identity.

**Lessons learned:** record each action's resulting state, not just control
availability; repeat surprising outcomes before treating them as defects;
check all account-specific workflows; compare image identity as well as load
state; and keep unapproved expectations and unmeasured performance
observations explicitly provisional.

**Items requiring human review:** decide whether to collect manual login
evidence for the four accounts not detailed in the manual login section;
capture manual removal evidence for SD-BUG-01 if required; approve or revise
SD-BUG-01 and SD-BUG-02 classifications and severity; and decide whether
further evidence is needed for checkout and performance observations. No
additional defects are proposed in this log.
