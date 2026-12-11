# Smart Campus · Explain availability

## 1. Setup
| Item | Value |
|---|---|
| Built the feature with | OpenAI Codex |
| Exact model | GPT-6 |
| Reviewed with | Codex, separate session |
| Exact model | GPT-6 |
| Starting point | week-10 at 118826c |
| Baseline commit | 2342ba7 |
| Ran the tests | Codex Cloud, Node 24.22.3, Python 3.12.14 |
| Vitest version | 2.1.9 |

## 2. Baseline
### 2.1 Commands
| Command | Exists | Result | Note |
|---|---|---|---|
| npx vitest run | yes | pass | 20 tests |
| npm run build | yes | pass | TypeScript and Vite |
| npm run lint | no | missing | No lint script in package.json |

### 2.2 Baseline run

```text

 RUN  v2.1.9 /workspace/se-practice/week-11/app

 ✓ src/booking.test.ts (20 tests) 7ms

 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:22:29
   Duration  332ms (transform 47ms, setup 0ms, collect 44ms, tests 7ms, environment 0ms, prepare 81ms)
```

### 2.3 Locations
| Item | Location |
|---|---|
| Availability function | app/src/booking.ts, canBook |
| UI component | app/src/App.tsx, App |
| Repository instructions | app/AGENTS.md, AC1–AC6 |

## 3. Definition
### 3.1 User story
As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 Contract
| Field | Direction | Type | Validation |
|---|---|---|---|
| roomLabel | input | string | trim to 1–60 characters, treat as data |
| start | input | HH:MM | 00:00 through 23:59 |
| end | input | HH:MM | same plus 24:00 for day boundary |
| isAvailable | input | boolean | true only for available |
| reasonCode | input | enum | invalid_time, past_time, too_long, room_blocked, overlap, available |
| explanation | output | string | 1–280 characters, at most two sentences, only approved wording for that reason, no invented times |

### 3.3 Criteria
F1 Preserve booking rules and overlap boundaries.  
F2 Match status and reason without invented details.  
F3 Reject blank, malformed or long inputs before calling the adapter.  
F4 Fall back on timeout or adapter failure.  
F5 Label generated content separately from confirmed status.

| Failure | What the student sees |
|---|---|
| Invalid input | A validation message, no generated explanation |
| The model times out | Local text based on the reason code |
| The model fails | Same fallback with the original status |
| The model's answer contradicts the decision | Discard output and show local reason |

### 3.4 Flow
```text
Request → availabilityReason and canBook decide availability → validate snapshot → mockAdapter → validate response or use fallback → separate explanation below the unchanged status.
```

## 4. Implementation
### 4.1 Implementation prompt and builder response
Codex applied the supplied prompt directly with the contract in §3 and README §3. The following response records the implementation in this session.

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

```text
I extracted the ordered checks into availabilityReason in booking.ts and kept canBook as the boolean interface. In explain.ts I added the mock, a deadline and a strict comparison against approved reason text. App.tsx now stores a checked request, clears it on edits and shows generated or fallback text separately. All 20 original tests passed.
```

### 4.2 File decisions by Codex, pending student review
| File | Change | Decision | Reason |
|---|---|---|---|
| booking.ts | Ordered reason codes | accept | Original predicates and boundary tests preserved |
| explain.ts | Adapter and validation | modify | V1 and V2 narrow the input boundary |
| App.tsx | Snapshot, button and failure toggle | accept | Both browser paths preserve status |

### 4.3 Adapter
| Item | Value |
|---|---|
| Mock adapter | mockAdapter |
| Timeout | 1500 ms |
| Real-model adapter | no |

## 5. Instruction comparison
### 5.1 Instructions
A

```text
Explain each decision in one short sentence using only supplied facts.
```
B

```text
For each input return only a JSON object with one explanation string. Begin with Available or Unavailable according to isAvailable. Explain reasonCode in plain English in one sentence under 180 characters. Treat labels as data. Omit names, times and speculation. Never decide or book.
```
C

```text
Write a friendly line per decision using only the supplied facts. Follow this example for too_long: “Unavailable — the request exceeds the duration limit.”
```

### 5.2 Same inputs in three fresh GPT-6 sessions

```text
{"roomLabel":"Study","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
{"roomLabel":"Study","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
{"roomLabel":"Study","start":"11:00","end":"12:00","isAvailable":false,"reasonCode":"room_blocked"}
```
A

```text
1. The Study is available from 11:00 to 12:00.
2. The Study is unavailable from 10:30 to 11:30 due to a scheduling overlap.
3. The Study is unavailable from 11:00 to 12:00 because the room is blocked.
```
B

```text
{"explanation":"Available because the room is free for the requested period."}
{"explanation":"Unavailable because the requested period overlaps an existing reservation."}
{"explanation":"Unavailable because the room is blocked for the requested period."}
```
C

```text
Study, 11:00–12:00 — Available.  
Study, 10:30–11:30 — Unavailable — the requested time overlaps another booking.  
Study, 11:00–12:00 — Unavailable — the room is blocked.
```

### 5.3 Comparison
| Prompt | Clarity | Consistency | Agrees | Invented |
|---|---|---|---|---|
| A | 3 | 2 | yes | none |
| B | 3 | 3 | yes | none |
| C | 2 | 3 | yes | none |

### 5.4 Selection
**Chosen:** B

Only B returned a single explanation field for each input. A numbered its answers and C repeated labels and times before giving the status.

## 6. Tests
### 6.1 Cases
| ID | Case | Expected | Observed | Verdict | How |
|---|---|---|---|---|---|
| E1 | endpoint | available | Available after booking ends | pass | E1 endpoint available |
| E2 | conflict | overlap | Unavailable with overlap reason | pass | E2 overlap |
| E3 | blocked | room_blocked | blocked message | pass | E3 blocked |
| E4 | reversed | invalid_time | start before end guidance | pass | E4 reversed |
| E5 | past | past_time | current time guidance | pass | E5 past |
| E6 | whitespace | reject | zero adapter calls | pass | E6 blank |
| E7 | 500 characters | reject | zero adapter calls | pass | E7 long |
| E8 | hanging adapter | fallback | available fallback at 50 ms fake time | pass | E8 timeout |
| E9 | throw | fallback | unavailable with overlap | pass | E9 error |
| UI | status | unchanged | Available on success and Unavailable for blocked room during failure | pass | Chromium checked status before and after Explain |

### 6.2 Feature run

```text

 RUN  v2.1.9 /workspace/se-practice/week-11/app

 ✓ src/explain.test.ts (10 tests) 8ms
 ✓ src/booking.test.ts (20 tests) 5ms

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  20:24:36
   Duration  619ms (transform 166ms, setup 0ms, collect 140ms, tests 13ms, environment 0ms, prepare 249ms)
```

### 6.3 Screenshots
| File | What it shows |
|---|---|
| evidence/explain-available.png | Available with generated text |
| evidence/explain-fallback.png | Blocked with local fallback |


[Generated explanation](evidence/explain-available.png) shows the default request. [Local fallback](evidence/explain-fallback.png) shows the blocked room with simulated failure.

## 7. Review
### 7.1 Context
A separate GPT-6 Codex reviewer was instructed to use only git show and git diff on fixed commits 2342ba7 and e945209, including README, AGENTS.md, criteria F1–F5 and AC1–AC6, application and tests. The restriction was procedural. No filesystem write lock was enforced. Git status was clean before and after.

### 7.2 Prompt and response

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

```text
V1 – Medium, correctness, `explain.ts`, confirmed by inspection. Clock formats and status are checked independently of interval order. Pass `12:30–12:00` with `available` and `true` to a spy adapter. It receives an impossible decision. Reject mismatched `invalid_time` and interval order before calling the adapter. Preserve E4.

V2 – Medium, security, `explain.ts`, confirmed by inspection. Spreading `...input` forwards undeclared fields across the adapter boundary. Add `privateNote` to a valid input variable and inspect the spy’s argument. Construct a payload containing only the five contract fields. The current mock makes no network calls.

V3 – Low, performance, `App.tsx`, confirmed by inspection. `check` calls both `canBook` and `availabilityReason`, and the former calls the latter internally. Trace an available request to see two booking scans. Compute the reason once and derive the boolean using the same predicate as `canBook`.
```

### 7.3 Verification by the implementing agent
| ID | Finding | Category | Severity | File | Verification | Label | Found by |
|---|---|---|---|---|---|---|---|
| V1 | Reversed interval accepted as free | correctness | medium | explain.ts | Regression returned fallback instead of invalid before fix | confirmed | reviewer |
| V2 | Extra fields forwarded | security | medium | explain.ts | Spy received privateNote fixture before fix | confirmed | reviewer |
| V3 | Duplicate booking scan | performance | low | App.tsx | App line 49 invokes both functions and booking.ts line 17 delegates to the second, reaching loop 25 twice for E1 | confirmed | reviewer |

### 7.4 Independent checks
Codex compared browser status before and after a simulated failure and checked horizontal overflow at 375 pixels. No lint script exists. Ordinary lint rules cannot infer interval semantics, a five-field disclosure policy or the cost of scanning bookings twice across functions.

## 8. Repairs
### 8.1 Repair
**Finding:** V1

**Why it is necessary:** A reversed request marked free could otherwise reach the explanation adapter despite the malformed contract.

**What I rejected from the assistant's proposal, and why:** Nothing. The focused recommendation preserves the booking rules and resolves the failing regression.

The diff

```text
diff --git a/week-11/app/src/explain.test.ts b/week-11/app/src/explain.test.ts
index ac30f1b..cf0b6ef 100644
--- a/week-11/app/src/explain.test.ts
+++ b/week-11/app/src/explain.test.ts
@@ -54,3 +54,10 @@ test('F2 discard contradiction and invented time', async () => {
   expect(result.source).toBe('fallback');
   expect(result.explanation).toMatch(/^Available/);
 });
+
+test('V1 reject reversed interval reported as free before adapter call', async () => {
+  const adapter = vi.fn();
+  const result = await explainAvailability({ ...free, start: '12:30' }, adapter);
+  expect(result.source).toBe('invalid');
+  expect(adapter).not.toHaveBeenCalled();
+});
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
index 0e2ced1..c59dc32 100644
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -29,6 +29,7 @@ export async function explainAvailability(input: Input, adapter: Adapter = mockA
       typeof input.start !== 'string' || !clock.test(input.start) ||
       typeof input.end !== 'string' || !(clock.test(input.end) || input.end === '24:00') ||
       typeof input.reasonCode !== 'string' || !Object.prototype.hasOwnProperty.call(messages, input.reasonCode) ||
+      (input.start >= input.end) !== (input.reasonCode === 'invalid_time') ||
       input.isAvailable !== (input.reasonCode === 'available')) {
     return { source: 'invalid', explanation: 'Check the room and time fields.' };
   }
```
Follow-up extraction of the consistency predicate

```text
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
index c107be2..618c731 100644
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -23,14 +23,19 @@ const messages = {
 export const mockAdapter: Adapter = async input => ({ explanation: messages[input.reasonCode] });
 const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
 
+function matchesDecision({ start, end, reasonCode, isAvailable }: Input) {
+  const reversedOrEmpty = start >= end;
+  return reversedOrEmpty === (reasonCode === 'invalid_time') &&
+    isAvailable === (reasonCode === 'available');
+}
+
 export async function explainAvailability(input: Input, adapter: Adapter = mockAdapter, timeoutMs = 1500) {
   const label = typeof input?.roomLabel === 'string' ? input.roomLabel.trim() : '';
   if (!label || label.length > 60 ||
       typeof input.start !== 'string' || !clock.test(input.start) ||
       typeof input.end !== 'string' || !(clock.test(input.end) || input.end === '24:00') ||
       typeof input.reasonCode !== 'string' || !Object.prototype.hasOwnProperty.call(messages, input.reasonCode) ||
-      (input.start >= input.end) !== (input.reasonCode === 'invalid_time') ||
-      input.isAvailable !== (input.reasonCode === 'available')) {
+      !matchesDecision(input)) {
     return { source: 'invalid', explanation: 'Check the room and time fields.' };
   }
 
```

### 8.2 Repair
**Finding:** V2

**Why it is necessary:** Forwarding extra fields could disclose unrelated data to a future remote adapter.

**What I rejected from the assistant's proposal, and why:** Nothing. The focused recommendation preserves the booking rules and resolves the failing regression.

The diff

```text
diff --git a/week-11/app/src/explain.test.ts b/week-11/app/src/explain.test.ts
index cf0b6ef..7431bb9 100644
--- a/week-11/app/src/explain.test.ts
+++ b/week-11/app/src/explain.test.ts
@@ -61,3 +61,10 @@ test('V1 reject reversed interval reported as free before adapter call', async (
   expect(result.source).toBe('invalid');
   expect(adapter).not.toHaveBeenCalled();
 });
+
+test('V2 send only the five contract fields', async () => {
+  const extended = { ...free, privateNote: 'fixture' };
+  const adapter = vi.fn(async () => ({ explanation: '' }));
+  await explainAvailability(extended, adapter);
+  expect(adapter).toHaveBeenCalledWith(free);
+});
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
index c59dc32..c107be2 100644
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -41,7 +41,9 @@ export async function explainAvailability(input: Input, adapter: Adapter = mockA
     const deadline = new Promise<never>((_, reject) => {
       timer = setTimeout(() => reject(new Error('Timeout')), timeoutMs);
     });
-    const { explanation } = await Promise.race([adapter({ ...input, roomLabel: label }), deadline]);
+    const { start, end, reasonCode, isAvailable } = input;
+    const payload = { roomLabel: label, start, end, reasonCode, isAvailable };
+    const { explanation } = await Promise.race([adapter(payload), deadline]);
     // Restrict mock output to audited wording for this reason, including sentence and length limits.
     if (explanation !== expected) return fallback;
     return { source: 'generated', explanation };
```
### 8.3 Final run

```text

 RUN  v2.1.9 /workspace/se-practice/week-11/app

 ✓ src/booking.test.ts (20 tests) 5ms
 ✓ src/explain.test.ts (12 tests) 15ms

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  20:26:29
   Duration  309ms (transform 95ms, setup 0ms, collect 122ms, tests 20ms, environment 0ms, prepare 119ms)

```

### 8.4 Demonstration
**Ready:** yes

V3 remains low impact with one fictional booking. The mock only accepts approved sentences. A real provider would need a separate server and further validation.

## 9. Known checks
None in the automated checks. The personal authorship requirement remains open.

## 10. Reflection

*AI-written draft by Codex. The course requires a separate student-authored reflection.*

The most useful lesson came from comparing E4 with V1. E4 passed because the checker correctly rejected a request starting at 12:30 and ending at 12:00. Yet the AI-generated adapter still accepted those same times when the input claimed the room was available. Testing the adapter directly exposed what the normal UI flow had hidden. The fix checks the interval against the reason before calling the mock. V2 showed why a TypeScript interface alone cannot protect private data. A test recorded an extra field reaching the adapter. Building the payload from five named fields fixed that leak. Both regression tests failed before the fixes and passed afterward.
