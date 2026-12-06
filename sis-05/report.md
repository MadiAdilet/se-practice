# SIS #05 — Report

**Name:** Madi Adilet
**Group:** 16-19
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability — filters sample rooms and checks booking availability |
| Language and stack | TypeScript, React, Vite, Vitest, npm |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus; copied unchanged from this repository's `sis-04/app` on `origin/sis-04`; not from a Week 10 or 11 worksheet |
| Baseline commit — the project brought in unchanged (§3 of the README) | `a9e8123` |
| Assistant (tool) | Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Local Windows computer, Node.js v24.14.0, npm 11.9.0 |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html`; `project/src/main.tsx` mounts `src/App.tsx` |
| Modules | `project/src/App.tsx` UI/state; `src/booking.ts` booking rules; `src/filter.ts` capacity/equipment filtering; `src/rooms.ts` room data and types |
| Dependencies (and where they are declared) | `project/package.json`, exact resolved tree in `project/package-lock.json`; React/React DOM runtime, Vite/TypeScript/Vitest development |
| Tests | `project/src/rooms.test.ts`, Vitest unit tests |
| Build / run scripts | `npm run build` (TypeScript plus Vite); `npm run dev -- --host 127.0.0.1`; `npm test` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm ci` | run | yes | pass | Installed the lockfile's 105 packages; npm reported 5 advisories in development dependencies. |
| `npm test` | test | yes | pass | Vitest: 1 file and 16 tests passed. |
| `npm run build` | build | yes | pass | `tsc` and Vite production build completed. |
| `npm run lint` | lint | no | missing | `package.json` has no lint script. |
| `npm audit` | test | yes | fail | Baseline audit exited 1 and reported 5 advisories in development tooling; see §5/§6. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 C:/se-practice-sis05/sis-05/project

 ✓ src/rooms.test.ts (16 tests) 7ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
   Start at 21:29:11
   Duration 646ms (transform 64ms, setup 0ms, collect 64ms, tests 7ms, environment 0ms, prepare 169ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The README's setup commands point to the old `sis-04/app` location instead of `project/`. | `project/README.md` lines 6–8 say `cd sis-04/app`, `npm install`, `npm run dev`. | fact |
| 2 | Availability checks can use a room excluded by the current filters. | `project/src/App.tsx` line 25 derives `matchingRooms`, but line 60 passes all `ROOMS` to `checkRoom`; `selectedRoomIsVisible` is not checked in `check()`. | fact |
| 3 | Zero or negative attendee counts are not rejected by the filter. | `project/src/App.tsx` lines 74–79 only set the HTML `min` attribute and store `Number(value)`; `project/src/filter.ts` lines 7–8 compares capacity without validating the count. | fact |
| 4 | There is no configured lint script or CI workflow in the project. | `project/package.json` has test/build/dev scripts but no lint script; no `.github/workflows` exists under `project/`. | fact |
| 5 | The baseline dependency tree has advisories. | Baseline `npm audit` output: “5 vulnerabilities (2 moderate, 1 high, 2 critical)”; audit identifies `vitest`, `@vitest/mocker`, `tinypool` and `vite`/`esbuild`. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Booking checks reject past, reversed, overlong, blocked, and overlapping intervals. | `npm test`, existing T01–T08 in `src/rooms.test.ts`. |
| AC2 | Room filtering requires sufficient capacity and every requested equipment item. | `npm test`, T09–T13 and new R2 boundary regression test. |
| AC3 | An availability result is never computed for a room outside the current filter result. | `npm test`, new R1 regression test; review the `App.tsx` call site. |
| AC4 | Invalid attendee counts do not make rooms appear eligible. | `npm test`, new R2 regression test for zero and negative values. |
| AC5 | A clean checkout can install from the lockfile and pass tests/build. | From `project/`: `npm ci`, `npm test`, `npm run build`. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created after the unchanged baseline commit. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | No; it was not auto-loaded in the separate worktree. I supplied its relevant content in the risk-review prompt. |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

The maintainability issue is that `src/App.tsx` contains UI state and the `check()` input-to-domain
translation (lines 44–62), while also coordinating room filters and booking rules. This makes the
interaction path harder to test independently. There is only one booking policy and one UI, so the
problem is small; it does not yet justify a broader architecture change.

### 4.2 The pattern I evaluated

I evaluated **Strategy**. It could move alternative booking policies behind a common interface,
which would help if the app had multiple policies (for example, different campus schedules).
Currently every room uses the same fixed rules in `src/booking.ts`; no second policy or replaceable
algorithm exists. An Adapter has no external or incompatible API to wrap, so it does not fit.

### 4.3 My decision, before and after

**Decision:** not warranted

Adding Strategy classes now would add indirection without a second policy to select. I made no
pattern refactor. Before: `App.tsx` collects the UI values and calls `filterRooms` / `checkRoom`;
`booking.ts` and `filter.ts` hold the domain rules. After: the same small structure remains. The
separate agent-readiness fixes are tracked in §8 and are not represented as a pattern refactor.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 C:/se-practice-sis05/sis-05/project

 ✓ src/rooms.test.ts (16 tests) 8ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
   Start at 21:46:34
   Duration 630ms (transform 59ms, setup 0ms, collect 57ms, tests 8ms, environment 0ms, prepare 173ms)

> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 34 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.43 kB │ gzip:  0.29 kB
dist/assets/index-mPLfKp05.css    0.94 kB │ gzip:  0.44 kB
dist/assets/index-B_wOV1zd.js   146.24 kB │ gzip: 47.22 kB
✓ built in 652ms
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

I used this chat in read-only review mode: the prompt prohibited edits and no write/edit action was
used during the review. I supplied `App.tsx`, `booking.ts`, `filter.ts`, `rooms.ts`,
`rooms.test.ts`, `package.json`, `package-lock.json`, the README and AGENTS.md content, and the
baseline test/build/audit results. `git status --porcelain` was empty both immediately before and
after the review at commit `3d95687`.

What you sent, exactly:

```text
Review the pasted Smart Campus project files and command output only. Do not modify files, do not
propose a patch, and do not invent test results. AGENTS.md is provided as context. List candidate
risks across correctness, maintainability, security, dependency, and agent operations. For every
candidate, name the file or command that could support it, and mark speculative claims as
unverified. Context: App.tsx, booking.ts, filter.ts, rooms.ts, rooms.test.ts, package.json,
package-lock.json, README.md, AGENTS.md, baseline npm test/build output, npm audit summary.
```

The answer, pasted unedited:

```text
1. Correctness: App.tsx derives matchingRooms for the current capacity/equipment filters but calls
   checkRoom with the entire ROOMS catalog. If the selected room stops matching after a filter
   change, the old room ID can still be checked. Verify the input sequence and whether the result
   can be misleading.
2. Correctness: filter.ts compares capacity to attendees without validating that attendees is a
   positive integer. App.tsx stores Number(input.value); the HTML min attribute is not a domain
   validation rule. Verify zero, negative, and fractional values.
3. Dependency: npm audit reports five advisories in the Vite/Vitest development toolchain,
   including critical advisories. Verify the exact affected packages and the proposed upgrade path;
   do not assume an exploit is reachable in this app.
4. Agent operations: package.json has no lint command and the project has no CI workflow. Confirm
   from the scripts and file tree; this means checks are manual rather than enforced on each push.
5. Correctness: App.tsx resets the result when filters or room selection change, but the time input
   handlers do not visibly clear it. A displayed result may be stale after editing a time.
6. Security candidate (unsupported): a claim that user-provided HTML can execute in the UI is not
   supported by the shown source; check for unsafe HTML rendering or eval before treating it as a
   risk.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | A filtered-out room can still be checked using stale selection state. | correctness | Reproduced in the browser: set Attendees to 30 (only D-410 is listed), then click check before changing the underlying selection; baseline displayed “Available” for the stale A-101 state. Read `App.tsx` lines 25, 27, 60. | confirmed | Call used `ROOMS` rather than `matchingRooms`; manual sequence reproduced a misleading result. |
| 2 | Zero, negative, and fractional attendee counts are not rejected. | correctness | Read `src/filter.ts` and `src/App.tsx`; added `R2` test and ran it before the fix. | confirmed | The test failed: the filter returned all three fixture rooms instead of `[]`. |
| 3 | Dependency advisories affect the development toolchain. | dependency | Ran `npm audit` and `npm audit --json` from `project/`. | confirmed | Audit exit code 1; 5 advisories: 2 moderate, 1 high, 2 critical, including Vite and Vitest chains. `npm audit fix` requires breaking major upgrades. |
| 4 | No lint script or project CI workflow is configured. | agent operations | Read `package.json`; inspected the project tree for `.github/workflows`; ran `npm run lint` as a baseline command. | confirmed | No lint script/workflow exists; `npm run lint` reports a missing script. |
| 5 | The previous result remains displayed after a time input changes. | correctness | Read `src/App.tsx` change handlers for Current time, Start, and End, and compared them with `toggleEquipment` / `changeRoom`. | confirmed | Those time handlers do not clear `result`; not fixed in this scope and retained as R5. |
| 6 | User-controlled HTML execution through unsafe HTML rendering. | security | Searched baseline `project/src` for `dangerouslySetInnerHTML` and `eval`; inspected rendered content. | unsupported | No such code path or user-entered rich text exists in the project; the claim is not evidenced. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Filter changes leave the selected room stale → availability is checked against an ineligible room → user receives a misleading result. | `project/src/App.tsx` | Baseline browser reproduction; `matchingRooms` at line 25, `checkRoom(ROOMS, ...)` at line 60. | confirmed | 3 | 2 | 6 | Require a visible/eligible selected room and check only the filtered set. | Madi Adilet | Reproduce the baseline sequence in the browser; after fix ensure the button is disabled until a matching room is selected; run tests/build. |
| R2 | correctness | Input accepts non-positive or fractional attendee counts → filter treats invalid values as valid → room list is misleading. | `project/src/filter.ts` | Baseline code had no guard; R2 test failed for 0, -1, and 1.5. | confirmed | 3 | 2 | 6 | Validate the criterion at the filtering boundary and add a focused regression test. | Madi Adilet | Run named R2 test red before fix, then full `npm test` and build. |
| R3 | dependency | Vulnerable versions remain in the locked dev toolchain → a vulnerable test/dev dependency is exercised → developer environment could be exposed. | `project/package-lock.json` | Baseline `npm audit --json`: 5 advisories (2 moderate, 1 high, 2 critical), Vite/Vitest dependency chains. | confirmed | 1 | 3 | 3 | Human-reviewed major updates, then audit and test; not changed because audit fix requires breaking upgrades. | Madi Adilet | After an approved dependency change, review manifest/lock diff, rerun `npm audit`, tests, build. |
| R4 | agent operations | No CI runs tests/build on pushes → a regression may pass local review unnoticed → broken change can be merged. | `missing: project CI workflow` | No `.github/workflows` in the project; no CI is defined in `package.json`. | confirmed | 2 | 2 | 4 | Add a CI workflow that runs install, tests and build; require human review. | Madi Adilet | Inspect workflow and verify a push runs the expected jobs before enabling merge. |
| R5 | correctness | Time changes leave the previous result visible → user may rely on a stale availability answer → wrong booking decision. | `project/src/App.tsx` | Time input `onChange` handlers update state without clearing `result`; other handlers clear it. | confirmed | 2 | 2 | 4 | Clear the result when any time input changes; add UI-level regression coverage. | Madi Adilet | After adding a UI test harness, verify the result disappears when Current time, Start, or End changes. |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1 — score 6.** The stale selection was reproduced in the browser: with 30 attendees the visible list contained only D-410, but the baseline check returned “Available” for its stale A-101 state.
2. **R2 — score 6.** The pre-fix R2 test returned all fixture rooms for invalid attendee counts; such values are directly accepted into component state.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/package.json` has `test`; `npm test` passed 17 tests. |
| 1b | Lint or type check | yes | `npm run build` runs `tsc`; build passed. No separate lint script. |
| 1c | Build or run from a clean copy | yes | Lockfile-based `npm ci`; `npm run build` passed in the clean SIS-05 worktree. |
| 1d | Pinned dependencies | yes | `project/package-lock.json` locks the dependency tree; setup uses `npm ci`. |
| 2a | README accurate | yes | `project/README.md` commands match package scripts; test/build passed and dev server rendered the app. |
| 2b | Reproducible setup | yes | README documents Node/npm and `npm ci`; the lockfile install succeeded. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` has exact existing test/build/dev commands and the four forbidden actions. |
| 3a | CI | no | No project workflow runs checks on each push. |
| 3b | Logging an agent can read | yes | `src/App.tsx` renders input errors in an `.error` paragraph and empty state with `role="status"`. |
| 3c | Security safeguards | yes | `src/filter.ts` validates attendee input as a positive integer; this is narrow input validation, not a complete security program. |
| 3d | Review gate before merge | yes | `project/AGENTS.md` requires human review/approval and says not to merge the PR. |

### 7.2 The level and the missing evidence

**Level:** 2

**Missing evidence for the next level:**

Level 1 is 4/4 and Level 2 is 3/3. Level 3 has 3/4 rows (75%), below 80%; row 3a needs a CI
workflow that runs tests and build on every push. The security evidence at 3c is only the narrow
input validation, not automated secret scanning or dependency remediation.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

`App.tsx` now requires the selected room to remain in `matchingRooms`, checks availability only
against that filtered list, and disables the check action while the current selection is ineligible.
I kept this as a small UI change and did not add a dependency or refactor the selection model.

The test that fails before the fix (or why a test is not feasible):

```text
No automated R1 test was feasible in the existing unit-test setup: it runs Vitest in Node and has
no DOM/component test environment. I reproduced it manually in the browser before the fix:
Attendees=30 -> visible list contains only D-410 -> click "Check availability" -> baseline says
"Available" while the stale selected room is A-101. After the fix, the action is disabled until
D-410 is explicitly selected; then its own availability is checked.
```

The diff (`git diff`):

```diff
 function check() {
   setResult(null);
+  if (!selectedRoomIsVisible) {
+    setError('Select a room that matches the current filters.');
+    return;
+  }
   ...
-  setResult(checkRoom(ROOMS, roomId, {
+  setResult(checkRoom(matchingRooms, roomId, {
   ...
- <button onClick={check} disabled={matchingRooms.length === 0}>Check availability</button>
+ <button onClick={check} disabled={matchingRooms.length === 0 || !selectedRoomIsVisible}>Check availability</button>
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

`filterRooms` now rejects non-integer or less-than-one attendee values at the filtering boundary.
I did not duplicate the check only in the component; the domain function now protects every caller.
No dependency changes were made.

The test that fails before the fix (or why a test is not feasible):

```text
> smart-campus-availability@0.0.0 test
> vitest run --testNamePattern=R2

 RUN  v3.2.7 C:/se-practice-sis05/sis-05/project

 ❯ src/rooms.test.ts (17 tests | 1 failed | 16 skipped)
   × Smart Campus rules > R2: rejects non-positive and fractional attendee counts
     → expected [ …(3) ] to deeply equal []

 FAIL  src/rooms.test.ts > Smart Campus rules > R2: rejects non-positive and fractional attendee counts
AssertionError: expected [ …(3) ] to deeply equal []
Tests  1 failed | 16 skipped (17)
```

The diff (`git diff`):

```diff
 export function filterRooms(
   rooms: Room[],
   criteria: { attendees: number; equipment: string[] },
 ): Room[] {
+  if (!Number.isInteger(criteria.attendees) || criteria.attendees < 1) return [];
   return rooms.filter(...);
 }

+it('R2: rejects non-positive and fractional attendee counts', () => {
+  for (const attendees of [0, -1, 1.5]) {
+    expect(filterRooms(TEST_ROOMS, { attendees, equipment: [] })).toEqual([]);
+  }
+});
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 C:/se-practice-sis05/sis-05/project

 ✓ src/rooms.test.ts (17 tests) 7ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at 22:02:35
   Duration 639ms (transform 58ms, setup 0ms, collect 73ms, tests 7ms, environment 0ms, prepare 164ms)

> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 34 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.43 kB │ gzip: 0.29 kB
dist/assets/index-mPLfKp05.css    0.94 kB │ gzip: 0.44 kB
dist/assets/index-Dhjadx3L.js   146.36 kB │ gzip: 47.27 kB
✓ built in 681ms
```

Browser check after the fix: the button was disabled when Attendees=30 left the stale selection
ineligible; selecting D-410 enabled it and checking displayed “Available” for D-410.

Tests and checks I did not run, and why:

I did not run `npm run lint` because no lint script exists. I did not run `npm audit fix` because
the reported fixes require breaking major upgrades of Vite/Vitest; dependency changes require
human review. I did not run CI because the project has no workflow. I did not deploy or publish
the app; deployment is outside scope.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | After fix, browser prevented a check of the stale selection and only checked the selected matching room; tests/build passed. |
| R2 | 3 | 2 | 6 | 1 | 2 | 2 | The named regression test passes for 0, -1, and 1.5; full suite has 17 passing tests. |

**Remaining limitations and trade-offs:**

R3 remains confirmed: npm reports five vulnerabilities in the development toolchain, including
critical and high severity advisories. The proposed automatic repair crosses major versions, so
the dependency change needs a separate reviewed migration. R4 (no CI) and R5 (stale displayed
result after time edits) also remain. R1's manual browser check is not a persistent automated
component test; adding a DOM test environment is deferred rather than introducing tooling here.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add a regression test for clearing a displayed availability result when a time input changes. |
| Isolation (branch or worktree) | A new `sis-05-agent/time-result` branch or a dedicated Git worktree based on the submitted branch; never share the user's active worktree. |
| Allowed files | `sis-05/project/src/App.tsx`, `sis-05/project/src/rooms.test.ts` only; request approval before any other path. |
| Commands | From `project/`: `npm test`; `npm run build`; no install, deploy, push, or network command. |
| Time limit | 20 minutes; stop and report if the change requires new dependencies or broader redesign. |
| Prohibited operations | No secrets or personal data; no production deployment; no destructive command/force push; no dependency changes; no merging or editing outside allowed files. |
| Required artifacts | Short summary, reviewed diff, named regression test and its log, build result, remaining-risk note. |
| Human approval, failure and rollback | Human reviews the complete diff and test/build logs before cherry-pick or merge. On failure, agent reports the failure and leaves its isolated branch untouched; human decides whether to amend or delete the isolated worktree. No automatic rollback or push. |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

The reviewed version passes all 17 Vitest tests and the TypeScript/Vite production build. R1 and
R2, the two highest confirmed correctness risks (6 each before mitigation), are mitigated and now
score 2 each; the browser reproduction also confirms the stale room cannot be checked. The project
reaches readiness Level 2: tests, type/build checks, lockfile, README, setup and AGENTS.md are
present, but Level 3 is only 3/4 because there is no CI. I choose CONDITIONAL rather than GO
because R3 remains confirmed: the dependency audit reports five advisories, including critical
ones, and repair requires breaking major updates that have not been reviewed. R4 (no CI) and R5
(stale result after time edits) also remain. Before release, a human must approve dependency
migration and add a CI gate; no production deployment is authorized by this decision.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- This section must be written by the student in their own words. Do not submit an AI-generated
     reflection. Replace this note with 200-300 words answering all four questions. -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Evaluate Strategy/Adapter for the located App.tsx maintainability issue; at most one refactor. |
| Output I used | Strategy is only useful if multiple booking policies exist; with one fixed policy, adding it now would add indirection. |
| Problems I found in it | The idea that more policy variants might arrive is hypothetical; I treated it as a future condition, not current evidence. |
| Changes I made | Recorded “not warranted”; no pattern refactor. |
| How I verified it | Ran existing tests and the production build after the decision; all 16 baseline tests passed. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Exact read-only prompt is in §5.1; propose risks from the supplied source and command output only. |
| Output I used | Candidate issues for stale room selection, invalid attendees, dependency advisories, missing CI/lint, stale time result, and an unsupported HTML-injection claim. |
| Problems I found in it | The security claim was explicitly unsupported; the stale time-result claim was checked in App.tsx rather than assumed to be a runtime exploit. |
| Changes I made | Independently checked and labelled all six candidates; registered five supported risks and did not add the unsupported claim. |
| How I verified it | Reviewed source and package scripts, ran npm audit, reproduced R1 in the browser, and ran R2 test red before the fix. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Copilot SDK in VS Code, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Suggest minimal, testable mitigations for the confirmed room-selection and attendee-input risks; avoid dependency changes. |
| Output I used | Guard against an ineligible selected room and check the matching room set; validate attendee count at the filter boundary and add an R2 regression test. |
| Problems I found in it | A DOM-level R1 test is not available in the existing Node-only Vitest setup; I did not claim the manual browser check was an automated test. Dependency audit's suggested force upgrade was not accepted. |
| Changes I made | Implemented the two small correctness fixes and the R2 test; did not change dependencies. |
| How I verified it | Reviewed each diff, observed R2 fail before the fix, ran all 17 tests and build after, and repeated the R1 browser sequence. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L10 | The R2 mitigation is a genuine addition-only code/test diff; the shipped checker requires both removed and added lines and does not recognize this additive diff. The reviewed R2 source and test are committed, and the red/green test output is recorded in §8.2. |
| L14 | The required 200–300 word reflection is intentionally left for the student to write in their own words; the checker will report this as a known failure until replaced. |
