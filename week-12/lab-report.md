# Week 12 — Lab report

**Name:** Madi Adilet
**Group:** unspecified
**Date:** 2026-12-11

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 7e4a6ac |
| Code-based stack (language, framework, test runner) | TypeScript React Vite Vitest |
| Low-code builder | Node-RED |
| Assistant (tool) | OpenAI Codex |
| Its exact model (with its version, or `not displayed`) | GPT-6 |
| Where the code build ran (Bolt.new / my computer / Codespace) | Codex Cloud Linux |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 7e4a6ac |
| The availability function (file and name) | app/src/booking.ts canBook |
| The booking data the page holds now | Fictional Study Room, one 10:00-11:00 booking |
| The behaviour I expect, in one sentence | At 09:00 the default 11:00-12:00 request touches the booking and should be available. |

### 2.2 The existing checks
In app run npm ci and npx vitest run.
```text

 RUN  v2.1.9 /workspace/se-practice/week-12/app

 ✓ src/booking.test.ts (20 tests) 6ms
 ✓ src/explain.test.ts (12 tests) 9ms

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  20:32:34
   Duration  346ms (transform 141ms, setup 0ms, collect 137ms, tests 16ms, environment 0ms, prepare 178ms)

```

### 2.3 The baseline screenshot

[Baseline](evidence/baseline.png) shows Available at 11:00, just as the original booking ends.

## 3. Task 2 — the common contract, before any build

### 3.1 The user story
As a student, I want to check Room A-101 for a future start and duration, so that I can plan study time without changing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Compare start with now | Compare minute values |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Check integer 1–120 and day end | Validate digits, end and limit |
| SC3 | Overlapping bookings are unavailable. | Strict intersection with B1 and B2 | Compare both interval bounds |
| SC4 | Blocked room is unavailable. | Checkbox triggers room_blocked | Status checkbox selects blocked branch |
| SC5 | Display a clear decision without changing existing bookings. | Read-only list and decision panel | Template renders decision and unchanged list |
| SC6 | Invalid input receives understandable feedback. | Show specific guidance for each reason | Map reason to plain text feedback |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | HH:MM | time input | time control |
| `durationMinutes` | integer minutes | duration field | text control |
| `roomBlocked` | yes or no | checkbox | checkbox |
| `now` | HH:MM | time input | time control |
| `bookings` | B1 10:00–11:00, B2 14:00–15:00 | room intervals | flow constants |
| `isAvailable` | boolean | boolean label | template boolean |
| `reasonCode` | six codes in README §3.3 | code label | template code |
| `message` | plain text | paragraph | template paragraph |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | src/request.ts check | Check clock syntax and positive integer duration |
| Availability calculation | src/booking.ts availabilityReason | Check day boundary then past, duration, blocked and intersection |
| UI display | src/App.tsx App | Render status, code and message and reset on change |

### 4.2 How to run it


```text
cd app
npm ci
npx vitest run
npm run build
npm run dev -- --port 5182 --strictPort
```
See [34 passing tests](evidence/vitest.txt).

### 4.3 The implementation prompt and the answer

Codex applied README §3 directly. Implementation prompt and builder summary from this session.
```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in Codex Cloud (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

```text
I reused the ordered Week 11 predicates, replaced the end control with duration, and added a parser and message mapping. The page checks one fictional day. It cannot persist reservations. I added schedule and midnight tests and kept the earlier suite.
```


### 4.4 Every changed file, decided

Agent decisions pending student review.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| src/booking.ts | A-101 and both intervals | accept | Only the fixture changed |
| src/request.ts | Strict conversion and messages | accept | No permissive partial parsing |
| src/App.tsx | Form and read-only results | accept | Optional explanation UI retired for this comparison |
| src/index.css | Wrapping schedule and field styling | accept | Fits a narrow viewport |
| src/request.test.ts | Contract and day boundaries | accept | Checks immutable data and priorities |
| evidence/vitest.txt | Recorded test output | accept | Includes the original suites |

### 4.5 Desktop and narrow screens

[Desktop](evidence/code-desktop.png) shows T1 at 1100 pixels. [Phone](evidence/code-narrow.png) shows T2 at 375 pixels without horizontal scrolling.

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Node-RED 4.1.18 |
| Plan | Free self-hosted open source, no account or paid features |
| Built-in AI used | No, Codex prepared the flow JSON externally |
| Export | lowcode/flows.json plus settings.cjs and README.md |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | HTML time field start |
| Duration control | Text field durationMinutes |
| Room-status control | Checkbox roomBlocked |
| Current-time control | HTML time field now defaults to 09:00 |
| Bookings data | Fixed schedule Change node stores B1 600–660 and B2 840–900 |
| Availability workflow | Switch stops at invalid_time, past_time, too_long, room_blocked, overlap or default available |
| Expressions or scripts | JSONata expressions below, escaped Mustache HTML in the Template node |
```text
$exists(q.start)

(
 $time := function($v) {
   $type($v)="string" and $contains($v,/^([01][0-9]|2[0-3]):[0-5][0-9]$/)
   ? $number($substring($v,0,2))*60+$number($substring($v,3,2)) : -1
 };
 $d := $type(q.durationMinutes)="string" and $contains(q.durationMinutes,/^[0-9]+$/)
   ? $number($substring(("0" & q.durationMinutes) ~> $replace(/^0+(?=[0-9])/,""),0,8)) : 0;
 {"s":$time(q.start),"n":$time(q.now),"d":$d,"blocked":q.roomBlocked="on"}
)

v.s < 0 or v.n < 0 or v.d <= 0 or v.s + v.d > 1440

v.s <= v.n

v.d > 120

v.blocked

($s := v.s; $e := v.s+v.d; $count(bookings[start < $e and end > $s]) > 0)
```


### 5.3 What the builder cannot implement

| Requirement | What I did instead |
| --- | --- |
| No missing contract requirement | Used a Template node for the controls and JSONata for time conversion and comparisons |

### 5.4 Incomplete, mocked or simulated

No simulation. Chromium submitted the real local forms. Node-RED returns HTML over HTTP and the React build evaluates locally.

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available  Room A-101 is free for this interval.  isAvailable: true · reasonCode: available | PASS | Available  Room A-101 is free for this interval.  isAvailable: true · reasonCode: available | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable  This time overlaps an existing booking.  isAvailable: false · reasonCode: overlap | PASS | Unavailable  This time overlaps an existing booking.  isAvailable: false · reasonCode: overlap | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable  Room A-101 is blocked.  isAvailable: false · reasonCode: room_blocked | PASS | Unavailable  Room A-101 is blocked.  isAvailable: false · reasonCode: room_blocked | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable  Use valid times and whole positive minutes ending by midnight.  isAvailable: false · reasonCode: invalid_time | PASS | Unavailable  Enter valid times and positive whole minutes ending by midnight.  isAvailable: false · reasonCode: invalid_time | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable  Choose at most 120 minutes.  isAvailable: false · reasonCode: too_long | PASS | Unavailable  Choose at most 120 minutes.  isAvailable: false · reasonCode: too_long | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable  Choose a start after the current time.  isAvailable: false · reasonCode: past_time | PASS | Unavailable  Start after the current time.  isAvailable: false · reasonCode: past_time | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available  Room A-101 is free for this interval.  isAvailable: true · reasonCode: available | PASS | Available  Room A-101 is free for this interval.  isAvailable: true · reasonCode: available | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | unchanged B1 10:00–11:00, B2 14:00–15:00 | PASS | unchanged 600–660 840–900 minutes after midnight | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 1 |
| Implementation | 1 | 1 |
| Debugging | 0 | 1 |
| Testing | 1 | 1 |

Automated elapsed windows in UTC, each active phase rounded up to whole minutes. Code setup 20:32:31–42, implementation 20:33:10–40, tests and build 20:33:40–44. Node-RED setup 20:33:00–15 overlapped inspection, implementation 20:33:49–20:34:19. Shared browser testing 20:34:42–47 and rerun ending 20:35:07. Between runs the template was repaired to retain blank fields and show feedback on an empty start. No separate React repair. The same browser harness served both builds. These times exclude reporting and do not measure student effort.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed | 8/8 | 8/8 |
| Unresolved defects | 0 | 0 |

Functional defects in the tested scope only. See §8 for dependencies.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | TypeScript diff and Vitest | Inspect Switch order and replay browser cases |
| How it is exported | Source and lockfile plus Vite build | Flow JSON with local runtime settings |
| How it is version-controlled | Git branch with source and tests | Git diff of nodes, wiring and expressions |

### 7.4 Measured or impression

| Statement | Kind |
| --- | --- |
| Each build passed eight browser cases | measured |
| The typed rule function is easier to review than nested JSON strings | impression |

## 8. Task 7 — the security review

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Check numeric parsing and rendering | ok | ok | Digits only, React text and escaped Mustache substitutions |
| Permissions and public sharing | Inspect listeners and editor settings | ok | ok | Local Vite and loopback Node-RED with httpAdminRoot disabled. No public deployment |
| Secrets | Inspect source and form output | ok | ok | No keys or credentials in the two forms or configuration |
| Connector access | Inspect imports and flow nodes | n/a | n/a | Fixed local fixtures, neither reads an external data source |
| Dependency and platform updates (SCA) | npm audit in both installations | issue | issue | evidence/audit-summary.json shows 6 packages including 2 critical for app and 52 including 1 critical for self-managed Node-RED. Review and patch before exposure |
| Safe manual runtime checks (DAST) | Chromium automation entered abc, -5 and the supplied image string | ok | ok | Both returned invalid_time without image creation. See evidence/browser.txt |

**Only my own builds and my own account were tested:** yes

## 9. Comparison and recommendation

### 9.1 The comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | evidence/browser.txt |
| Build and repair time | 1 minute | 2 minutes | Rounded implementation plus debugging in §7.1 |
| Customization | Edit pure predicates | Rewire Switch or edit JSONata | booking.ts and flows.json |
| Security controls | React text escaping | Escaped template and disabled editor | §8 and settings.cjs |
| Versioning / portability | Lockfile and static output | Import requires Node-RED | app/package-lock.json and lowcode/README.md |
| Ongoing cost | No local fee, maintain build tools | No local fee, maintain runtime | Local runs only, no hosting estimate |

### 9.2 The comparison prompt and the answer


```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

```text
Both builds passed 8/8, including the touching boundary and unchanged bookings. React also passed 34 automated tests, which support regression checks. To compare maintainability, change the duration limit in both, review the diffs and rerun tests. Verify portability by rebuilding React and importing the Node-RED flow on clean hosts.

Rounded implementation and debugging took 1 minute for React and 2 for Node-RED. One run cannot establish typical speed. Repeat timed changes and track hosting and maintenance costs, even for free self-hosted Node-RED.

Both rejected hostile inputs and escaped output locally without credentials or connectors. Node-RED’s editor was disabled. Audit counts of 6 React project packages and 52 Node-RED packages cannot establish relative security. Review advisory severity, production reachability and deployed access controls.
```


### 9.3 Its claims, checked

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both passed 8/8 | Compared both browser logs with §6 including T7 and T8 | confirmed |
| React passed 34 tests | Summed 20 booking, 12 explanation and 2 request tests in vitest.txt | confirmed |
| Implementation plus debugging took 1 and 2 rounded minutes | Added 1+0 and 1+1 from §7.1 | confirmed |
| Editor disabled | Inspected httpAdminRoot false in settings.cjs | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

For the next classroom iteration, keep React. Both versions passed 8/8, but the existing 34 automated tests make future rule changes easier to check. The rounded build and repair times were 1 and 2 minutes respectively. Prior work on React limits that comparison. Neither build is cleared for deployment. The 6 and 52 audit findings need separate review before any public release.

### 9.5 Checks I am keeping as FAIL or ERROR

None in the automated checks. Student review and personal writing remain outstanding.

## 10. Reflection

*AI-generated draft for student review. The course requires independent writing.*

The first Node-RED template hid a validation error whenever the start field was blank. It used the value of the field to decide whether a form had been submitted. Codex changed that condition to check whether the field existed and added a browser assertion for an empty start. This exposed a gap in the common cases. T4 tests a zero duration, but none of the eight cases clears the start field. T7 was useful for a different reason. Both implementations had to accept an interval ending exactly at 14:00. Testing both forms with the same inputs made that boundary directly comparable.

