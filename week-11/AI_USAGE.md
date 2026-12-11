# AI usage disclosure · Week 11

| Tool | Model | Use | Files |
|---|---|---|---|
| OpenAI Codex | GPT-6 | Implementation | app/src/booking.ts, App.tsx, explain.ts |
| Three fresh Codex sessions | GPT-6 | A/B/C comparison | No edits |
| Separate Codex reviewer | GPT-6 | Read-only inspection of committed snapshots | No edits |
| OpenAI Codex | GPT-6 | Verification, fixes and evidence | app/src/explain.ts, explain.test.ts, evidence/*.png |
| OpenAI Codex | GPT-6 | Report, disclosure, declaration and PR | lab-report.md, AI_USAGE.md, submission.yml |

Codex imported the previous app and course kit. The builder applied the README prompt in the working session. Section 4.1 records its implementation summary. The reviewer received the deck prompt plus read-only scope and response length instructions. Git status was clean before and after. The reviewer had tool access and was instructed to read only. There was no enforced write lock.

- Student personally reviewed every changed file and verified every finding: no confirmation. Codex performed these checks.
- No browser key, token or provider call: yes.
- Review made changes: no.
- Additional AI assistance: yes, listed above.
- Terminal output from real runs, unedited: yes.
- Student's ability to explain timeout and contradiction handling independently: unverified.
- Student acceptance and understanding of generated files: pending personal review.

Prepared 2026-12-11. Student signature pending.

Codex also wrote the draft in §10. The student-authored reflection remains outstanding.
