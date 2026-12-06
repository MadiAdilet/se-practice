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

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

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

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
