# AI Usage Disclosure — Week 09

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
I reviewed and tested AI-generated work and am responsible for this submission.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | not displayed | Part 1 — drafted the tool definition; I checked it against D1–D6 and S01–S12 | `tool/check_room.json`, `lab-report.md` |
| Copilot SDK in VS Code | not displayed | Part 2 — one fresh chat per request to produce R1, R2 and R3 replies | `calls/r1.json`, `calls/r2.json`, `calls/r3.json`, `lab-report.md` |
| Copilot SDK in VS Code | not displayed | Helped reason about schema limits, permissions, and report wording | `lab-report.md`, `submission.yml` |

**I wrote `tool/check_room.json` myself:** no. The assistant drafted it; I reviewed the description,
field constraints, and output of the supplied checker.

**I used an AI to explain a JSON Schema keyword or a check:** yes. It explained why integer/range
and required-field constraints reject malformed inputs, while cross-field booking rules remain
the responsibility of `canBook`.

**Every reply in `calls/` and in lab-report.md section 4 is exactly what the model returned:** yes.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes.

**Anything I accepted from the AI without fully understanding it:** None; I checked the definition
against the fixed cases and reviewed the permission and acceptance-criteria reasoning.

Signed: Мәди Әділет Мәдиұлы (Adilet)  
Date: 2026-12-06
