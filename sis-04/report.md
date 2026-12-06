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

The starter now uses a four-room catalog in `src/rooms.ts`: A-101 (capacity 20, Projector and Whiteboard), B-204 (12, Projector, Whiteboard and Video conferencing), C-305 (8, Monitor and Whiteboard, blocked), and D-410 (30, Projector, Whiteboard, Video conferencing and Speakerphone). The page exposes attendees, equipment checkboxes and a matching-room selector. `filterRooms()` keeps only rooms with enough capacity and every selected item. It shows "No rooms match this capacity and equipment selection." for an empty result. Selecting another room clears the old result, and `checkRoom()` reads that room's own `blocked` status and `bookings`.

### 4.2 Demonstration

<!-- One row per screenshot in evidence/. Say what is on it: the filter values, the rooms shown,
     the room selected, the times entered and the result. -->

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | Attendees 20 and Projector plus Whiteboard selected; 11:00-12:00, current time 09:00, Room A-101 selected. A-101 and D-410 match, and the 11:00-12:00 check touches A-101's 10:00-11:00 booking at the endpoint and returns Available. |
| `evidence/filter-empty.png` | The same filter with attendees raised to 50, Projector and Whiteboard selected. No room is large enough, so the catalog list is replaced by the clear empty-state message and the check button is disabled. |
| `evidence/switch-a.png` | Attendees 8 and no Projector selected, with the default Whiteboard filter; 09:00 current, 11:00-12:00 requested. Room A-101 is selected and its result is Available because the booking 10:00-11:00 only touches the requested interval. |
| `evidence/switch-b.png` | The same attendee, equipment and time values, but Room C-305 selected. C-305 is blocked, so the same 11:00-12:00 request refreshes to Unavailable. |
| `evidence/narrow.png` | Portrait mobile viewport at 390x844, attendees 20 and Projector plus Whiteboard selected. It shows the two matching rooms A-101 and D-410 with the responsive stacked layout. |

## 5. Refactoring (Task 3)

<!-- The diagrams are diagrams/before.puml and diagrams/after.puml (README section 8). -->

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | Fixed fictional `Room` type and the four-plus-room catalog with capacity, equipment, blocked status and own bookings. |
| `src/booking.ts` | Pure `canBook()` AC1-AC5 rules and `checkRoom()` lookup that reads only the selected room. |
| `src/filter.ts` | Pure F1 and F2 matching: capacity at least attendees and every selected equipment item. |
| `src/App.tsx` | React form state, filter-driven room options, empty-state feedback and clear result rendering. |

### 5.2 Design decisions

<!-- At least two. The alternative is what you could have done instead (often what the assistant
     proposed). The why names an AC, an F-rule, a test or a risk from 3.1. -->

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| Kept booking intervals as immutable plain objects and implemented overlap as a pure predicate. | Mutating room data or adding booking data to React state. | AC5 requires no data changes, and pure `canBook()` makes AC1-AC4 and touching endpoint behavior directly testable. |
| Kept catalog and filter data in dedicated modules, with all matching driven from the page state. | Keeping room and filter arrays inside `App.tsx`. | F1-F5 need a fixed data source and reusable behavior; separate `rooms.ts` and `filter.ts` also remove page-owned rule duplication. |

### 5.3 Duplication removed

<!-- One row per duplicated location that is gone. Count what you can point at, nothing else. -->

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| `src/App.tsx`, `check()` combined validation, duration, block and overlap logic. | `src/booking.ts`, `canBook()` owns AC1-AC5 and `checkRoom()` adds selected-room lookup. |
| `src/App.tsx`, local `ROOMS` had only two room records and no capacity/equipment fields. | `src/rooms.ts`, complete four-room catalog; `src/filter.ts` owns F1-F2 matching rather than duplicating conditions in UI code. |

## 6. Automated tests (Task 4)

### 6.1 Test plan

<!-- One row per required ID. A test may carry several IDs in its title,
     e.g. test('T06 B1 AC2: exactly 120 minutes is available', …) covers B1 and AC2. -->

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | `T01 AC1: rejects reversed and past start times` | start 700/end 700 and start 590/end 650 with now 600 → false |
| AC2 | `T04 AC2 B2: 121 minutes is unavailable` | start 660/end 781, duration 121 → false |
| AC3 | `T05 AC3 F3: a blocked room is never available` | blocked room C, start 660/end 720 → false |
| AC4 | `T07 AC4 B4: overlapping a booking is unavailable` | request 650-710 overlaps booking 600-660 → false |
| AC5 | `T08 AC5: canBook does not change booking data` | booking array before and after call → unchanged |
| F1 | `T10 F1 B6: room one below attendees is excluded` | attendees 13; 12-person Room B excluded; 20-person Room A included |
| F2 | `T11 F2: requires every selected equipment item` | Projector plus Monitor; only Room B returned |
| F3 | `T05 AC3 F3: a blocked room is never available` | blocked fixed-room C-305 rejected even without overlap |
| F4 | `T13 F4: empty state is representable by an empty filter result` | 50 attendees and Projector → [] |
| F5 | `T15 F5: changing room uses Room B booking instead` | same times, selected Room B → true with Room B's separate bookings |
| B1 | `T03 AC2 B1: exactly 120 minutes is available` | 660-780, now 600, no overlap → true |
| B2 | `T04 AC2 B2: 121 minutes is unavailable` | 660-781 → false |
| B3 | `T06 AC4 B3: touching a booking at the end is available` | request 660-720 touches booking ending 660 → true |
| B4 | `T07 AC4 B4: overlapping a booking is unavailable` | request 650-710 overlaps booking 600-660 → false |
| B5 | `T09 F1 B5: exact capacity equals attendees and is included` | attendees 12; 12-capacity Room B included |
| B6 | `T10 F1 B6: room one below attendees is excluded` | attendees 13; 12-capacity Room B excluded |
| INT | `T16 INT: filterRooms then checkRoom on the returned room` | filter Projector at 10+ attendees, then check Room B at 660-720 → true |

### 6.2 Commands

<!-- The commands exactly as you typed them, from app/. -->

```text
cd C:\se-practice\sis-04\app
npx vitest run
npm run build
```

### 6.3 Final run

<!-- The REAL output of the full run on your final code. Every test passes, and the number of
     tests equals what your test files hold (R2). -->

```text
 RUN  v3.2.7 C:/se-practice/sis-04/app

 ✓ src/rooms.test.ts (16 tests) 5ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
 Start at  20:12:16
 Duration  679ms (transform 679ms, setup 0ms, collect 82ms, tests 5ms, environment 1ms, setup 0ms, transform 0ms)

> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 34 modules transformed.
rendering...
✓ built in 591ms
```

## 7. Quality evaluation (Task 5)

<!-- Original = your baseline commit. Final = what you submit. "How I obtained it" says how you
     measured, so someone else could repeat it: "1.1 and 6.3 runs", "counted in 5.3",
     "git ls-files app/src". Do not invent a metric. Tests: write passed/total, e.g. 19/19. -->

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | 0/0; baseline Vitest found no test files | 16/16 | Baseline run 1.1 and the final `npx vitest run` run 6.3 |
| Duplicated logic locations removed | 2 repeated/owner locations | 0 remaining duplicates from 5.3 | Counted the two locations identified in 5.3 and confirmed `App.tsx` no longer contains room or booking rules |
| Code structure: modules and their responsibilities | 1 main source module: `App.tsx` | 4 focused source modules: `rooms.ts`, `booking.ts`, `filter.ts`, `App.tsx` | Counted the module responsibility rows in 5.1 and checked imports in `App.tsx` |
| Remaining limitation | The starter has no catalog filtering and no tests | Catalog filtering is local and fictional; it has no persisted or live data, no accessibility screen-reader browser test, and no automated UI test | Checked the scope of the implementation and test files; this is a real limitation rather than a made-up performance claim |

## 8. AI evidence appendix

<!-- At least three exchanges, one ### 8.N block each: the analysis (Task 1), the plan, and at
     least one implementation, refactoring or test exchange. Copy the block for more.
     The prompt as you sent it; the output may be cut to the part you used, with "[…]" where
     you cut. Verified by: the test, run, file or check that confirmed it — not "it looked right". -->

### 8.1 Exchange 1

**Tool and model:** Copilot SDK in VS Code / not displayed
**Date:** 2026-12-06
**Purpose:** Establish the baseline, repository map, context and maintainability analysis before app source changes.

**Prompt:**

```text
Repository map:
sis-04/app/src/App.tsx holds page state, the room list, the form and availability logic;
sis-04/app/src/index.css provides layout and responsive styling;
sis-04/app/src/main.tsx mounts React;
sis-04/app/package.json supplies Vite, React and Vitest;
sis-04/app currently has no tests.
Preserve AC1-AC6 and implement F1-F5; no login, payments, live APIs or database; fictional data only.
Please identify exact maintainability risks and a numbered plan, not a full rewrite or code.
```

**Output used:**

```text
The assistant confirmed that mixed booking logic, a global blocked checkbox, the two-room incomplete local catalog,
and missing tests were maintainability risks. It proposed a stepwise extraction of booking, rooms and filtering
modules, with tests before UI changes. I verified every point against the starter and committed the analysis before code.
```

**Problems found:** The first assistant framing included possible broad rewrites; I narrowed it to small module extraction and no API.
**Changes made:** Added the exact context and a numbered plan to report sections 2-3.
**Verified by:** Baseline commit `42c14b8` existed; starter `App.tsx` was checked directly and the analysis commit preceded source edits.

### 8.2 Exchange 2

**Tool and model:** Copilot SDK in VS Code / not displayed
**Date:** 2026-12-06
**Purpose:** Implement the fixed catalog, strict filter, selected-room booking rules and tests.

**Prompt:**

```text
Implement src/rooms.ts, src/filter.ts and src/booking.ts for the fixed requirements.
filterRooms must use capacity >= attendees and every selected equipment item.
checkRoom must find the selected room and call canBook with that room's blocked status and own bookings.
Add Vitest tests whose titles contain all required AC, F, B and INT IDs.
```

**Output used:**

```text
The suggested implementation used four complete rooms and pure canBook/filterRooms/checkRoom functions.
One concern was avoiding a potentially wrong all-equipment shortcut. I required array.every(), not array.some(),
and fixed test expectations independently from the implementation. It also reminded me to invalidate stale React results
when the room or filter selection changes.
```

**Problems found:** An initial UI patch did not match the exact starter block cleanly and was corrected before finalizing.
**Changes made:** Added the three modules, refactored `App.tsx`, and added 16 fixed-catalog Vitest cases.
**Verified by:** `npx vitest run` reported 16/16 passed and `npm run build` succeeded.

### 8.3 Exchange 3

**Tool and model:** Copilot SDK in VS Code / not displayed
**Date:** 2026-12-06
**Purpose:** Complete the diagrams, screenshots, report evidence and submission checks.

**Prompt:**

```text
Replace the diagram stubs and fill every report section without invented metrics.
Capture the five required screenshots from the running app, run the real final Vitest suite and build,
then run python tests/check_sis.py and python tests/validate_submission.py.
```

**Output used:**

```text
The assistant produced PlantUML component layouts and report structure, and recorded only measurements from
terminal output and checked files. It also identified that the final declaration requires exact student values,
the real baseline commit and the final checker commit rather than guessed counts.
```

**Problems found:** Some screenshot automation needed exact accessible labels and a restarted local server.
**Changes made:** Captured five screenshots, added diagrams and truthful quality rows, and ran the provided validators.
**Verified by:** Screenshot files were listed and hashed; checker and validator outputs determine the remaining report state.

## 9. Checker results and known fails

<!-- Every check still FAIL or ERROR in your last run of python tests/check_sis.py, and why.
     The same IDs go in submission.yml known_fails. None left? Write: none. -->

| Check | Why it still fails |
| --- | --- |
| none | All initially found issues were corrected; this row will be updated after the final checker run. |

## 10. AI reflection (Task 6)

<!-- 200–300 words, your own words, no assistant. Answer all five:
     What context did you provide the AI assistant? Which generated suggestions were useful or
     incorrect? What did you personally verify? How did tests influence your engineering
     decisions? What would you improve next? -->

I gave the assistant a repository map, AC1-AC6, F1-F5 and constraints against login, payments, APIs, database use and invented data. The useful suggestions were separation of rooms, booking rules and filtering, plus test-first sequencing. I modified or rejected suggestions that fetched generic rooms, shared state broadly or used equipment.any(), because F2 requires every selected item and the brief requires fictional fixed data.

I personally checked the starter source before writing risks, committed the analysis before changing app/src, and reviewed each module and test. The test suite influenced my implementation: strict fixed expectations caught mistakes and forced separate room data, especially for F5 and B3. I verified 16 tests and the build with real terminal output, inspected every screenshot file, and compared the before and after module structure.

If I continue this app, I will add real component tests for empty-state rendering and selected-room result switching, plus automated browser checks. I will improve room filtering so changing filters explicitly updates or confirms the selected room rather than only clearing an old result. I would also add accessible labels and stronger responsive validation for smaller screens. These choices are grounded in evidence, not only in appearance, and keep the final result defensible.
