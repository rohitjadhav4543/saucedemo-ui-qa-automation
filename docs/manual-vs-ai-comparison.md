# Manual QA vs AI Exploration and Automation Comparison

## 1. Objective

Separate independently observed manual results, Playwright automation
reproduction, AI exploration coverage, and unresolved findings. A difference
or failed assertion is not automatically a confirmed application defect.

## 2. Comparison Results

| Finding | Manual testing | Playwright automation | AI exploration | Current assessment |
|---|---|---|---|---|
| `standard_user` add/remove from Inventory | Add and remove Backpack work; Add to cart returns and badge updates. Cart-page removal also works. | SD-SAN-07 passed for `standard_user`. | Standard-user add and cart state were observed; remove was not confirmed end-to-end. | Manual and automation agree on the standard-user baseline. |
| `problem_user` Inventory removal | Add works. Inventory Remove remains visible and badge does not update appropriately. Cart-page removal works. | SD-SAN-07 failed at the Add to cart return assertion. Screenshot shows the Backpack still has Remove and badge 1; trace shows the inventory Remove click completed. | Inventory removal was not investigated. | Manually reproduced and independently reproduced by the automation assertion; proposed SD-BUG-01, subject to QA classification. |
| `error_user` Inventory removal | Add works. Inventory Remove remains visible and badge does not update appropriately. Cart-page removal works. | SD-SAN-07 failed at the Add to cart return assertion. Screenshot shows the Backpack still has Remove and badge 1; trace shows the inventory Remove click completed. | Inventory workflow was not investigated because AI login exploration was inconclusive. | Manually reproduced and independently reproduced by the automation assertion; proposed SD-BUG-01, subject to QA classification. |
| `problem_user` product imagery | Product cards show the same dog image despite different product names; manual screenshot is available at `evidence/manual/problem-user-product-images.png`. | SD-SAN-03 checks that images load; it does not check product-to-image association. The SD-SAN-07 failure screenshot also shows the repeated dog image. | Not identified during AI exploration. | Manual observation; AI missed it. Proposed SD-BUG-02. Manual screenshot is present in project evidence. |
| Add to cart for `problem_user` | Adding Backpack works. | SD-SAN-07 reached cart assertions and passed add/cart checks before failing on removal. | AI observed a single add attempt without visible cart update (AI-010), marked potential/inconclusive. | AI-only add concern was not reproduced in the later manual/automation run; retain as an earlier inconclusive exploration observation, not a current defect report. |
| Add to cart for `performance_glitch_user` | Not included in the manual reproduction provided for this comparison. | SD-SAN-07 passed add/cart checks before continuing to removal; SD-SAN-03 inventory checks passed. | AI observed no visible update immediately after one attempt (AI-012), marked inconclusive. | Earlier AI observation remains inconclusive and was not in the manual reproduction scope; no confirmed issue. |
| `performance_glitch_user` rendering delay | Manual exploration observed slower inventory rendering. | SD-SAN-03 checks usable inventory content/images, but has no performance threshold or timing assertion. | AI noted roughly 12 seconds in one run, without an SLA. | Performance anomaly remains unquantified/inconclusive for pass/fail; threshold and comparable measurements are pending. |
| Login coverage | The detailed manual login scenarios document `standard_user`; manual login for all five accounts is not established by the available per-account notes. | SD-SAN-01 passed for all five profiles during the latest run. | AI reached inventory for standard, problem, and performance users; error/visual login attempts were inconclusive (AI-013, AI-014). | Automated verification covers all five. The AI limitation for error/visual was resolved by automation, not by documented manual login evidence. |
| Empty-cart checkout | Manual report records a redirect with an empty cart; destination and final completion were not verified. | SD-SAN-08 remains deferred. | Not investigated by AI. | Inconclusive expected behavior and outcome; manual investigation and QA rule approval remain pending. |
| Whitespace-only checkout input | Manual report says whitespace-only required values allowed progression to overview. | SD-SAN-10 remains deferred. | AI checked empty fields, not whitespace-only input. | Manual observation only; intended validation requirement needs QA approval. AI missed the boundary case. |
| Product-description text | Manual exploration observed `carry.allTheThings()` in the backpack description and did not confirm a defect. | Not covered by initial automation. | AI observed the same text (AI-002 inventory content) without classifying it as a defect. | Shared observation; no defect classification. |

## 3. Issues Observed During Manual Testing

### SD-BUG-01 candidate: inventory-page removal state for two accounts

Manual comparison verified the inventory removal behavior differs by
account: it works for `standard_user` but does not update appropriately for
`problem_user` and `error_user`. For the two affected users, cart-page removal
works as a workaround. See [bug-reports.md](./bug-reports.md).

### SD-BUG-02 candidate: repeated image across `problem_user` cards

Manual testing verified the same dog image is shown across differently named
product cards for `problem_user`. The manual screenshot is available at
`evidence/manual/problem-user-product-images.png`. See
[bug-reports.md](./bug-reports.md).

These are proposed reports with proposed severities; human QA retains final
classification and severity decisions.

## 4. Issues Reproduced by Playwright Automation

- SD-SAN-07 passed for `standard_user` and failed for `problem_user` and
  `error_user` at the inventory removal assertion. The associated screenshots
  show the Remove control still present and the cart badge at 1.
- The same run passed the preceding add and cart-content assertions for both
  failed accounts. Thus it reproduced the addition path before encountering
  the removal mismatch.
- SD-SAN-03 verifies image presence/loading. It does not assert correct image
  association. The dog image appears in the `problem_user` SD-SAN-07 failure
  screenshot, but that is not a dedicated image-association test.
- Screenshots and traces for the SD-SAN-07 failures are listed in
  [bug-reports.md](./bug-reports.md).

Automation reproduction supports investigation but is not by itself a final
defect classification.

## 5. Findings AI Exploration Missed

1. Same dog image across `problem_user` product cards.
2. `error_user` inventory-page removal behavior (AI did not reach inventory).
3. Empty-cart checkout navigation.
4. Whitespace-only checkout validation.

AI exploration also did not complete inventory workflows for `error_user`
and `visual_user`; the later Playwright SD-SAN-01 run successfully logged
into all five accounts. This is automated verification. The detailed manual
login notes document `standard_user` only, so the earlier AI login limitation
should not be read as an application login failure or as having been
resolved by documented manual login evidence for those two accounts.

## 6. AI Findings That Remain Inconclusive or Were Not Reproduced

- **AI-010 (`problem_user` add-to-cart):** AI's single attempt did not show an
  updated cart. Manual reproduction says add works, and SD-SAN-07 passed the
  add/cart checks for `problem_user`. Keep the old AI observation for
  provenance, but do not report it as a reproduced issue.
- **AI-012 (`performance_glitch_user` add-to-cart):** AI's immediate snapshot
  showed no visible update. The latest Playwright SD-SAN-07 run passed its
  add/cart checks for this user. The AI observation was not independently
  manually reproduced and remains inconclusive.
- **Performance:** AI noted a roughly 12-second login-to-inventory observation
  without a controlled benchmark or approved threshold. It is not a
  performance pass/fail result.
- **Empty cart:** the manual report gives a redirect observation but not the
  destination or whether completion is possible. Intended behavior remains
  unapproved.
- **Whitespace validation:** manual notes record progression with
  whitespace-only inputs; the expected rejection rule remains subject to QA
  approval, and automation is deferred.
- **`visual_user` details:** prior exploration coverage is incomplete and no
  account-specific defect is confirmed here.

## 7. Conclusion

Manual reproduction and Playwright SD-SAN-07 agree that inventory-page
removal did not update cart state appropriately for `problem_user` and
`error_user`, while the standard-user baseline worked. The manual
`problem_user` image-mismatch finding was missed by AI and is not directly
asserted by SD-SAN-03 automation. Earlier AI add-to-cart concerns did not
reproduce in the later run for `problem_user` or `performance_glitch_user`.

The two reports remain proposed findings for human QA review. No root cause,
final severity, or overall application verdict is established here.
