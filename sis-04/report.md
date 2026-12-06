# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

<!-- The ONLY file you write prose in. Keep every numbered heading (## 1. … ## 10.), every
     ### sub-heading and every **Label:** word — the checker finds your answers by them.
     Replace every "(write here)" and "(paste here)". Delete these <!-- --> comments if you like. -->

## 1. Setup and starting point

<!-- Model: the exact model with its version, as the tool shows it ("ChatGPT" is a tool, not a
     model). If the tool does not show it, write: not displayed
     Starting point: week-08 | week-07 | sis-03 | starter   (README section 3)
     Baseline commit: the commit that brings your starting point into sis-04/app/ UNCHANGED —
     git rev-parse --short HEAD right after that commit. It is your "initial version". -->

| Item | Value |
| --- | --- |
| Assistant (tool) | Copilot SDK in VS Code |
| Assistant model | not displayed |
| Starting point | starter |
| Baseline commit | `42c14b8` |
| Language (ts or js) | ts |
| Vitest version | 3.2.7 |
| Where I ran the tests | Windows, local terminal, `C:\se-practice\sis-04\app` |

### 1.1 Baseline run

<!-- Before you change anything: run the tests of your starting point inside app/ and paste the
     REAL output. No tests yet (starter, sis-03)? Paste the run anyway: Vitest prints
     "No test files found". That is your honest "original" number, 0/0. -->

```text
RUN  v3.2.7 C:/se-practice/sis-04/app

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/dist/**, **/cypress/**, **/.{idea,git,cache,output,temp}/**, **/{karma,rollup,vitest,jest,ava,babel,nyc,cypress,tsup,build,eslint,prettier}.config.*
```

## 2. Context for the assistant

### 2.1 Repository map

<!-- The concise map you gave the assistant: the files that matter and one line each on what
     they do. A tree is fine:  src/App.tsx — the page, holds the rooms and the form … -->

```text
sis-04/
  starter/ — read-only provided starting project.
  app/ — the copied starter project that becomes the final React application.
  app/src/App.tsx — page, form state, room selection, availability result and the starter availability logic.
  app/src/index.css — page and responsive styling.
  app/src/main.tsx — React entry point.
  app/package.json — Vite, React and Vitest dependencies and scripts.
  app/src/rooms.ts — planned fixed Room catalog and Room type.
  app/src/filter.ts — planned capacity and equipment filtering.
  app/src/booking.ts — planned AC1-AC5 booking rules and selected-room check.
  sis-04/tests/check_sis.py — provided structural and quality checker.
  sis-04/tests/validate_submission.py — provided submission declaration validator.
  sis-04/evidence/ — required screenshots.
  sis-04/diagrams/ — before and after PlantUML diagrams.
```

### 2.2 The context message as sent

<!-- The whole first message of your analysis chat: the map, AC1–AC6, F1–F5 and the constraints
     (no login, payments, live APIs or database; fictional data only). Unedited. -->

```text
Repository map:
sis-04/app/src/App.tsx holds page state, the room list, the form and availability logic;
sis-04/app/src/index.css provides layout and responsive styling;
sis-04/app/src/main.tsx mounts React;
sis-04/app/package.json supplies Vite, React and Vitest;
sis-04/app currently has no tests.

Context and constraints:
Preserve AC1: reject a start at or after the end and requests in the past.
Preserve AC2: reject durations over 120 minutes.
Preserve AC3: reject a blocked room.
Preserve AC4: reject overlapping bookings but allow touching endpoints.
Preserve AC5: return Available or Unavailable without changing booking data.
Preserve AC6: keep clear, responsive feedback on desktop and mobile.

Add F1: capacity is at least the requested attendee count.
Add F2: every selected equipment item must be present in the room.
Add F3: a blocked room is never available.
Add F4: show a clear empty state when no room matches.
Add F5: changing the selected room refreshes the result using that room's own bookings.

Keep no login, payments, live APIs or database. Use only fictional catalog data.
Please identify maintainability risks with exact file/function references and evidence,
then give a numbered plan of small safe steps. Do not rewrite the app or change requirements,
and do not write implementation code yet.
```

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

<!-- At least three, found in YOUR starting code. "Where" names a file or a function(),
     e.g. src/App.tsx, check(). Evidence is what you saw, not what the assistant said.
     Priority: High / Medium / Low. -->

| # | Risk | Where (file / function) | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | Room identity and availability rules are mixed into the page | `src/App.tsx`, `check()` | The availability logic, room lookup and UI state are all in `check()` and `App`; the room records are local module constants. | High |
| 2 | The blocked control is global rather than room data | `src/App.tsx`, `blocked` state | A manual checkbox sets availability for whichever room is selected, so it is not the fixed blocked status required by F3. | High |
| 3 | The catalog is limited and lacks required fields | `src/App.tsx`, `ROOMS` | The local catalog has only two rooms and each has no capacity or equipment fields, so F1 and F2 cannot be implemented correctly. | High |
| 4 | Time parsing and availability decisions are not reusable or isolated | `src/App.tsx`, `toMinutes()` and `check()` | `check()` combines input validation, past-time/duration checks, blocking and booking overlap, while `toMinutes()` is local to the page. | Medium |
| 5 | Existing and added rules have no automated tests | `app/package.json`, `app/src/App.tsx` | The baseline Vitest run found no test files, so AC1-AC5 and any future F1-F5 behavior are not regression-checked. | High |

### 3.2 Improvement plan — before editing

<!-- Numbered, in the order you will do it, smallest safe step first. Written BEFORE you change
     code: the commit that adds this section comes before the commit that changes app/src. -->

1. Add Vitest coverage for the fixed catalog and extracted AC1-AC5 rules before changing the page.
2. Create `src/booking.ts` with `canBook()` and `checkRoom()` while preserving endpoint-touching and immutable booking data.
3. Create `src/rooms.ts` with at least four complete fictional rooms.
4. Create `src/filter.ts` and implement both F1 and F2 with strict all-equipment matching.
5. Refactor `App.tsx` to import modules and add filters, empty state and room-change result invalidation.
6. Add the remaining boundary and integration tests, then run the full suite and build.
7. Update diagrams, screenshots and the measured report evidence.

### 3.3 One AI suggestion I rejected or modified

| Suggestion (as the assistant made it) | Decision | Why — with the AC, F-rule, test or file behind it |
| --- | --- | --- |
| Replace the Room catalog with generic room names fetched from a mock API and use a client-side context to share selected-room state. | Modified | This was rejected for the architecture and scope: AC6 and F4 require a local responsive page, F3-F5 require fixed fictional room data and its own bookings, and the brief explicitly forbids live APIs or a database. I retained fixed data in `src/rooms.ts` and React state only in `App.tsx`. |

## 4. Feature extension (Task 2)

### 4.1 What I added

<!-- Short: the catalog (how many rooms, which equipment), how the filter is chosen on the page,
     what the empty state says, what happens to an old result when the room changes. -->

(write here)

### 4.2 Demonstration

<!-- One row per screenshot in evidence/. Say what is on it: the filter values, the rooms shown,
     the room selected, the times entered and the result. -->

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | (write here) |
| `evidence/filter-empty.png` | (write here) |
| `evidence/switch-a.png` | (write here) |
| `evidence/switch-b.png` | (write here) |
| `evidence/narrow.png` | (write here) |

## 5. Refactoring (Task 3)

<!-- The diagrams are diagrams/before.puml and diagrams/after.puml (README section 8). -->

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | (write here) |
| `src/booking.ts` | (write here) |
| `src/filter.ts` | (write here) |
| (write here) | (write here) |

### 5.2 Design decisions

<!-- At least two. The alternative is what you could have done instead (often what the assistant
     proposed). The why names an AC, an F-rule, a test or a risk from 3.1. -->

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| (write here) | (write here) | (write here) |
| (write here) | (write here) | (write here) |

### 5.3 Duplication removed

<!-- One row per duplicated location that is gone. Count what you can point at, nothing else. -->

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| (write here) | (write here) |

## 6. Automated tests (Task 4)

### 6.1 Test plan

<!-- One row per required ID. A test may carry several IDs in its title,
     e.g. test('T06 B1 AC2: exactly 120 minutes is available', …) covers B1 and AC2. -->

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | (write here) | (write here) |
| AC2 | (write here) | (write here) |
| AC3 | (write here) | (write here) |
| AC4 | (write here) | (write here) |
| AC5 | (write here) | (write here) |
| F1 | (write here) | (write here) |
| F2 | (write here) | (write here) |
| F3 | (write here) | (write here) |
| F4 | (write here) | (write here) |
| F5 | (write here) | (write here) |
| B1 | (write here) | (write here) |
| B2 | (write here) | (write here) |
| B3 | (write here) | (write here) |
| B4 | (write here) | (write here) |
| B5 | (write here) | (write here) |
| B6 | (write here) | (write here) |
| INT | (write here) | (write here) |

### 6.2 Commands

<!-- The commands exactly as you typed them, from app/. -->

```text
(paste here)
```

### 6.3 Final run

<!-- The REAL output of the full run on your final code. Every test passes, and the number of
     tests equals what your test files hold (R2). -->

```text
(paste here)
```

## 7. Quality evaluation (Task 5)

<!-- Original = your baseline commit. Final = what you submit. "How I obtained it" says how you
     measured, so someone else could repeat it: "1.1 and 6.3 runs", "counted in 5.3",
     "git ls-files app/src". Do not invent a metric. Tests: write passed/total, e.g. 19/19. -->

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | (write here) | (write here) | (write here) |
| Duplicated logic locations removed | (write here) | (write here) | (write here) |
| Code structure: modules and their responsibilities | (write here) | (write here) | (write here) |
| Remaining limitation | (write here) | (write here) | (write here) |

## 8. AI evidence appendix

<!-- At least three exchanges, one ### 8.N block each: the analysis (Task 1), the plan, and at
     least one implementation, refactoring or test exchange. Copy the block for more.
     The prompt as you sent it; the output may be cut to the part you used, with "[…]" where
     you cut. Verified by: the test, run, file or check that confirmed it — not "it looked right". -->

### 8.1 Exchange 1

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

### 8.2 Exchange 2

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

### 8.3 Exchange 3

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

## 9. Checker results and known fails

<!-- Every check still FAIL or ERROR in your last run of python tests/check_sis.py, and why.
     The same IDs go in submission.yml known_fails. None left? Write: none. -->

| Check | Why it still fails |
| --- | --- |
| (write here) | (write here) |

## 10. AI reflection (Task 6)

<!-- 200–300 words, your own words, no assistant. Answer all five:
     What context did you provide the AI assistant? Which generated suggestions were useful or
     incorrect? What did you personally verify? How did tests influence your engineering
     decisions? What would you improve next? -->

(write here)
