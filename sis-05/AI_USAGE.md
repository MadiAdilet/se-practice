# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot SDK in VS Code | not displayed | Baseline analysis, pattern evaluation, read-only risk review, mitigation design, tests and report drafting | `project/AGENTS.md`, `.gitignore`, `README.md`, `src/App.tsx`, `src/filter.ts`, `src/rooms.test.ts`, `report.md`, `AI_USAGE.md`, `submission.yml` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes — status was clean before and after the review at `3d95687`.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
I pasted the relevant contents into the read-only review context; it was not auto-loaded in the separate worktree.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no — the assistant helped draft the analysis and report; the student reflection remains unwritten.

**Every output in report.md was pasted from a real run, unedited:** yes — command output was copied from actual runs; manual browser observations are identified separately.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** no — the required student name and ID are in `submission.yml`.

**Anything I accepted from the AI without fully understanding it:**
No code change was accepted without reviewing its diff. The major dependency-upgrade suggestion was not accepted because the required upgrade is breaking and needs further review.

Signed: pending student confirmation
Date: 2026-12-06
