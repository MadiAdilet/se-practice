# AI Usage Disclosure — Week 08

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | not displayed | Baseline, reproduction, tests, and minimal fixes | `week-08/app/src/booking.ts`, `week-08/app/src/booking.test.ts` |
| Copilot SDK in VS Code (isolated prompt-only session) | not displayed | Diagnosis without the skill (Task 4); no code edits | none |
| Copilot SDK in VS Code (isolated prompt-only session) | not displayed | Diagnosis with the bug-detector text supplied as prompt-only instructions (Task 5); no code edits | none |
| Copilot SDK in VS Code | not displayed | Drafted report and disclosure; wrote the skill from the deck text | `week-08/lab-report.md`, `week-08/AI_USAGE.md`, `week-08/skills/bug-detector/SKILL.md` |

**`skills/bug-detector/SKILL.md` was typed by me from the deck's text, not generated:** no — it was created by the assistant from the supplied deck text.

**I applied the patches myself, one minimal change per bug, after reviewing what the assistant
proposed:** no — the assistant applied the requested minimal edits; student review is still required.

**I used another assistant as well (to explain a failure, to draft text in lab-report.md, …):** no.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** no — runs were real, but the report's output blocks were transcribed and formatted. The assistant responses in §§5–6 preserve the wording, but code-block formatting was flattened.

**I can explain both bugs and both fixes — which line, why it was wrong, which test proves the
fix — without the assistant:** yes — the student confirmed this.

**Anything I accepted from the AI without fully understanding it:**
The code fixes have been reviewed by the student. The assistant-prepared conclusion in `lab-report.md`
still needs to be rewritten in the student's own words before submission.

Signed: pending student sign-off
Date: 2026-12-05
