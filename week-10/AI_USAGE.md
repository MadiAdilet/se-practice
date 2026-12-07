# AI Usage Disclosure — Week 10

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
This disclosure is completed by the Copilot assistant from the recorded session; the student has
not separately confirmed it.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | not displayed | Baseline source review and risk analysis; no separate locked read-only session was used | No files during the review response |
| Copilot SDK in VS Code | not displayed | Agent-playbook assessment and patch | `app/AGENTS.md` |
| Copilot SDK in VS Code | not displayed | Regression test and one-room fixture refactor | `app/src/booking.test.ts`, `app/src/App.tsx`, `app/src/booking.ts` |
| Copilot SDK in VS Code | not displayed | UI evidence capture and report/declaration drafting | `evidence/ui-desktop.png`, `evidence/ui-mobile.png`, `lab-report.md`, `AI_USAGE.md`, `submission.yml` |

**The review in Task 2 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** no. The current assistant had workspace-editing tools; no separate Plan/read-only
mode was enforced. This limitation is also stated in `lab-report.md` §3.1.

**I labelled every claim in lab-report.md §3.2 after opening the cited file myself:** no. The
assistant inspected the listed source files; the student has not attested to independently opening
each file.

**Every change to `app/` was reviewed by me as a diff before I accepted it:** no. The assistant
reviewed the diffs, but no separate student diff review/approval is recorded.

**I used another assistant as well (to explain a risk, to draft text in lab-report.md, …):** no.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes. Baseline,
red-test, and final Vitest outputs were captured from actual terminal runs.

**I can explain every score in my register, and why my release decision follows from it, without
the assistant:** no. The scores and decision are assistant-drafted and require the student's own
review before submission.

**Anything I accepted from the AI without fully understanding it:** The student has not recorded an
independent review. Treat the risk scores, playbook decisions, and release rationale as unconfirmed
until the student checks them.

Signed: Not disclosed  
Date: 2026-12-07

The submission validator's D3 and D4 checks remain failed because the student's real ID and GitHub
login were not supplied and personal identifiers are not committed under the assignment's privacy
rule. No identifiers were invented.
