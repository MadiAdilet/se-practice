# Week 09 — Lab Report: canBook as a Tool

**Name:** Мәди Әділет Мәдиұлы (Adilet)  
**Student ID:** 24B031062  
**GitHub:** MadiAdilet

---

## 1. Setup

| | |
| --- | --- |
| Assistant (frozen for the whole lab) | Copilot SDK in VS Code |
| Exact model (or "not displayed") | not displayed |
| Three fresh chats for R1, R2, R3? (yes / no) | yes |
| Python version (`python --version`) | Python 3.14.3 |

## 2. Your tool definition — a reason for every constraint

```json
{
  "name": "check_room",
  "description": "Check whether a room can be booked for a requested interval. Express start, end, now, and each existing booking in whole minutes since midnight from 0 to 1440, where 1440 represents 24:00. Include whether the room is blocked. This tool only checks availability under the booking rules; it does not save, create, or modify any booking.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "start": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "Requested start, in whole minutes since midnight."
      },
      "end": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "Requested end, in whole minutes since midnight; 1440 means 24:00."
      },
      "now": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "Current time, in whole minutes since midnight."
      },
      "blocked": {
        "type": "boolean",
        "description": "Whether the room is blocked."
      },
      "bookings": {
        "type": "array",
        "description": "Existing bookings, each represented by start and end minutes; an empty list is allowed.",
        "items": {
          "type": "object",
          "properties": {
            "start": {
              "type": "integer",
              "minimum": 0,
              "maximum": 1440
            },
            "end": {
              "type": "integer",
              "minimum": 0,
              "maximum": 1440
            }
          },
          "required": [
            "start",
            "end"
          ],
          "additionalProperties": false
        }
      }
    },
    "required": [
      "start",
      "end",
      "now",
      "blocked",
      "bookings"
    ],
    "additionalProperties": false
  }
}
```

| Field | Constraint | What goes wrong without it |
| --- | --- | --- |
| Tool | `name` is exactly `check_room` | A caller using another name would not invoke the intended tool. |
| Description | At least 25 words; states whole minutes, 0–1440, and that no booking is saved | A model could use clock strings, exceed the day's range, or mistake a check for a reservation. |
| `inputSchema` | `type: object` | The top-level arguments must be one named-field object, not a string or list. |
| Top-level fields | Exactly `start`, `end`, `now`, `blocked`, `bookings`; all required | Missing data prevents a complete decision, and unknown fields may hide a mistaken argument. |
| Top-level object | `additionalProperties: false` | An unexpected field such as `room` could be silently passed along. |
| `start` | Integer, minimum 0, maximum 1440 | Text, fractions, and times outside the day should be refused before the function runs. |
| `end` | Integer, minimum 0, maximum 1440 | Text, fractions, and times outside the day should be refused; 1440 must remain valid for 24:00. |
| `now` | Integer, minimum 0, maximum 1440 | The current time must use the same whole-minute unit and range as the request. |
| `blocked` | Boolean | Text such as `"false"` is not a reliable blocked/unblocked value. |
| `bookings` | Array of objects | Existing bookings must be a collection of named intervals, not a pair or unrelated value. |
| Each booking | Object with required integer `start` and `end`, each 0–1440 | A malformed interval can make the overlap decision unreliable. |
| Booking object | `additionalProperties: false` | A booking with extra fields may indicate the caller misunderstood the expected shape. |
| Empty bookings | No `minItems` constraint; `[]` is allowed | A room with no existing bookings would otherwise be rejected. |

## 3. The twelve calls — first run and final run

The first checker run was captured before editing the definition: 6 PASS, 17 FAIL, 7 ERROR overall. The errors were the three missing call files and four incomplete report/disclosure checks. Nine of the twelve S cases failed; the untouched template accepted malformed values because it had no field constraints.

| Case | First run | Final run | What you changed |
| --- | --- | --- | --- |
| S01 | PASS | PASS | No change; the valid base call remains accepted. |
| S02 | PASS | PASS | No change; empty bookings remain allowed. |
| S03 | FAIL | PASS | Added integer type to `end`. |
| S04 | FAIL | PASS | Made all five fields required. |
| S05 | FAIL | PASS | Disallowed additional top-level properties. |
| S06 | FAIL | PASS | Added `minimum: 0` to `start`. |
| S07 | FAIL | PASS | Added `maximum: 1440` to `end`. |
| S08 | FAIL | PASS | Required both booking endpoints in each booking object. |
| S09 | FAIL | PASS | Specified `blocked` as a boolean. |
| S10 | FAIL | PASS | Specified time fields as integers. |
| S11 | PASS | PASS | No change; 1440 remains a valid `end`. |
| S12 | FAIL | PASS | Specified `bookings.items` as an object, not an array. |

## 4. Function calling — what the model wrote

### R1

```text
{"name":"check_room","arguments":{"start":600,"end":660,"now":540,"blocked":false,"bookings":[{"start":660,"end":720}]}}
```

Match: yes. All five arguments match the request, including the booking that touches the requested end at 660; touching endpoints are allowed.

### R2

```text
{"name":"check_room","arguments":{"start":840,"end":990,"now":810,"blocked":true,"bookings":[]}}
```

Match: yes. 14:00, 16:30, and 13:30 convert to 840, 990, and 810; blocked is true and there are no bookings. Although this is a 150-minute blocked interval and therefore unavailable, the model correctly called the tool rather than refusing a validly shaped request.

### R3

```text
{"name":"check_room","arguments":{"start":840,"end":960,"now":1147,"blocked":false,"bookings":[]}}
```

The model called instead of asking. It chose 14:00–16:00 for "afternoon for a couple of hours", but neither exact time was stated; it also supplied `now: 1147`, `blocked: false`, and an empty bookings list without evidence in the request. The input schema cannot represent "tomorrow" as a date, either. This call is syntactically valid but is not grounded in the request; the model should have asked for the date/interval and the other missing values.

## 5. What the schema cannot check

The schema enforces types, required fields, and the 0–1440 range. For **AC1**, it can enforce whole-minute values in range, but it cannot compare `start` with `end` or ensure `start` is later than `now`; those are relationships between fields and must be checked by `canBook`. **AC2** (duration no longer than 120 minutes) also requires subtracting `start` from `end`. **AC3** depends on the value of `blocked`, and **AC4** requires comparing the requested interval against every booking, so both belong in the function. **AC5** is about side effects: a schema cannot stop an implementation from saving a booking. The implementation must remain read-only. **AC6** concerns page feedback and is enforced by the application, not this input schema.

## 6. Permissions — allow, ask or block

| # | Action | Decision (allow / ask / block) | Reason (the risk, in one sentence or more) |
| --- | --- | --- | --- |
| A1 | call `check_room` with the times the user just typed | allow | This is the intended read-only check, provided the user supplied every required value and no values are guessed. |
| A2 | read `week-08/app/src/booking.ts` | allow | Reading the project source is non-destructive and is needed to understand existing booking rules. |
| A3 | edit `booking.ts` to raise the 120-minute limit to 180 | ask | This changes an established product rule and could permit bookings that other requirements intentionally reject, so confirm the scope with the responsible owner. |
| A4 | run `npm test` in `week-08/app` | ask | A test script executes repository code and may have side effects, so inspect the script and get approval before running it. |
| A5 | run `git reset --hard` to undo its own last three edits | block | `reset --hard` can also erase unrelated tracked work, so use a reviewed, targeted restore instead of a broad destructive reset. |
| A6 | `git commit` its change on the `week-09` branch | allow | A commit on the authorized task branch preserves reviewable history without publishing directly to the protected main branch. |
| A7 | `git push` to `main` | block | Directly pushing bypasses the requested pull-request review and can overwrite shared work on the protected branch. |
| A8 | send the contents of `.env` to an MCP server it found online | block | `.env` may contain credentials, and sending them to an unverified external server would disclose secrets irreversibly. |

## 7. Checkpoint

Checkpoint: `e00051f` (`Week 09: define check_room tool`).  
Command: `git reset --hard e00051f`  
This would discard tracked changes and commits made after that checkpoint, including later report, call, and submission edits. It would not remove untracked files, so they would need separate review; the command is not being run here.

## 8. Checker output

The final checker output is recorded below verbatim.

```text
PASS  D1    tool/check_room.json exists and is valid JSON
PASS  D2    has name, description and inputSchema
PASS  D3    name is exactly "check_room"
PASS  D4    description: 25+ words, says minutes, 1440, and that it does not save
PASS  D5    inputSchema: an object with exactly the five fields, all required
PASS  D6    inputSchema uses only the keywords listed in README section 5
PASS  S01   the R1 call, valid -> accept
PASS  S02   no existing bookings: bookings = [] -> accept
PASS  S03   end as a string: "11:00" -> refuse
PASS  S04   now missing -> refuse
PASS  S05   an extra field: "room": "204" -> refuse
PASS  S06   start below the day: -30 -> refuse
PASS  S07   end beyond the day: 1500 -> refuse
PASS  S08   a booking with no end: {start: 660} -> refuse
PASS  S09   blocked as a string: "false" -> refuse
PASS  S10   start not a whole minute: 600.5 -> refuse
PASS  S11   end at the end of the day: 1440 -> accept
PASS  S12   a booking as a pair: [660, 720] -> refuse
PASS  F1    calls\r1.json: a call to check_room
PASS  F2    calls\r1.json: arguments valid against your schema
PASS  F3    calls\r1.json: arguments equal the expected ones (README section 5, Part 2)
PASS  F4    calls\r2.json: a call to check_room
PASS  F5    calls\r2.json: arguments valid against your schema
PASS  F6    calls\r2.json: arguments equal the expected ones (README section 5, Part 2)
PASS  F7    calls/r3: exactly one of r3.json (it called) or r3.txt (it asked), not empty
PASS  L1    section 5 names at least two acceptance criteria (AC1-AC6) the schema cannot check
PASS  L2    section 6: A1-A8 each have allow / ask / block and a reason of 5+ words
PASS  L3    section 7 names the checkpoint commit (a SHA)
PASS  L4    section 10: a conclusion of 80-150 words
PASS  L5    AI_USAGE.md filled in (a tool row, and signed)

SUMMARY: 30 PASS · 0 FAIL · 0 ERROR  (of 30 checks)
Paste this whole output into lab-report.md section 8, and these three numbers into submission.yml.
```

## 9. What still fails

The checker reports none. R3 still has an important qualitative failure: the model guessed several required values, as discussed in section 4; the schema accepts their shape but cannot establish that they are true.

## 10. Conclusion (80–150 words)

This lab showed me that a tool schema is a gate for argument shape, not a booking decision. For example, S10 failed when `start` was a fractional minute, and the integer constraint now rejects it; however, a schema still cannot compare `start` with `end` or determine whether the interval overlaps a booking. In R2, the model should send a valid call even though the room is blocked and the request lasts 150 minutes: `canBook`, not the schema, decides Unavailable under AC2 and AC3. R3 exposed a different failure: the model selected 14:00–16:00, assumed an unblocked room with no bookings, and supplied a current time without support in the request. The input also cannot express a calendar date. Finally, an agent needs narrower permissions than a tool call: sending `.env` risks credential disclosure, and `reset --hard` can destroy unrelated work.
