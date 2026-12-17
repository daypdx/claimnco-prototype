# ClaimNCO prototype testing guide

Use fictional information only. Do not use real records, sign in, file anything, call a number, send documents or contact an organization as part of a test. The app is for appointment preparation, not deciding what to claim.

## Five-minute phone walkthrough

1. Open [ClaimNCO](https://daypdx.github.io/claimnco-prototype/). Find **My packet** before entering anything. Check that it contains no invented cases or answers. Go back.
2. Choose **Guide me through it** and select the gathering stage. Review the optional basics, then add a fictional concern and one question per line. Look up an answer in **Ask NCO** midway, close the panel, and check that the draft remains. Save the condition.
3. In **Evidence**, mark one topic “Have it” and one “Not sure”. Leave another untouched. Add a fictional record name and support tags. Record a test-only private note and item location. No file should be requested.
4. Continue to **Questions**. Check that your words appear before suggested prompts. Correct one question, edit the record and test removing and undoing an item. Another issue should not change.
5. Open **VSO help**. Find the official search and verification options without following the links. Type a fictional location, select an organization, then clear the area. These are packet notes, not a live search or appointment.
6. Open **My packet**. Check that the corrected question appears once and the cleared area, private evidence notes and item location do not appear. Copy, Download and Print should be visible before scrolling. Use only synthetic content in exports. A browser can deny clipboard access; the text must stay visible.
7. Confirm **Clear this session** twice and verify a blank start. Confirm a reload clears the page. Removing session entries does not erase downloads, printouts or copies.

## Review questions

- Can a person start with a letter, decision or exam rather than a form? Can they tell the difference between a pending request and review of a decision?
- Would a representative know what came from the user, what remains open and what was suggested? Would this save time at intake or create work?
- Can the user tell which entries are in the packet, what persists, and whether anything was sent? Test the reviewer guide in the footer.

## Content regression checks

With a recent Node runtime, Chrome and Playwright available to Node, run `node --test --test-concurrency=1 tests/*.test.cjs` from the repository root. The checks use isolated browsers and fictional data, intercept clipboard and print payloads and do not submit claims. Run with `ONE` unset to target this source tree. The optional `ONE` switch is for a separate standalone review build.

- Check all six stages. An unsure or blank answer is not “No.” A pending claim needs notice checks, not an automatic prompt to begin another claim. A decision needs issue-specific questions. Correct a stage through the packet and go Back twice; do not restore stale advice.
- Browse the 18 prepared menu topics. Two secondary records (`more-evidence` and `pfn`) are not separate menu entries. Verify keyboard focus, panel dismissal, filter restoration and explicit draft discard.
- Check official guidance independently when it changes, including verified starts, missed exams, notice dates, review options and evidence windows, exceptions and Court rules. An HTTP response is not proof that a source supports a statement. Do not calculate personal deadlines.
- Enter more than five questions, compare all export paths and check the last question. Save and clear an area, then refill without confirming. Confirmation, preview and exported text must agree.
- Check layouts at 320 × 568, 390 × 844 and desktop sizes. Test real phones, keyboard navigation and assistive technology separately; emulation is not certification.

## Offline upgrades

The Pages test uses a loopback server at the project subpath. To test migration, set `CLAIMNCO_OLD` to a trusted local copy of the previous v21 or v22 site and run `node --test tests/pages.test.cjs`. It seeds an unrelated cache with real old files at overlapping URLs, upgrades, and checks the current files and a blank session offline. Keep the service-worker cache version, HTML asset query strings and Pages test expectations together when changing a release. Never store case entries in the worker cache.
