# AI Usage Disclosure — Week 07

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | not displayed | Generated the first Vitest suite within this ongoing session; after the first run, reviewed T06 against AC2. The report's generation prompt is reconstructed from the deck, not a verbatim prompt sent in a separate turn. | `suites/first/booking.test.ts`, `app/src/booking.test.ts`, `lab-report.md` |
| Copilot SDK in VS Code | not displayed | Extracted `canBook` and helped diagnose the initial test failure | `app/src/App.tsx`, `app/src/booking.ts`, `lab-report.md` |
| Copilot SDK in VS Code | not displayed | Drafted test-plan reasons and report text; local terminal runs supplied the reported test results | `lab-report.md` |

**I used an assistant to extract `canBook` (Task 1), or to fix a defect in it:** yes
The checks were moved from `app/src/App.tsx` to `app/src/booking.ts`; the page now calls the exported function. `npm run build` succeeded, and the planned unit cases exercise the extracted function.

**I used another assistant as well (to explain a failure, to draft text in lab-report.md, …):** no

**`suites/first/` holds the assistant's first test file exactly as it generated it:** yes

**Every terminal output in lab-report.md was pasted from a real run, unedited:** no — the mutant section contains concise excerpts (failing test names and summary counts), not complete raw terminal logs.

**I can explain every test in my final suite — its input, its expected result and the AC behind
it — without the assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
The initial `T06` expectation in `suites/first/booking.test.ts` was incorrect: it treated exactly 120 minutes as unavailable, contrary to AC2. The final test expects true.

Signed: Madi Adilet (student acknowledged the disclosure)
Date: 2026-12-05
