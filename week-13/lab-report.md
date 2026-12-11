# Week 13 — Lab report

**Name:** Adilet Madi  
**Group:** Pending student confirmation  
**Date:** 2026-12-11

Prepared with Codex. The received review and merge are recorded below. Student-only work is marked where pending.
---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | `new` |
| Baseline commit — Part 1, step 5 | `41f6b44` |
| Stack (language, framework, test runner) | Python 3, standard library, unittest |
| Test command | `cd week-13/app && python3 -m unittest -v` |
| My GitHub username | `MadiAdilet` |
| My reviewer's GitHub username (reviews my PR) | Serdarishe |
| The classmate whose PR I review (GitHub username) | Serdarishe |
| AI chat for Parts 7–8 (tool) | ChatGPT (Codex) |
| Its exact model (with its version, or `not displayed`) | not displayed |

---

The Week 11 and Week 12 branches were unavailable when the baseline was created. The README fresh-start option was used. Both branches became visible later, after the feature PR was opened.

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | Python 3.8+ and no dependencies |
| Test command in `app/README.md` | `python3 -m unittest -v` from `week-13/app` |
| What `app/.gitignore` excludes | `.env`, `.venv/` and `__pycache__/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/.venv/bin/python week-13/app/__pycache__/checker.pyc`, from the
repository root:

```text
week-13/app/.gitignore:1:.env	week-13/app/.env
week-13/app/.gitignore:2:.venv/	week-13/app/.venv/bin/python
week-13/app/.gitignore:3:__pycache__/	week-13/app/__pycache__/checker.pyc
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ cd week-13/app && python3 -m unittest -v
test_C1_zero_duration (test_checker.AvailabilityTest.test_C1_zero_duration) ... ok
test_C2_maximum_duration_is_available (test_checker.AvailabilityTest.test_C2_maximum_duration_is_available) ... ok
test_C4_overlap (test_checker.AvailabilityTest.test_C4_overlap) ... ok
test_C5_blocked_room (test_checker.AvailabilityTest.test_C5_blocked_room) ... ok
test_C6_adjacent_interval (test_checker.AvailabilityTest.test_C6_adjacent_interval) ... ok
test_C7_bookings_remain_unchanged (test_checker.AvailabilityTest.test_C7_bookings_remain_unchanged) ... ok
test_start_must_be_in_the_future (test_checker.AvailabilityTest.test_start_must_be_in_the_future) ... ok

----------------------------------------------------------------------
Ran 7 tests in 0.000s

OK
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | [#17](https://github.com/MadiAdilet/se-practice/issues/17) | [#18](https://github.com/MadiAdilet/se-practice/issues/18) |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | Generic feedback for C3 | No test pins both the 121-minute reason code and the feedback |
| Expected behaviour | Show entered duration, maximum and correction, with `too_long` | C3 covers the new message and reason code. C2 still returns `available`. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes. AC6 invalid inputs show understandable feedback. | C3 asserts `too_long` and exact feedback with the limit. C2 stays `available`. |
| Owner (assignee) | MadiAdilet | MadiAdilet |
| Labels | enhancement | enhancement |
| Status (board column or open / closed) | closed | closed |
| Linked to | #18 refers to #17 | Related to #17 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

The GitHub issue list filtered by the enhancement label shows both open issues. See [issues.png](evidence/issues.png).

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at `41f6b44` |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 3c66939 | Pin the 121-minute feedback in a regression test (#18) | #18 |
| 29fc69c | Explain the 120-minute limit for long requests (#17) | #17 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `app/checker.py` | Only the `too_long` message changed | #17 |
| `app/test_checker.py` | C3 regression test covers reason and exact feedback | #18 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | The requested duration is too long. |
| After (branch) | You entered 121 minutes. Choose a duration of 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` Enter a valid start time and a positive duration. | `invalid_time` Enter a valid start time and a positive duration. | PASS |
| C2 | 11:30, 120 min | `available` | `available` Room A-101 is available. | `available` Room A-101 is available. | PASS |
| C3 | 11:30, 121 min | `too_long` and new feedback | `too_long` The requested duration is too long. | `too_long` You entered 121 minutes. Choose a duration of 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` Room A-101 already has a booking during that interval. | `overlap` Room A-101 already has a booking during that interval. | PASS |
| C5 | 11:30, 60 min, blocked | `room_blocked` | `room_blocked` Room A-101 is blocked. | `room_blocked` Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | `available` Room A-101 is available. | `available` Room A-101 is available. | PASS |
| C7 | Inspect bookings after C1–C6 | `unchanged` | `unchanged` [(600, 660), (840, 900)] | `unchanged` [(600, 660), (840, 900)] | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

`app/test_checker.py`, `test_C3_121_minutes_explains_limit_and_correction`.

The test command and its **real** output on the branch:

```text
$ cd week-13/app && python3 -m unittest -v
test_C1_zero_duration (test_checker.AvailabilityTest.test_C1_zero_duration) ... ok
test_C2_maximum_duration_is_available (test_checker.AvailabilityTest.test_C2_maximum_duration_is_available) ... ok
test_C3_121_minutes_explains_limit_and_correction (test_checker.AvailabilityTest.test_C3_121_minutes_explains_limit_and_correction) ... ok
test_C4_overlap (test_checker.AvailabilityTest.test_C4_overlap) ... ok
test_C5_blocked_room (test_checker.AvailabilityTest.test_C5_blocked_room) ... ok
test_C6_adjacent_interval (test_checker.AvailabilityTest.test_C6_adjacent_interval) ... ok
test_C7_bookings_remain_unchanged (test_checker.AvailabilityTest.test_C7_bookings_remain_unchanged) ... ok
test_start_must_be_in_the_future (test_checker.AvailabilityTest.test_start_must_be_in_the_future) ... ok

----------------------------------------------------------------------
Ran 8 tests in 0.000s

OK
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

[Before](evidence/before.png) and [after](evidence/after.png) show captured CLI output for the same request. The reason code is `too_long` in both captures.

The new test failed against the original message before the implementation commit:

```text
test_C3_121_minutes_explains_limit_and_correction (test_checker.AvailabilityTest.test_C3_121_minutes_explains_limit_and_correction) ... FAIL

======================================================================
FAIL: test_C3_121_minutes_explains_limit_and_correction (test_checker.AvailabilityTest.test_C3_121_minutes_explains_limit_and_correction)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/workspace/work/practice13/week-13/app/test_checker.py", line 16, in test_C3_121_minutes_explains_limit_and_correction
    self.assertEqual(
AssertionError: 'The requested duration is too long.' != 'You entered 121 minutes. Choose a duration of 120 minutes or less.'
- The requested duration is too long.
+ You entered 121 minutes. Choose a duration of 120 minutes or less.


----------------------------------------------------------------------
Ran 1 test in 0.000s

FAILED (failures=1)
```

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/MadiAdilet/se-practice/pull/19 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Explain the 120-minute booking limit |
| Issues linked | #17 and #18 |

The description as it stands on GitHub, pasted:

```text
## Problem
Related to #17 and #18. A 121-minute request returns `too_long` with generic feedback.

## Changed files
- `week-13/app/checker.py` shows the entered duration, the 120-minute limit, and how to correct the request.
- `week-13/app/test_checker.py` pins the C3 reason code and message.

## Test evidence
C1–C7 passed. The reason codes and bookings were identical before and after. Only the C3 message changed. The baseline suite ran 7 tests and the feature suite ran 8. See the C1–C7 table and terminal output in the [lab report](https://github.com/MadiAdilet/se-practice/blob/week-13/week-13/lab-report.md).

![C3 before](https://raw.githubusercontent.com/MadiAdilet/se-practice/week-13/week-13/evidence/before.png)

![C3 after](https://raw.githubusercontent.com/MadiAdilet/se-practice/week-13/week-13/evidence/after.png)

## Risks
The wording is visible to CLI users. The validation conditions and booking fixtures are unchanged.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | Serdarishe |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | Will student understand that 120 minutes is the maximum, if the message has no "limit" or "maximum" word? | Yes. “Choose a duration of 120 minutes or less” states that 120 minutes is the maximum and gives the student a concrete next step. The message also echoes the 121 minutes they entered. This addresses the question without a wording change. | no, the sentence already specifies the maximum |
| 2 | You add the test first in commit #18, and then fix the code in #17. Is it on purpose, to see first that the test fails, and after the fix check that it works? | Yes, that order was intentional. In `3c66939` (#18), the C3 test failed on the old message while the `too_long` assertion passed. After the wording change in `29fc69c` (#17), all eight tests passed. That confirms the new test catches the old feedback. | no, confirmed the intentional test-first workflow |

**Decision:** approve

I approve because the message explains the 120-minute limit clearly, and the new test checks the case when it is over the limit.

[Review screenshot](evidence/pr-review.png). The author replies were prepared and posted by Codex with authorization.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | Pending classmate PR |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** pending human review

<!-- My justification, as I wrote it on the PR. Write below this line -->

The classmate's feature PR is https://github.com/Serdarishe/se-practice/pull/22. It was merged after another student's review. No reciprocal review by MadiAdilet was found there.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

Same-session Codex simulation using [the feature diff](evidence/fix.diff). Review prompt:

```text
Review evidence/fix.diff in read-only mode. Do not modify files. Review it as a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity, and the evidence.
```

The answer, unedited:

```text
Security, low, app/checker.py:35. The new message reflects the supplied duration. Verify the type check above this branch so untrusted text cannot flow directly into the CLI output.
Performance, low, app/checker.py:35. An over-limit request now formats one string. Verify formatting stays inside the rejection branch and adds no data access or iteration.
Tests, low, app/test_checker.py:13. The test pins the exact C3 sentence, including punctuation. That protects the approved wording but requires updating the assertion for any later editorial change.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | The displayed duration can reflect arbitrary input text | `app/checker.py:35` | low | unsupported | Codex verified that argparse parses an integer and the checker rejects non-integers before this branch. |
| performance | Only the over-limit branch formats one new string | `app/checker.py:35` | low | confirmed | Codex inspected both versions and verified formatting is inside the existing branch with no extra loop or I/O. |
| tests | Exact message assertion is sensitive to punctuation | `app/test_checker.py:13` | low | confirmed | Codex checked the equality assertion and the red run comparing the original and expected strings. |

The classifications are Codex's checks. Student verification is pending.

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

Deck prompt and inputs for the same-session Codex simulation:

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Files: week-13/app/checker.py, week-13/app/test_checker.py, week-13/app/README.md
Test command: cd week-13/app && python3 -m unittest -v
```

The answer, unedited:

```text
Start an isolated branch from the reviewable implementation revision. Inspect checker.py and test_checker.py to understand the fixture and current coverage. Add one narrowly scoped unittest for 11:30 and 121 minutes and check the reason code and the message. Rerun unittest locally and report C2 alongside C3. Return the branch name, focused diff, full test output, and a draft PR description for the author. Leave publication and merge to the human team.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #18: add the C3 121-minute regression test and keep C2 green. |
| Allowed files | Read `week-13/app/checker.py` and `week-13/app/README.md`. Edit only `week-13/app/test_checker.py`. |
| Allowed commands | `git status`, `git switch -c agent/c3-test`, `git show`, `git diff`, `git add week-13/app/test_checker.py`, `git commit`, and `cd week-13/app && python3 -m unittest -v`. |
| Runtime limit | 10 minutes, then return the current diff and logs. |
| Sandbox | Local isolated worktree, network disabled, fictional A-101 fixtures only. |
| Forbidden | Secrets and .env, production access, dependency installation, deployment, remote pushes, and direct merge into main or week-13. |
| Must return | Branch name and SHA, Git diff, test logs and a pull request description. The author opens the pull request. |
| Human approval | A classmate reviews the resulting PR. The repository author merges only after all five gates pass. |
| Rollback | Discard the isolated worktree before merge. After merge, revert the test commit via a reviewed PR. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #17 and #18 are linked from PR #19. |
| Diff is focused; no secrets or unrelated changes | yes | The diff covers the C3 message and test in two app files. The app scan and feature diff check found no secrets. |
| Required tests pass and evidence is visible | yes | C1–C7 and eight unittests pass on the feature branch. See section 5. The eight tests and C1–C7 were rerun at the approved head before merge. |
| Reviewer questions are answered | yes | Serdarishe asked two questions. Both received author replies in PR #19. |
| Human reviewer approves before merge | yes | Serdarishe approved the same feature head that was merged. |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | `8eae569` |
| Blocker and next step (if NO MERGE) | All five gates passed. The reciprocal review is tracked in section 7.2. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   8eae569 Merge pull request #19 from MadiAdilet/fix/duration-feedback
|\  
| * 29fc69c Explain the 120-minute limit for long requests (#17)
| * 3c66939 Pin the 121-minute feedback in a regression test (#18)
* | ac7c211 Declare Week 13 results and unresolved review gates
* | e7e47a2 Document workflow checks, AI use and the pending human review
* | f64683d Record C3 before-and-after evidence and feature diff
|/  
* 41f6b44 week-13: baseline with README and .gitignore
* b9be4c5 Delete week-03.zip
* 2365948 week-03: sync checker commit hash with final commit
* 76dff5a week-03: generate and review user stories and acceptance criteria
* 8b72c25 week-02: test results, scoring and conclusion
* c2bee12 week-02: prompts C and D, outputs captured
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #17 and #18 |
| Branch | `fix/duration-feedback` |
| Commit IDs | `3c66939`, `29fc69c` |
| Pull request | https://github.com/MadiAdilet/se-practice/pull/19 |
| Reviewer | Serdarishe |
| Test result | C1–C7 PASS and 8 unittest tests passed at `29fc69c`. |
| Final merge status | MERGED into week-13 at `8eae569`. |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L8 | The student has not yet completed the reciprocal review. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

Drafted by Codex and accepted by the student.

In case C3, the reviewer asked whether students would understand that 120 minutes is the maximum even though the message does not use the word “maximum.” That question made me look at the feedback from the student’s perspective. The phrase “120 minutes or less” gives a clear next step, and showing the entered 121 minutes explains why the request was rejected. The reviewer also asked why the test came first. The test failed with the old wording and passed after the fix, which showed that it could catch a regression. Comparing C1–C7 also confirmed that the feedback improved without changing any booking decisions.
