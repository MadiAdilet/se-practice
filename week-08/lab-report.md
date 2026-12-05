# Week 08 — Lab report

**Name:** Мәди Әділет Мәдиұлы (Adilet)
**Group:** Monday 16-19
**Date:** 2026-12-05

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I debugged with (tool) | Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where the skill was installed (ChatGPT / Claude web / Claude Code / prompt-only simulation) | prompt-only simulation |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | 2.1.9 |
| Language of my booking module (`ts` or `js`) — the file I copied from `buggy/` | ts |

---

## 2. Task 1 — baseline, buggy code, failing tests

### 2.1 My Week 07 suite on my own code

The **real** output of your Week 07 suite, run in `week-08/app/` **before** you replace
anything. It should be green. If it is not, say why under the block.

```text

 RUN  v2.1.9 C:/se-practice/week-08/app

 ✓ src/booking.test.ts (17 tests) 7ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  18:57:39
   Duration  751ms (transform 82ms, setup 0ms, collect 75ms, tests 7ms, environment 0ms, prepare 247ms)
```

### 2.2 The same suite on the provided canBook

You copied the whole `canBook` function from `buggy/booking.ts` (or `.js`) over yours and changed
nothing else. This is the real output:

```text

 RUN  v2.1.9 C:/se-practice/week-08/app

 ❯ src/booking.test.ts (17 tests | 3 failed) 13ms
   × T01 AC4: touching after is available 9ms
     → expected false to be true // Object.is equality
   × T08 AC4: touching before is available 1ms
     → expected false to be true // Object.is equality
   × AC5: available check does not change bookings 1ms
     → expected false to be true // Object.is equality

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T01 AC4: touching after is available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:12:60
     10|
     11| test('T01 AC4: touching after is available', () => {
     12|   expect(canBook({ ...defaults(), start: 660, end: 720 })).toBe(true);
       |                                                            ^
     13| });
     14|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  src/booking.test.ts > T08 AC4: touching before is available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:40:60
     38|
     39| test('T08 AC4: touching before is available', () => {
     40|   expect(canBook({ ...defaults(), start: 570, end: 600 })).toBe(true);
       |                                                            ^
     41| });
     42|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  src/booking.test.ts > AC5: available check does not change bookings
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:70:81
     68|   const bookings = freshBookings();
     69|   const before = structuredClone(bookings);
     70|   expect(canBook({ start: 660, end: 720, now: 540, blocked: false, bookings })).toBe(true);
       |                                                                                 ^
     71|   expect(bookings).toEqual(before);
   72| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯

 Test Files  1 failed (1)
      Tests  3 failed | 14 passed (17)
   Start at  19:01:27
   Duration  554ms (transform 49ms, setup 0ms, collect 60ms, tests 13ms, environment 0ms, prepare 150ms)
```

### 2.3 One failing test per bug

Add the two regression tests from README Part 1, step 5: one named `BUG-A` and one named `BUG-B`.
Run them **on the buggy code**. Both must fail here. That is the evidence that each test can see
its bug.

```text
 RUN  v2.1.9 C:/se-practice/week-08/app

 ❯ src/booking.test.ts (19 tests | 5 failed) 16ms
   × T01 AC4: touching after is available 8ms
     → expected false to be true // Object.is equality
   × T08 AC4: touching before is available 1ms
     → expected false to be true // Object.is equality
   × AC5: available check does not change bookings 2ms
     → expected false to be true // Object.is equality
   × BUG-A AC4: request touching both bookings is available 0ms
     → expected false to be true // Object.is equality
   × BUG-B AC5: available check does not change bookings 2ms
     → expected [ { start: 720, end: 780 } ] to deeply equal []

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T01 AC4: touching after is available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:12:60
     10|
     11| test('T01 AC4: touching after is available', () => {
     12|   expect(canBook({ ...defaults(), start: 660, end: 720 })).toBe(true);
       |                                                            ^
     13| });
     14|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T08 AC4: touching before is available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:40:60
     38|
     39| test('T08 AC4: touching before is available', () => {
     40|   expect(canBook({ ...defaults(), start: 570, end: 600 })).toBe(true);
       |                                                            ^
     41| });
     42|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > AC5: available check does not change bookings
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:70:81
     68|   const bookings = freshBookings();
     69|   const before = structuredClone(bookings);
     70|   expect(canBook({ start: 660, end: 720, now: 540, blocked: false, bookings })).toBe(true);
       |                                                                                 ^
     71|   expect(bookings).toEqual(before);
     72| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > BUG-A AC4: request touching both bookings is available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:87:81
     85|     { start: 720, end: 780 },
     86|   ];
     87|   expect(canBook({ start: 660, end: 720, now: 540, blocked: false, bookings })).toBe(true);
       |                                                                                 ^
     88| });
     89|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > BUG-B AC5: available check does not change bookings
AssertionError: expected [ { start: 720, end: 780 } ] to deeply equal []

- Expected
+ Received

- Array []
+ Array [
+   Object {
+     "end": 780,
+     "start": 720,
+   },
+ ]

 ❯ src/booking.test.ts:94:20
     92|   const before = structuredClone(bookings);
     93|   expect(canBook({ start: 720, end: 780, now: 540, blocked: false, bookings })).toBe(true);
     94|   expect(bookings).toEqual(before);
       |                    ^
     95| });
     96|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 Test Files  1 failed (1)
      Tests  5 failed | 14 passed (19)
   Start at  19:04:10
   Duration  547ms (transform 46ms, setup 0ms, collect 79ms, tests 16ms, environment 0ms, prepare 96ms)
```

---

## 3. Defect log

One row per defect. At least **BUG-A and BUG-B**. "Suspected cause" is your hypothesis
**before** you ask any assistant: the line and why.

Disclosure: the assistant was asked to do the task before an independent student hypothesis was
recorded. The entries below are post-failure code inspection, not student-authored pre-AI hypotheses.

| Defect | Test ID | Input | Expected | Actual | Suspected cause (line and why) |
| --- | --- | --- | --- | --- | --- |
| BUG-A | BUG-A | Existing [600,660] and [720,780]; request [660,720] | true | false | Assistant post-failure inspection: line 23 uses `<=` and `>=`, so a shared endpoint is counted as overlap. |
| BUG-B | BUG-B | Empty bookings; request [720,780] | true and `bookings` unchanged | true, but request is appended | Assistant post-failure inspection: line 26 pushes into the caller's original array after finding availability. |

---

## 4. Tasks 2–3 — the skill

**The checks from the deck, before you zip it.** Answer each one yes / no:

| Check | yes / no |
| --- | --- |
| The file is plain UTF-8 text, named exactly `SKILL.md` (not `SKILL.md.txt`) | yes |
| The first and the closing YAML delimiter are exactly three hyphens: `---` | yes |
| `name` is lowercase with hyphens, and `description` says WHEN to use it | yes |
| I read the whole file once: no passwords, API keys or private student data | yes |

The assistant checked these items, and the student confirmed personally reviewing the file and
checking for private data.

**The contents of `skills/bug-detector.zip`.** Paste the listing (Windows: open the ZIP and copy
the paths; macOS/Linux: `unzip -l skills/bug-detector.zip`):

```text
bug-detector/.gitkeep
bug-detector/SKILL.md
```

**Installation.** Where you uploaded it, what the upload said, and whether a new chat showed the
skill as enabled. If upload was not available, write `prompt-only simulation` and say why.
Screenshot of the result: `evidence/install.png`.

<!-- Write below this line -->

No upload was available through the Copilot SDK environment, so this was a prompt-only simulation,
not an installed skill. The skill text was prefixed to the first message in a separate Copilot
session, followed by the deck's skill question and the same diagnostic input used without the skill.
The session did not show an installed-skill invocation badge, and no screenshot of the session is
available here; `evidence/install.png` was not created.

The prompt-only skill text was:

`PROMPT-ONLY SKILL SIMULATION — this is not an installed skill. Use the following skill text as your first-message instructions:`

```text
---
name: bug-detector
description: Diagnose bugs in existing code using acceptance criteria and failing tests. Use when reviewing the Smart Campus booking application.
---
# Bug Detector

## Procedure
1. Read acceptance criteria, code, and observed failure.
2. Reproduce with the smallest deterministic input.
3. Identify the likely root cause and relevant lines.
4. Separate confirmed defects from hypotheses.
5. Suggest a minimal fix, but do not edit code yet.
6. Propose a regression test and expected result.
7. Output: defect | evidence | root cause | fix | test.
```

---

## 5. Task 4 — without the skill

A **fresh chat, with no skill enabled**. Paste exactly what you sent: the deck's question, then
the same input you will use in section 6 (AC1–AC6, the failing test output, the code of
`canBook`):

```text
Find the root cause of the failed room-booking test. Propose minimal patch and regression test. Do not edit code.

Input (same in both comparison runs):

Scenario: Smart Campus room availability. Continue the Smart Campus project from Practice #06 and the tests from Practice #07.
User story: As a student, I want to check a room's availability so that I can choose a valid booking time.
Use one room, fictional bookings, fixed time, and a Boolean availability decision. No login or database.
AC1 Reject start ≥ end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Preserve clear UI feedback on desktop and mobile.

Failing test output from the provided buggy function:
FAIL src/booking.test.ts > T01 AC4: touching after is available
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false

Code of canBook from buggy/booking.ts:
export function canBook({ start, end, now, blocked, bookings }: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}): boolean {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  for (const b of bookings) {
    if (start <= b.end && end >= b.start) return false;
  }
  // keep the room's list current with the slot that was just found free
  bookings.push({ start, end });
  return true;
}
```

**The assistant's answer (wording preserved; code-block formatting flattened for this worksheet):**

```text
I’ll compare the provided function with the project implementation and test to confirm the minimal diagnosis.
- **Defect / root cause:** The overlap check treats interval endpoints as overlapping. For the failing request, `start <= b.end` is `660 <= 660`, so the function rejects a booking that only touches the existing booking’s end.
- **Minimal fix:** Use strict comparisons so endpoint-touching intervals are allowed: `if (start < b.end && end > b.start) return false;`. Also remove `bookings.push({ start, end })`: the provided AC5 test requires availability checks not to mutate booking data.
- **Regression tests:** Keep the touching-after case from T01, and verify the booking list stays unchanged:
  `const bookings = [{ start: 600, end: 660 }]; const before = structuredClone(bookings); expect(canBook({ start: 660, end: 720, now: 540, blocked: false, bookings })).toBe(true); expect(bookings).toEqual(before);`
```

---

## 6. Task 5 — with the skill

**Another fresh chat, using a prompt-only simulation (not an installed skill).** The skill text in
section 4 was prefixed to the deck's skill question and the same diagnostic input as section 5:

```text
Use the bug-detector skill to diagnose the failed room-booking test.

Input (same in both comparison runs):

Scenario: Smart Campus room availability. Continue the Smart Campus project from Practice #06 and the tests from Practice #07.
User story: As a student, I want to check a room's availability so that I can choose a valid booking time.
Use one room, fictional bookings, fixed time, and a Boolean availability decision. No login or database.
AC1 Reject start ≥ end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Preserve clear UI feedback on desktop and mobile.

Failing test output from the provided buggy function:
FAIL src/booking.test.ts > T01 AC4: touching after is available
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false

Code of canBook from buggy/booking.ts:
export function canBook({ start, end, now, blocked, bookings }: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}): boolean {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  for (const b of bookings) {
    if (start <= b.end && end >= b.start) return false;
  }
  // keep the room's list current with the slot that was just found free
  bookings.push({ start, end });
  return true;
}
```

**The assistant's answer (wording preserved; code-block formatting flattened for this worksheet):**

```text
I’ll compare the supplied failure against the buggy implementation and its focused test, then report only the defect supported by that evidence.
- **Defect:** A request touching an existing booking at an endpoint is incorrectly rejected.
- **Evidence:** In [booking.ts](/C:/se-practice/week-08/buggy/booking.ts), the request `[660, 720]` is compared with `[600, 660]`. The overlap check treats `start === b.end` as an overlap, so `canBook` returns `false`; [booking.test.ts](/C:/se-practice/week-08/app/src/booking.test.ts) expects `true`.
- **Root cause:** The overlap comparisons are inclusive, contrary to AC4’s rule that endpoint-touching bookings are allowed.
- **Minimal fix:** Use strict overlap comparisons: `start < b.end && end > b.start`.
- **Regression test:** Keep T01; `[660, 720]` after `[600, 660]` should return `true`.
```

Did the environment show that the skill was invoked? not shown

---

## 7. Comparison — judged against the actual code

Do not assume the skill did better. Judge both answers against the code and against what your
tests showed. Write a short verdict in each cell, and give a reason where they differ.

| Criterion | No skill | With skill |
| --- | --- | --- |
| Correct root cause | Found BUG-A and the `push` mutation (BUG-B) from the code. | Found BUG-A; omitted the visible `push` mutation (BUG-B). |
| Reproducible test | Correctly checks T01, but combining touch and non-mutation means BUG-A masks BUG-B. | T01 is a deterministic test for BUG-A; no BUG-B test was proposed. |
| Minimal proposed patch | Strict overlap comparisons and removing `push` are minimal; the stale comment should also be removed. | Strict comparisons are minimal for BUG-A, but the diagnosis/patch is incomplete because BUG-B is missed. |
| Unsupported claims | The actual suite has an AC5 test, but the proposed combined test cannot independently prove BUG-B. | Claims are supported by the shown test and code, but only cover BUG-A. |
| Clarity of explanation | Clear cause and patch, but combines two defects in one proposed regression test. | Concise and evidence-based, but does not distinguish the untested BUG-B mutation. |

**Which bugs did each answer find?** (BUG-A, BUG-B, both, neither)

No skill: both (BUG-A, BUG-B). With the skill: BUG-A only.

---

## 8. Task 6 — repair and regression

Review the proposed patch yourself, then make **one minimal change per bug**, one commit each.
Rerun the test that was failing, then the full suite.

### 8.1 The BUG-A patch

The change as a diff (`git diff`, or the old and the new line), then the real run:

```text
- if (start <= b.end && end >= b.start) return false;
+ if (start < b.end && end > b.start) return false;
```

Focused BUG-A run after the patch:

```text
 RUN  v2.1.9 C:/se-practice/week-08/app

 ✓ src/booking.test.ts (19 tests | 18 skipped) 3ms

 Test Files  1 passed (1)
      Tests  1 passed | 18 skipped (19)
   Start at  19:20:24
   Duration  944ms (transform 89ms, setup 0ms, collect 69ms, tests 3ms, environment 0ms, prepare 211ms)
```

Full suite after BUG-A, before BUG-B:

```text
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
```

### 8.2 The BUG-B patch and the final run

The change as a diff, then the real output of the **full** suite. Every test must pass.

```text
-  // keep the room's list current with the slot that was just found free
-  bookings.push({ start, end });
   return true;
```

The BUG-B regression failed before this patch because the available request was appended to the
empty input list. The focused test passed after the patch. Final full suite:

```text
 RUN  v2.1.9 C:/se-practice/week-08/app

 ✓ src/booking.test.ts (19 tests) 8ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  19:23:39
   Duration  1.04s (transform 64ms, setup 0ms, collect 63ms, tests 8ms, environment 0ms, prepare 182ms)
```

---

## 9. What still fails, and what AI-assisted debugging cannot do

### 9.1 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | No install/simulation screenshot was produced; the prompt-only session transcript was available, but this environment did not provide a screenshot. |

### 9.2 One limitation of AI-assisted debugging

<!-- Use something that actually happened in sections 5-8. 20 words or more. -->
The skill-guided answer missed BUG-B even though the code showed the mutation. The plain answer found it, but its combined test could not isolate it because BUG-A rejected the touching request first.

---

## 10. Conclusion (80–150 words)

<!-- Answer both, in your own words, without the assistant (3-5 sentences, as the deck asks):
     (a) Did the skill help? Show it with one row of section 7.
     (b) What did your tests actually prove - and what did they not?
     Worthless: "The skill made the AI much better at debugging."
     Worth everything: "Both answers found BUG-A from the T01 failure. Only the skill answer
     separated BUG-B as a hypothesis instead of a fact, because step 4 told it to. BUG-B was only
     visible after the BUG-A patch: the AC5 test had been failing for the wrong reason." -->

<!-- Write your conclusion below this line -->
Assistant-prepared draft for student review; this is not the student's own reflection:

The skill made the BUG-A explanation concise and well structured, as shown in the clarity row, but it did not improve diagnostic coverage: the no-skill answer found both BUG-A and the `bookings.push` mutation, while the skill-guided answer found only BUG-A. The plain answer's combined test could not isolate BUG-B because BUG-A could reject that touching request before mutation; the separate empty-list test proved the mutation independently. After changing the overlap comparison, the BUG-A test passed and the full suite exposed the remaining AC5 mutation; after removing the push, all 19 tests passed. These tests establish interval-boundary and input-mutation behavior in `canBook`, not the desktop/mobile UI requirement. The comparison was prompt-only and produced no installation screenshot.
