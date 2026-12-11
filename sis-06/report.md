# SIS #06 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | |
| The feature (one line) | |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | |
| Low-code platform and plan | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Environment (OS, browser, editor, runtime versions) | |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

A volunteer at a fictional community arts center answers questions about the cost of reserving rehearsal space. The volunteer needs a quick quote while talking to a visitor. A handwritten calculation can use the wrong number of hours, and an outdated price sheet can make an unpriced room look free. The rehearsal room quote feature takes a room identifier and a whole number of hours and returns the total in Kazakhstani tenge. The volunteer can use the quote to explain the current cost before arranging a reservation elsewhere.

Both implementations expose the same local HTTP endpoint. It accepts the Studio and the Hall as fictional room identifiers. Studio has a rate of 1,200 tenge per hour. Hall is a valid room whose rate is currently unavailable. A valid Hall request must therefore give a service error that a caller can distinguish from a typo in the input. The separate error lets the volunteer correct input immediately or refer an unpriced room to the coordinator.

The tool only calculates a quote. It creates no reservation, takes no payment, and stores no visitor data. The center, rooms and rate are invented. Running it locally keeps the exercise focused on how each implementation checks the request, chooses the rate, and returns a predictable response.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A Studio request returns HTTP 200 and hours × 1200 as an integer total. | normal | T1, T2 |
| AC2 | Studio accepts the whole-hour endpoints 1 and 10. | normal | T3, T4 |
| AC3 | An invalid room, missing or repeated key, extra key, or noncanonical/out-of-range duration receives HTTP 400 with INVALID_INPUT. | invalid input | T5, T6, additional runtime checks |
| AC4 | A valid Hall request receives HTTP 503 with RATE_UNAVAILABLE. | failure | T8 |
| AC5 | Two consecutive copies of the same valid request return the same total. | normal | T7 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | GET /quote with exactly one query string value each for room (studio or hall, case sensitive) and hours (canonical ASCII decimal text, 1 through 10). Reject extra keys, blanks, leading zeros, signs, and fractional hours. Apply rules to decoded query values. |
| Outputs | JSON object and HTTP status. Success is 200 with {"total": integer KZT}; input and rate errors contain only an error code. |
| Rules | Validate both fields before looking up a rate. Multiply hours by 1200 for studio. Hall is valid with no configured rate. Requests do not change state. |
| Error feedback | 400 {"error":"INVALID_INPUT"} for invalid input. 503 {"error":"RATE_UNAVAILABLE"} for valid input with no rate. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | `room=studio&hours=3` | `200 {"total":3600}` |
| 2 | `room=studio&hours=01` | `400 {"error":"INVALID_INPUT"}` |
| 3 | `room=hall&hours=3` | `503 {"error":"RATE_UNAVAILABLE"}` |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `room=studio&hours=3` | `200 {"total":3600}` | Pending execution | NOT RUN | Pending execution | NOT RUN |
| T2 | normal | `room=studio&hours=7` | `200 {"total":8400}` | Pending execution | NOT RUN | Pending execution | NOT RUN |
| T3 | boundary | `room=studio&hours=1` | `200 {"total":1200}` | Pending execution | NOT RUN | Pending execution | NOT RUN |
| T4 | boundary | `room=studio&hours=10` | `200 {"total":12000}` | Pending execution | NOT RUN | Pending execution | NOT RUN |
| T5 | invalid | `room=studio&hours=01` | `400 {"error":"INVALID_INPUT"}` | Pending execution | NOT RUN | Pending execution | NOT RUN |
| T6 | invalid | `room=studio&hours=11` | `400 {"error":"INVALID_INPUT"}` | Pending execution | NOT RUN | Pending execution | NOT RUN |
| T7 | repeated | `room=studio&hours=3` twice | `200 {"total":3600}` | Pending execution | NOT RUN | Pending execution | NOT RUN |
| T8 | error | `room=hall&hours=3` | `503 {"error":"RATE_UNAVAILABLE"}` | Pending execution | NOT RUN | Pending execution | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
