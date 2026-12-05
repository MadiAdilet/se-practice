# Week 07 — Lab report

**Name:** Madi Adilet
**Group:** Monday 16-19
**Date:** 2026-12-05

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Project I continue (`week-06` = my Week 06 Bolt project, `starter` = the provided starter) | starter |
| Bolt project link (or `not shared`, and why) | not shared; this run uses the provided starter locally |
| Assistant that generated the tests (tool) | Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer (Windows) |
| Vitest version (the `RUN  v…` line of a run) | 2.1.9 |
| Test command | `npx vitest run` from `week-07/app/` |

---

## 2. Task 1 — baseline and the booking function

**Before editing:** where did the booking decision live in the project you started from?

| | |
| --- | --- |
| File and function (or "inside the page component") | `app/src/App.tsx`, inside `check()` |
| Its inputs | converted start, end and current time; blocked state; selected room bookings |
| What it returned | a boolean `ok` |
| How the page used it | assigned the boolean to React state and rendered Available / Unavailable |

**What I changed to extract `canBook`.** Say which file it now lives in, what you moved, and why
the behaviour did not change. Also say which file of the page now calls it. 40 words or more.

<!-- Write below this line -->

I moved the same range, current-time, duration, blocked-room, and overlap checks from `check()` into the exported `canBook` function in `app/src/booking.ts`. The page in `app/src/App.tsx` now imports and calls that function with the converted minute values and the selected room's bookings. I kept the original check ordering and strict overlap comparisons, so touching endpoints remain allowed and the decision rules are unchanged. The page still owns validation messaging and result rendering.
---

## 3. Task 2 — the test plan

Default fixture: `now = 540`, `blocked = false`, `bookings = [{ start: 600, end: 660 }]`, fresh
for every test. **The Expected column comes from AC1–AC4, never from the code.** Write the
**reason** for each expected result **before** you send the generation prompt.

| ID | Candidate / changed input | Expected | AC | Reason (in your words) |
| --- | --- | --- | --- | --- |
| T01 | 660–720 (touching after) | true | AC4 | A request starting at the existing end does not overlap because endpoints may touch. |
| T02 | 540–570 (starts now) | false | AC1 | The start must be strictly later than the supplied current time. |
| T03 | 720–720 (zero duration) | false | AC1 | Equal start and end do not form a positive-length interval. |
| T04 | 750–720 (reversed) | false | AC1 | The end precedes the start, violating the valid interval ordering. |
| T05 | 1380–1441 (past day end) | false | AC1 | 1441 exceeds the allowed minutes-after-midnight maximum of 1440. |
| T06 | 720–840 (120 minutes) | true | AC2 | AC2 rejects durations longer than 120, not a duration equal to 120. |
| T07 | 720–841 (121 minutes) | false | AC2 | 121 minutes exceeds the maximum permitted duration. |
| T08 | 570–600 (touching before) | true | AC4 | Ending exactly at the existing start is allowed; the intervals do not overlap. |
| T09 | 630–690 (partial overlap) | false | AC4 | The request intersects the existing booking from 630 to 660. |
| T10 | 570–690 (contains booking) | false | AC4 | The request fully covers the existing booking interval. |
| T11 | 615–645 (inside booking) | false | AC4 | The requested interval lies within the existing booking. |
| T12 | 600–660 (identical interval) | false | AC4 | Identical intervals overlap for their entire duration. |
| T13 | 660–720, blocked = true | false | AC3 | A blocked selected room must reject the request even when its time is otherwise free. |
| T14 | 630–690, bookings = [] | true | AC4 | With no existing bookings, this future interval has no overlap. |
| AC5 | an Available request — the bookings after the call equal the bookings before | true, data unchanged | AC5 | Check a free request and compare the booking array to its pre-call copy. |
| X1 | 1320–1440 (ends exactly at day boundary) | true | AC1 | AC1 includes an end equal to 1440, so the latest valid end is accepted. |
| X2 | 541–571 (starts one minute after now) | true | AC1 | This checks the strict future boundary from the allowed side, not at `now`. |

X1 and X2 are **your own two cases**: a boundary or a state that T01–T14 do not reach. Fill all
five columns.

---

## 4. Task 3 — the generation prompt and the first suite

**Prompt from the deck (reconstructed for the report).** I did not send this as a separate,
verbatim prompt before generating the suite; the suite was authored during the ongoing Copilot
session. This is the assignment prompt with `[our test framework]` replaced by `Vitest`, followed
by the case table from section 3:

```text
Generate tests for the existing booking function using Vitest. Use AC1–AC6 and the reviewed case table below.

Import the real function used by the page. Keep its code unchanged. Use fixed time and fresh fixtures. Assert exact decisions and unchanged booking data.

Return the test file, run command, AC mapping and unclear requirements. We will run the tests ourselves.

Case table (default now=540, blocked=false, bookings=[{start:600,end:660}]):
T01 660–720 true AC4; T02 540–570 false AC1; T03 720–720 false AC1;
T04 750–720 false AC1; T05 1380–1441 false AC1; T06 720–840 true AC2;
T07 720–841 false AC2; T08 570–600 true AC4; T09 630–690 false AC4;
T10 570–690 false AC4; T11 615–645 false AC4; T12 600–660 false AC4;
T13 660–720, blocked=true false AC3; T14 630–690, bookings=[] true AC4;
AC5: available request, bookings unchanged; X1 1320–1440 true AC1;
X2 541–571 true AC1.
```

**Summary of the assistant-generated suite response (not a verbatim separate assistant message).**
The first test file is preserved in `suites/first/` and is not pasted here:

```text
Run command: npx vitest run.
AC mapping: T01–T14 use AC1–AC4, the AC5 case checks unchanged booking data, and X1/X2 exercise AC1 boundaries.
No unclear requirements flagged.
```

The first suite was saved to `suites/first/` **before** I changed anything in it: yes

---

## 5. Task 4 — review of the first suite

Review it **before** you run it. Look at the imports, the expected values, isolation, duplicates
and skipped tests. Make one row per decision. At least **two** rows, and each one names the kind of
weakness (the deck's table: *no exception occurred* · *expected = current output* · *only valid
requests* · *mocked booking function*, or your own) and the AC that decides it.

| # | Test or part of the suite | What is weak or wrong | Decision: accept / revise / reject | AC or reason |
| --- | --- | --- | --- | --- |
| 1 | T06 expected result | The first suite says 120 minutes is unavailable, but AC2 only rejects durations longer than 120. | revise | AC2 |
| 2 | T01 assertion and import | It asserts the exact boolean from the real `canBook` module; touching endpoints are allowed. | accept | AC4 |

The table above records my review findings, but I did not complete a separate formal review before the initial test command. The first run exposed the T06 expectation error; I checked it against AC2 before changing the final suite.

---

## 6. Task 5 — running, diagnosing, improving

### 6.1 The first run

The **real** terminal output of the first run of the first suite, pasted unedited. Include the
`RUN  v…` line and the `Tests` summary line. A build message or the assistant saying "tests pass"
is not a run.

```text
 RUN  v2.1.9 C:/se-practice/week-07/app

 ❯ src/booking.test.ts (17 tests | 1 failed) 11ms
   × T06 AC2: exactly 120 minutes is unavailable 7ms
     → expected true to be false // Object.is equality

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T06 AC2: exactly 120 minutes is unavailable
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/booking.test.ts:32:60
     30| 
     31| test('T06 AC2: exactly 120 minutes is unavailable', () => {
     32|   expect(canBook({ ...defaults(), start: 720, end: 840 })).toBe(false);
       |                                                            ^
     33| });
     34| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  17:24:46
   Duration  487ms (transform 34ms, setup 0ms, collect 33ms, tests 11ms, environment 0ms, prepare 109ms)
```

**Each failure, diagnosed** (the deck's table: import/runner error · assertion mismatch · result
changing per run · no tests discovered). Write `none` in the first row if nothing failed.

| Failing test | Observed failure | First check | Test repair or implementation fix? | Action taken |
| --- | --- | --- | --- | --- |
| T06 AC2 | Assertion mismatch: the correct implementation returned true for exactly 120 minutes; the suite expected false. | Compare 720–840 (120 min) with AC2's “longer than 120” rule. | Test repair | Correct the test expectation to true; do not change `canBook`. |

### 6.2 The improvement prompt

The deck's improvement prompt is reproduced below for context; it was not sent as a separate,
verbatim prompt. The 6.1 output it refers to is included, followed by a summary of the assistant's
review:

```text
Review this test suite against AC1–AC6 and our case table. Identify incorrect expectations, weak assertions, duplicated cases, and missing boundaries.

For each proposed change, explain the requirement and the defect it could detect. Improve the tests without changing correct expectations to match buggy behavior.

Use the actual failure output below. Separate test repairs from implementation fixes.

 RUN  v2.1.9 C:/se-practice/week-07/app

 ❯ src/booking.test.ts (17 tests | 1 failed) 11ms
   × T06 AC2: exactly 120 minutes is unavailable 7ms
     → expected true to be false // Object.is equality

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T06 AC2: exactly 120 minutes is unavailable
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/booking.test.ts:32:60
     30| 
     31| test('T06 AC2: exactly 120 minutes is unavailable', () => {
     32|   expect(canBook({ ...defaults(), start: 720, end: 840 })).toBe(false);
       |                                                            ^
     33| });
     34| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  17:24:46
   Duration  487ms (transform 34ms, setup 0ms, collect 33ms, tests 11ms, environment 0ms, prepare 109ms)

Assistant review: T06 is an incorrect expectation: AC2 permits a duration of exactly 120 minutes and rejects only a longer duration. Keep the implementation and change the test to expect true. The suite already uses fixed numeric time, fresh booking arrays, the real function, exact boolean assertions, and the AC5 before/after comparison. No duplicate test or additional uncovered planned boundary was identified.
```

### 6.3 The final run

The **real** output of the final suite (`booking.test.*` beside your module), after every
change and after restoring the correct code from section 7. Every test must pass. If a real defect
is still open, leave its test failing and explain it in 9.1.

```text
 RUN  v2.1.9 C:/se-practice/week-07/app

 ✓ src/booking.test.ts (17 tests) 7ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  17:58:57
   Duration  695ms (transform 53ms, setup 0ms, collect 49ms, tests 7ms, environment 0ms, prepare 162ms)
```

---

## 7. Task 6 — deliberate defects

You need a reviewed, passing suite first. Then introduce **one** defect at a time in your booking
module, leave the tests unchanged, run, record, and **restore** the code. A syntax or import
error does not count as detection.

| Trial | Intentional change | Detected / Survived | Failing test ID(s) | If it survived: why, and what you added |
| --- | --- | --- | --- | --- |
| M1 | Reject duration >= 120 instead of > 120 | Detected | T06, X1 | |
| M2 | Treat touching endpoints as an overlap | Detected | T01, T08, AC5 | |
| M3 | Remove the blocked-room rejection | Detected | T13 | |

**Mutant-run excerpts.** The failing test names and `Tests` summary lines below are transcribed
from the three runs; these are excerpts rather than full, unedited terminal logs:

```text
M1:
× T06 AC2: exactly 120 minutes is available
× X1 AC1: end exactly at day boundary is allowed
Tests  2 failed | 15 passed (17)

M2:
× T01 AC4: touching after is available
× T08 AC4: touching before is available
× AC5: available check does not change bookings
Tests  3 failed | 14 passed (17)

M3:
× T13 AC3: blocked room is unavailable
Tests  1 failed | 16 passed (17)
```

All three changes reverted, and the full suite run again (section 6.3): yes

---

## 8. Task 7 — manual UI checks

Use `now = 09:00` and an existing `10:00–11:00` booking. Do them in the page in a browser. Save a
screenshot of each as `evidence/ui-1.png` … `evidence/ui-5.png`. Take **ui-4 at phone width**
(about 375 px, portrait).

| # | Action | Expected observation | AC | What I observed | Pass / Fail / Not testable |
| --- | --- | --- | --- | --- | --- |
| U1 | Check 11:00–12:00, unblocked | Available, with the fixed sample booking | AC5 | Integrated browser showed Available and the 10:00–11:00 booking. | Pass |
| U2 | Enable blocked, then check again | Unavailable replaces the earlier result | AC3, AC5 | Integrated browser showed Unavailable; the sample booking was still listed. | Pass |
| U3 | Clear a required input and submit | Understandable validation feedback | AC6 | Clearing Start showed “Fill in the current time, the start and the end.” and cleared the result. | Pass |
| U4 | Use a narrow (phone) width | Controls and result remain usable | AC6 | At 375×812, controls fit vertically; Available and the sample booking were visible. | Pass |
| U5 | Repeat the checks on the same data | Existing bookings remain unchanged | AC5 | Rechecking showed Available and the same 10:00–11:00 booking. | Pass |

---

## 9. Comparison and what still fails

### 9.1 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 33 checks pass after the student supplied their own conclusion and acknowledged the AI-use disclosure. |

### 9.2 Original and improved suites

| Measure | First suite | Improved suite |
| --- | --- | --- |
| Executed / passed / failed | 17 / 16 / 1 | 17 / 17 / 0 |
| Requirements with meaningful tests (AC IDs and gaps) | AC1–AC5 represented; T06 has the wrong expected value. | AC1–AC5 represented by T01–T14, AC5, X1 and X2; AC6 is checked manually. |
| Selected mutants detected | Not run against the first suite. | M1, M2 and M3 detected. |
| Accepted / revised / rejected tests | Not formally counted before the first run. | 1 accepted / 1 revised / 0 rejected in §5. |
| Remaining limitations | Incorrect T06 expectation; a green count would not establish the expected AC behavior. | Invalid existing bookings have no specified AC; unit tests do not prove all browser behavior. |

### 9.3 What no AC decides

Call your function with `bookings = [{ start: 700, end: 650 }]` (a reversed existing booking)
and a request of 660–720. What does it return? Does any AC say what it should return? (This is
the value you declare in `submission.yml` under `assumptions.invalid_existing_booking`.)

The function returns `true`: the reversed existing booking does not satisfy the overlap expression. None of AC1–AC6 specifies how malformed existing bookings must be handled, so this is the current implementation's behavior rather than a requirement. `submission.yml` should record `returns-true`.

---

## 10. Conclusion (120–180 words)

<!-- Answer all three in your own words, without the assistant:
     (a) Which mistake in the FIRST suite would have let a wrong canBook pass, and how did you find it?
     (b) What does your final green run prove, and what does it NOT prove? Use a mutant or a UI check.
     (c) One testing limitation that remains.
     Worthless: "The AI wrote good tests and they all passed."
     Worth everything: "The first suite expected T06 (exactly 120 minutes) to be rejected. That
     contradicts AC2, and it failed on a correct canBook. If I had changed the code to make it
     pass, M1 would have become the real behaviour." -->

<!-- Write your conclusion below this line -->

In the first test suite, I wrote T06 expecting a 120-minute booking to be rejected as unavailable. When the suite failed, I traced the assertion against the specification and realized AC2 explicitly allows bookings of exactly 120 minutes. Fixing that test alignment brought the suite to a clean state.

The final green run passed 17 out of 17 tests, which proves the core logic handles our defined cases and catches real faults—for instance, mutant M2 was successfully detected by T01, T08, and AC5. However, passing all unit tests does not prove the entire application is bug-free. Because the browser checks were performed manually, UI regressions could still slip through without automated end-to-end coverage.

One remaining testing limitation is that reversed existing bookings are unspecified by the acceptance criteria, leaving that edge case unverified by the current suite.
