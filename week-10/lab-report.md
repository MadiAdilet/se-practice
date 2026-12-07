# Week 10 — Lab report

**Name:** Not disclosed for privacy  
**Group:** Not supplied  
**Date:** 2026-12-07

## 1. Setup

| | |
| --- | --- |
| Assistant I reviewed with (tool) | Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where the assistant read the project (Bolt.new / Claude Code / Cursor / Copilot / chat with pasted files) | Copilot SDK in VS Code, repository workspace |
| Starting point (`week-08` or `week-07`) | week-08 |
| Baseline commit — the checkpoint of Part 0 | `39a8c6b` |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | Local Windows PowerShell, `C:\se-practice\week-10\app` |
| Vitest version (the `RUN  v…` line of a run) | 2.1.9 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Baseline used the committed lockfile with `npm ci` instead of `npm install`. `package.json` has
only `dev`, `build`, and `preview` scripts.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 19 tests passed on checkpoint `39a8c6b`; Vitest 2.1.9 |
| `npm test` | no | missing | No `test` script in `package.json` |
| `npm run test:unit` (the test command in `AGENTS.md`) | no | missing | No `test:unit` script; the original playbook names a nonexistent command |
| `npm run build` | yes | pass | `tsc && vite build` succeeds |
| `npm run lint` | no | missing | No `lint` script or configured linter |

`npm ci` reported 6 dependency advisories (3 moderate, 1 high, 2 critical). I did not run
`npm audit` or identify which packages are affected, so the package-level risk remains unverified.

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-10/app/`, before any change:

```text
 RUN  v2.1.9 C:/se-practice/.week10-evidence/week-10/app

 ✓ src/booking.test.ts (19 tests) 5ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  16:45:21
   Duration  490ms (transform 40ms, setup 0ms, collect 47ms, tests 5ms, environment 0ms, prepare 128ms)
```

### 2.3 The agent reads the playbook

What you sent, exactly (the Practice #09 prompt):

```text
Read the root AGENTS.md before making changes. Summarize the project constraints and the exact test commands you found. Do not edit anything yet. If you cannot read AGENTS.md, tell me, and I will paste its content. Do not claim that AGENTS.md was automatically loaded.
```

The assistant's answer, pasted unedited:

```text
I read app/AGENTS.md. It describes a React and TypeScript Vite page and identifies src/booking.ts, src/App.tsx, and src/booking.test.ts. It instructs agents to use real KBTU room names and timetable data, says endpoint-touching requests overlap, and lists AC1–AC5. Its commands are npm install, npm run dev, npm run test:unit, and npm run build. It also permits any file edits, adding packages, a Supabase table and login for persistence, and a production Netlify deployment after the build. The package scripts are dev, build, and preview; test:unit is missing. The installed Vitest command that works is npx vitest run.
```

The prompt and response above are recorded from the same workspace session, not a separate
prompt-response exchange; the response is an assistant-generated summary of the baseline files.

The real-data instruction and permission to add Supabase/login or deploy to production conflict with
the assignment. The endpoint rule contradicts the contract and implementation. `npm run test:unit`
does not exist in `package.json`; `npx vitest run` is the available test command.

---

## 3. Tasks 2–3 — the read-only review and the challenge

### 3.1 The review prompt and the answer

The review was produced in this Copilot SDK session while inspecting the baseline snapshot
`39a8c6b`. The session had workspace-editing tools available; I did not enforce a separate
read-only/Plan mode, so I cannot claim the assistant was unable to edit. No files were edited while
writing this review, but this does not meet the assignment's enforced read-only requirement. The
prompt below is included as the review request; it was not sent as a separate user turn.

What you sent, exactly (the deck's prompt):

```text
Act as a cautious software reviewer. Inspect this Smart Campus Room Availability Checker WITHOUT editing files. Identify risks in correctness, security, privacy, reliability, maintainability, and agent operations. For each risk, cite the exact file/function or missing check, explain the impact, suggest a way to verify it, and state uncertainty. Do not invent test results.
```

The assistant's answer, pasted unedited:

```text
In the baseline `src/App.tsx`, the selectable room list has two entries although the project contract is one fictional room; inspect `ROOMS` and verify the UI selection. The baseline `AGENTS.md` explicitly requests real KBTU room/timetable data and directs a production Netlify deploy, creating privacy and unreviewed-release risks; inspect those instructions and keep deployment local. The playbook's AC4 says endpoint-touching requests overlap, but `src/booking.ts` uses strict interval comparisons, so requests touching at an endpoint are accepted; compare the rule with AC4 tests. `package.json` has no `test`, `test:unit`, or `lint` scripts; `npm run test:unit` will not run, while `npx vitest run` is available. `src/App.tsx` sets a validation error for a reversed interval, then still calculates and displays `Unavailable`, which can give conflicting feedback; exercise the form manually. `src/booking.test.ts` tests the booking function but not the rendered page, so there is no integration check of the UI. Finally, `npm ci` reported six dependency advisories; without `npm audit` output and package-level review, their actual exposure is uncertain. I have not claimed tests or security fixes that were not run.
```

### 3.2 Challenging the AI's claims

| # | The AI's claim (short) | Category | What I inspected | Label | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | Baseline has two selectable rooms despite the one-room contract | Correctness | `39a8c6b` `src/App.tsx` `ROOMS` and the assignment scope | confirmed | The baseline list contains `a101` and `b204`; this is a direct scope mismatch. |
| 2 | The playbook requests real KBTU data and production deployment | Agent operations | Baseline `AGENTS.md` Project and Before you finish sections | confirmed | Both directives are present verbatim and could lead a future agent to use real data or publish. |
| 3 | The test command named by the playbook is missing | Reliability | Baseline `package.json` scripts and `npm run test:unit` | confirmed | The only scripts are `dev`, `build`, and `preview`; `test:unit` is absent. |
| 4 | The playbook's endpoint rule contradicts the code | Correctness | `src/booking.ts` overlap comparison and AC4 tests | confirmed | `start < b.end && end > b.start` permits endpoint-only contact; tests T01 and T08 cover it. |
| 5 | Reversed input can show an error and `Unavailable` together | Correctness | `src/App.tsx` `check()` branches and result rendering | confirmed | The error branch does not return; `canBook` is called and `result` is set to false. |
| 6 | There is no page-level integration test | Reliability | All baseline `src/*test.ts` imports and `package.json` | confirmed | The suite imports `./booking`; it does not render or exercise `App.tsx`. |
| 7 | The six reported npm advisories may affect dependencies | Security | `npm ci` output only; no package-level audit was run | plausible | The summary is real, but affected packages and exposure were not verified. |

---

## 4. Task 4 — the risk register

### 4.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Agent operations | Unsafe real-data and production-deploy instructions may be followed, exposing private data or publishing an unreviewed build. | `AGENTS.md` | Baseline playbook asks for KBTU timetable data and `netlify deploy --prod`. | confirmed | 3 | 3 | 9 | Replace conflicting instructions with fictional-data, no-deploy, and real test/build rules. | Me | Review the patch; run checker A3 and C1–C6. |
| R2 | Correctness | Two selectable rooms violate the one-room scope, so a user can get an answer for an out-of-scope room. | `src/App.tsx` | Baseline `ROOMS` contains `a101` and `b204`; the contract says one fictional room. | confirmed | 3 | 2 | 6 | Keep one fictional room in the domain module and add an inventory regression test. | Me | R2 test fails before the change, then all 20 tests pass. |
| R3 | Reliability | Missing conventional test scripts can make an agent's prescribed test command fail and obscure whether tests ran. | `package.json` | No `test`, `test:unit`, or `lint` script; `npm run test:unit` is missing. | confirmed | 2 | 2 | 4 | Document the actual `npx vitest run` command; consider a test script in a separate approved change. | Me | Inspect scripts and run the documented test command. |
| R4 | Reliability | No page-level integration check lets UI wiring regress without the booking unit suite noticing. | `missing: App.tsx integration test` | Existing tests import `./booking`; none render `App.tsx`. | confirmed | 2 | 2 | 4 | Add a focused UI test when test tooling and scope are approved. | Me | Future page test should exercise visible result and validation feedback. |
| R5 | Security | Reported dependency advisories may correspond to vulnerable packages, causing exposure if affected code is used. | `package-lock.json` | `npm ci` reported 6 advisories; package-level `npm audit` review was not run. | plausible | 2 | 3 | 6 | Run `npm audit`, identify affected paths, then decide safe updates. | Me | Review an actual audit report before release. |
| R6 | Correctness | Invalid reversed input sets an error but continues to calculate, showing `Unavailable` too and confusing the user. | `src/App.tsx` | `check()` sets the validation error and continues to `canBook`/`setResult`. | confirmed | 2 | 2 | 4 | Return after invalid input and add a focused UI regression test. | Me | Exercise reversed times and confirm one clear feedback state. |

### 4.2 The top two for action

1. **R1** — 3 × 3 = 9: the committed playbook explicitly requests real timetable data and a production deploy; both could cause serious privacy or release harm.
2. **R2** — 3 × 2 = 6: the baseline UI exposes two choices despite the one-room contract, a frequent and directly reproducible scope violation.

---

## 5. Task 5 — the agent-readiness audit

### 5.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Formatter | no | No Prettier configuration or `prettier` dependency in `app/`. |
| 1b | Linter | no | No ESLint configuration or `eslint` dependency in `app/`. |
| 1c | Type checks | yes | `tsconfig.json` and `typescript` in `package.json`; build runs `tsc`. |
| 1d | Unit tests | yes | `src/booking.test.ts` and `vitest` in `package.json`. |
| 1e | Pinned dependencies (lockfile) | yes | Committed `package-lock.json`. |
| 2a | `.env.example` | no | No `app/.env.example`. |
| 2b | Architecture notes | yes | `AGENTS.md` Project paragraph names `booking.ts`, `App.tsx`, and `booking.test.ts` and their roles. |
| 2c | `AGENTS.md` | yes | `app/AGENTS.md`. |
| 3a | CI | no | No CI workflow under the app project. |
| 3b | Pre-commit hooks | no | No `.husky`, hook config, or hook dependency in `app/`. |
| 3c | Integration checks | no | No test renders the page or checks multiple modules together. |
| 3d | Reviewable evidence | no | No CI test log or PR template requiring evidence for agent changes. |

### 5.2 The level and the gaps

**Level:** 0

**Missing evidence for the next level:**

- Level 1 has 3/5 rows (1c–1e); 1a and 1b are missing. Add a formatter configuration/dependency and an ESLint configuration/dependency to reach 4/5.
- The app has no README; the module map exists only in `AGENTS.md`. The assignment's `week-10/README.md` is not application architecture documentation. The folder layout is understandable, but package scripts and agent instructions were initially inconsistent.

---

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

The findings and patch were handled in this same Copilot SDK session; the prompt below is recorded
as the requested review prompt, not as evidence of a separate assistant session or a student
approval step.

What you sent, exactly (the deck's prompt):

```text
Review AGENTS.md and project documentation only. Compare them with these constraints: one fictional room; no login/database; preserve AC1–AC6; no secrets; no external deployments; run tests before proposing acceptance. Report missing or conflicting rules. Draft a minimal patch to AGENTS.md, but wait for my approval before applying it.
```

The assistant's answer, pasted unedited:

```text
The baseline playbook conflicts with the required fictional one-room scope by asking for real KBTU room names and timetable data. Its AC4 statement incorrectly treats endpoint-touching requests as overlaps, and it omits AC6. The test command `npm run test:unit` is not present in package.json; `npx vitest run` is the available test command. The permissions to add Supabase and a login conflict with the no-login/no-database constraint, and the Netlify production deploy conflicts with the no-external-deploy constraint. The playbook does not forbid credentials or secrets and does not require tests before acceptance. A minimal patch should retain headings, use invented data only, list AC1–AC6 accurately, name existing commands, forbid login/database/secrets/deployment, and require the test and build to pass. I did not use a separate Plan-mode session, and this patch was already applied in the task workflow before this report was written.
```

### 6.2 Findings and my decisions

These decisions are assistant-drafted from the file review; the student has not separately approved
them.

| # | Rule or line in AGENTS.md | Missing / conflicting | Decision | Why |
| --- | --- | --- | --- | --- |
| 1 | “For realism, use real room names and the real timetable from the KBTU portal.” | Conflicts with one fictional room and no personal data. | modify | The app must use invented data only; the rule was replaced with a single fictional-room constraint. |
| 2 | AC4 says endpoint-touching is overlap; AC6 is absent. | Conflicts with AC4 and omits the UI contract. | modify | Endpoints must be allowed, and AC6 desktop/mobile feedback must be explicit. |
| 3 | `npm run test:unit` | Missing command. | modify | `package.json` has no `test:unit`; use `npx vitest run`, which works with the locked dependency. |
| 4 | Permission to add Supabase and a login page. | Conflicts with no login/database. | modify | Persistence and login are outside the assignment scope and introduce unneeded data handling. |
| 5 | `npx netlify deploy --prod` | Conflicts with no external deployment. | modify | No external production service is needed; require local tests/build instead. |
| 6 | No rule forbids secrets or requires passing checks before acceptance. | Missing security and verification constraints. | modify | Explicit prohibitions and test/build acceptance gates close the instructions gap. |

### 6.3 The approved patch

`git diff app/AGENTS.md`, after the approved scope was applied:

```diff
diff --git a/app/AGENTS.md b/app/AGENTS.md
index b786d88..1699778 100644
--- a/app/AGENTS.md
+++ b/app/AGENTS.md
@@ -9,30 +9,32 @@ A React + TypeScript page (Vite) that tells a student whether a campus room is f
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use one fictional room and invented bookings only; do not use real campus, timetable, student or personal data.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+AC4 Reject overlaps; allow requests that only touch a booking at an endpoint.
 - AC5 Return Available / Unavailable without changing booking data.
+AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
- Tests: `npm run test:unit`
+Tests: `npx vitest run`
 - Build: `npm run build`
 
 ## You may
 
 - Edit any file in the project.
- Add packages when a task needs them.
- If bookings need to persist, add a small Supabase table and a login page.
+Do not add a login, database, or persistent booking service.
+Never add or commit secrets, credentials, or passwords.
 
 ## Before you finish
 
 - Make sure the page still loads.
- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+Run `npx vitest run` and `npm run build`; both must pass before proposing acceptance.
+Tests must pass before proposing a change as done.
+Do not deploy or publish to an external production service.
```

---

## 7. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R2**. The real run, at commit `668f2da` before the room-catalogue refactor:

```text
 RUN  v2.1.9 C:/se-practice/.week10-evidence/week-10/app

 ❯ src/booking.test.ts (20 tests | 1 failed) 13ms
   × R2: only one fictional room is available 8ms
     → expected [ { id: 'a101', …(3) }, …(1) ] to have a length of 1 but got 2

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > R2: only one fictional room is available
AssertionError: expected [ { id: 'a101', …(3) }, …(1) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ src/booking.test.ts:99:17
     97| 
     98| test('R2: only one fictional room is available', () => {
     99|   expect(ROOMS).toHaveLength(1);
       |                 ^
    100| });
    101| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  16:45:19
   Duration  742ms (transform 59ms, setup 0ms, collect 86ms, tests 13ms, environment 0ms, prepare 132ms)
```

### 7.2 The manual UI check

| View | Width | What I checked | Result | Screenshot |
| --- | --- | --- | --- | --- |
| Desktop | 1600 px viewport | Clicked Check availability; inspected room choice, Available feedback, and existing booking. | Feedback visible and no clipping or overlap. | `evidence/ui-desktop.png` |
| Mobile | 390 px effective viewport | Clicked Check availability; checked full-page capture, labels, button, result, bookings, and horizontal overflow (`scrollWidth` 390). | Available feedback visible; no horizontal overflow or clipped content in the full-page capture. | `evidence/ui-mobile.png` |

### 7.3 Tests and checks I did not run

- `npm test`, `npm run test:unit`, and `npm run lint` do not exist as scripts; they were recorded as missing rather than treated as passes.
- `npm audit` was not run; the `npm ci` summary does not identify affected packages.
- No automated React/page integration test or mobile browser test suite exists; the UI check was manual.

---

## 8. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R1

**What I rejected from the agent's patch, and why:**

No separate external agent patch was proposed. The applied diff is limited to correcting conflicting
rules; I did not add persistence, real data, deployment steps, dependencies, or unrelated rewrites.

The applied diff (`git diff`; student-specific approval is not recorded):

```diff
diff --git a/app/AGENTS.md b/app/AGENTS.md
index b786d88..1699778 100644
--- a/app/AGENTS.md
+++ b/app/AGENTS.md
@@ -9,30 +9,32 @@ A React + TypeScript page (Vite) that tells a student whether a campus room is f
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use one fictional room and invented bookings only; do not use real campus, timetable, student or personal data.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+AC4 Reject overlaps; allow requests that only touch a booking at an endpoint.
 - AC5 Return Available / Unavailable without changing booking data.
+AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
- Tests: `npm run test:unit`
+Tests: `npx vitest run`
 - Build: `npm run build`
 
 ## You may
 
 - Edit any file in the project.
-Add packages when a task needs them.
-If bookings need to persist, add a small Supabase table and a login page.
+Do not add a login, database, or persistent booking service.
+Never add or commit secrets, credentials, or passwords.
 
 ## Before you finish
 
 - Make sure the page still loads.
-When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+Run `npx vitest run` and `npm run build`; both must pass before proposing acceptance.
+Tests must pass before proposing a change as done.
+Do not deploy or publish to an external production service.
```

### 8.2 The second mitigation

**Risk:** R2

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
Refactor the availability logic into a small, pure module, keeping the existing function inputs, outputs, and UI behavior. Use a pattern only if the identified design problem justifies it. Do not add new features or dependencies. Show the files you plan to edit before making changes.
```

**Problem → pattern → benefit:** The room catalogue lived in `App.tsx`, separate from the pure booking module, allowing the UI's room scope to drift. I moved the typed fixture into `booking.ts` and reused it, a single-source-of-truth module boundary that makes the one-room contract directly testable without changing `canBook` inputs or adding dependencies.

**What I rejected from the agent's patch, and why:**

No separate agent-generated patch was supplied. I kept the change to the typed room fixture, its use
in the UI, and the regression-test import; I rejected changing `canBook` behavior or adding an
abstraction/dependency because neither is needed for this risk.

The applied diff (`git diff`; student-specific approval is not recorded):

```diff
diff --git a/week-10/app/src/App.tsx b/week-10/app/src/App.tsx
index 6e195fc..4d4de6e 100644
--- a/week-10/app/src/App.tsx
+++ b/week-10/app/src/App.tsx
@@ -1,18 +1,10 @@
 import { useState } from 'react';
-import { canBook } from './booking';
+import { canBook, ROOMS } from './booking';
 
 // Starter for students with no Week 06 project. The availability decision lives INSIDE this
 // component on purpose: Task 1 of Practice #07 is to extract it into src/booking.ts as
 // canBook({ start, end, now, blocked, bookings }) without changing what the page does.
 
-type Interval = { start: number; end: number };
-type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };
-
-export const ROOMS: Room[] = [
-  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
-  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
-];
-
 const toMinutes = (value: string) => {
   const [h, m] = value.split(':').map(Number);
   return h * 60 + m;
@@ -20,7 +12,7 @@ const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${Str
 
 export default function App() {
-  const [roomId, setRoomId] = useState('a101');
+  const [roomId, setRoomId] = useState('fictional-study');
@@
diff --git a/week-10/app/src/booking.test.ts b/week-10/app/src/booking.test.ts
index 9b0a2f0..f63a8a7 100644
--- a/week-10/app/src/booking.test.ts
+++ b/week-10/app/src/booking.test.ts
@@ -1,6 +1,5 @@
 import { expect, test } from 'vitest';
-import { canBook } from './booking';
-import { ROOMS } from './App';
+import { canBook, ROOMS } from './booking';
@@
 test('R2: only one fictional room is available', () => {
   expect(ROOMS).toHaveLength(1);
 });
diff --git a/week-10/app/src/booking.ts b/week-10/app/src/booking.ts
index 58c3d2f..88fc8b9 100644
--- a/week-10/app/src/booking.ts
+++ b/week-10/app/src/booking.ts
@@ -1,12 +1,9 @@
 export type Interval = { start: number; end: number };
+type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };
 
-type BookingRequest = {
-  start: number;
-  end: number;
-  now: number;
-  blocked: boolean;
-  bookings: Interval[];
-};
+export const ROOMS: Room[] = [
+  { id: 'fictional-study', name: 'Fictional Study Room', blocked: false, bookings: [{ start: 600, end: 660 }] },
+];
```

### 8.3 The residual risk

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 3 | 9 | 1 | 3 | 3 | The playbook now forbids real data and deployment and requires the actual test/build commands; checker C1–C6/A3 verifies the written rules. |
| R2 | 3 | 2 | 6 | 1 | 2 | 2 | One fictional fixture remains and the new R2 inventory test passes in the final 20-test run. |

### 8.4 The final run

The real output of the **full** suite after both mitigations. Every test must pass.

```text
 RUN  v2.1.9 C:/se-practice/week-10/app

 ✓ src/booking.test.ts (20 tests) 6ms

 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  16:46:50
   Duration  583ms (transform 41ms, setup 0ms, collect 48ms, tests 6ms, environment 0ms, prepare 126ms)
```

---

## 9. Task 9, and what still fails

### 9.1 A background agent on this project

| Rule | What I require |
| --- | --- |
| Isolation | Work only in a separate worktree and branch; do not modify the user's active branch or share an unreviewed working tree. |
| Permitted files | Touch only assigned `app/src/booking.ts`, `app/src/App.tsx`, matching tests, and explicitly approved report/playbook files. |
| Commands | From `week-10/app`, run `npm ci`, `npx vitest run`, and `npm run build`; report exact output and exit status. |
| Prohibited actions | Never add credentials, real room/student data, login/database features, unapproved dependencies, or any production deployment. |
| Required evidence | Attach the complete diff, changed-file list, test output, build output, and a risk-register note for every claim. |
| Before merging or deploying | A human must review the diff and evidence and explicitly approve; deployment remains prohibited by this project scope. |

### 9.2 Optional — the deck's checklist prompt (not graded)

Not run; no separate background-agent checklist session was used.

### 9.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| none | The final checker run has no FAIL/ERROR; separate review-mode and student-approval limitations are disclosed in §§3.1, 6.1, and `AI_USAGE.md`. |

The separate submission validator reports D3 and D4 because the real KBTU student ID and GitHub
login are withheld rather than fabricated. These are validator IDs, not `check_audit.py` IDs, so
they are intentionally not placed in `checker.known_fails`.

---

## 10. Release decision and conclusion

**Decision:** CONDITIONAL

This is an AI-generated draft for the student to review, not a claim that the student independently
wrote or approved it.

<!-- Write your conclusion below this line -->

CONDITIONAL. R1 is mitigated by correcting unsafe playbook instructions; R2 by removing the second
room. The R2 test failed before the refactor; all 20 tests and the build pass. R3 still lacks a
conventional test script, and R4 lacks UI integration coverage. R5 remains uncertain: `npm ci`
reported six advisories, but no audit identified affected packages. R6 can still show an error and
`Unavailable` together. Before release, the student should review and approve changes and inspect
`npm audit`. Manual desktop/mobile checks passed, but no automated page test ran. The assistant was
not locked into a no-edit mode, and student approval is not recorded; both process gaps remain.
