# TSIS #01 — AI Evidence

The evidence is presented in English. The original Russian messages and the English assignment context are preserved in the [original transcript in Git](https://github.com/MadiAdilet/se-practice/blob/b92077a/tsis-01/ai-evidence.md). The user supplied the assignment, asked for a plan and then instructed Codex to implement it. The generated files were committed directly to the repository.

| Phase | Verifiable output |
| --- | --- |
| Planning | CP1 commit `9d2e12a` and complete baseline in CP2 commit `e6e71cf` |
| Design | `design/` sources in CP2 |
| Implementation | First unedited site tree in `b9aed7f` |
| Testing | Browser test code and results in `tests/smoke.cjs` and `evidence/local-tests.md` |
| Debugging and refactoring | Replace arrows that appeared as missing glyphs in Chromium |
| Review | Report section 8 records the review performed in the same Codex session |

Translated prompts and final answers are reproduced below. The planning answer is an excerpt. For exchanges 1 and 2, the prompt block includes the opening of the original English assignment brief and an English rendering of the follow-up. The implementation rendering spells out the scope supplied by the brief. Evaluations are Codex notes for student review.

## Exchange 1

| Field | Value |
| --- | --- |
| Phase | Planning |
| Date | 2026-12-11 |
| Tool | Codex |
| Context | The user pasted the assignment brief and asked how to approach it. |

### Prompt

```text
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)

Build and publish your own personal website through a documented vibe-coding workflow:\
requirements, design, coding, testing, review and launch as one traceable process.\
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.\
A website without verifiable engineering evidence is incomplete. The report is Markdown in\
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.

Using the assignment brief above, what do I need to do?
```

### Response

```text
Build a personal website in Kazakh, Russian and English, publish it on a free InfinityFree subdomain over HTTPS, and show the development process on GitHub, from requirements to launch. Submit the link to the open pull request. The pull request should contain the site, the report and verifiable evidence of the work.
```

### My evaluation

The response established a workable sequence from requirements to launch and identified the open pull request as the submission. The detailed archive later supplied additional requirements that were missing from this excerpt.

## Exchange 2

| Field | Value |
| --- | --- |
| Phase | Implementation |
| Date | 2026-12-11 |
| Tool | Codex |
| Context | Continuation after the assignment brief and plan. The first output is the site tree in b9aed7f. |

### Prompt

```text
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)

Build and publish your own personal website through a documented vibe-coding workflow:\
requirements, design, coding, testing, review and launch as one traceable process.\
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.\
A website without verifiable engineering evidence is incomplete. The report is Markdown in\
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.

Please build the trilingual personal website described in the brief above, document the development and testing, and prepare the GitHub pull request for submission.
```

### Response

```text
I built the trilingual website, pushed CP1–CP4 commits to the tsis-01 branch, and left [PR #15](https://github.com/MadiAdilet/se-practice/pull/15) open.

The pull request contains the site, report, wireframes, UML, local screenshots and check results. All 13 local tests passed, including language switching, mobile layout, keyboard navigation and axe-core. The official checker reported 15 of 26 checks passed, and the declaration validator reported 11 of 14. The remaining items were documented in the report. The student ID and group fields were blank in the public declaration at that point.

CP5 was still open. An active free InfinityFree website was needed to publish. The dashboard returned HTTP 403 from the cloud environment. I prepared a ZIP with the four web files. After the public HTTPS address was available, it could be used to verify the pages, collect screenshots, tag the release and update the pull request. The chat did not need a password or FTP credentials.

The owner still needed to review translations, run a participant test, document six AI exchanges and write a 400–600-word reflection.
```

### My evaluation

The initial implementation has a recoverable source tree and runnable local checks. The response correctly reported launch as pending. Its counts are historical and have since changed.

## Exchange 3

| Field | Value |
| --- | --- |
| Phase | Testing |
| Date | 2026-12-11 |
| Tool | Codex |
| Context | The owner reported findings after a friend tried the website. |

### Prompt

```text
The only comments were that the About Me section was at the bottom and that the GitHub link seemed too small.
```

### Response

```text
I recorded both comments in section 7.4 and updated [PR #15](https://github.com/MadiAdilet/se-practice/pull/15). In the report I proposed putting an About Me link near the top of the page and enlarging the GitHub link. The published site was not changed. The usability-test check passed, bringing the official checker result to 20 of 26.
```

### My evaluation

The friend identified two concrete usability issues that the automated checks had missed. The report records the proposed improvements and identifies the layout that the friend actually used.

## Exchange 4

| Field | Value |
| --- | --- |
| Phase | Debugging |
| Date | 2026-12-11 |
| Tool | Codex |
| Context | The owner noticed that changing language changed the URL and asked whether this was an error. |

### Prompt

```text
Why does “.html” get added to the URL when I switch languages, for example at https://adilet.infinityfreeapp.com/kk.html?
```

### Response

```text
This is expected. The site is built from three separate HTML pages. The language switch opens the appropriate page: English at the root, where the host serves index.html automatically, Kazakh at /kk.html, and Russian at /ru.html. The .html suffix is the file extension. If /kk.html shows the Kazakh version, the switch works as designed.
```

### My evaluation

The response connected the observed URL change to the static architecture. The owner could use the visible content and address to tell whether the language link reached the expected page.

## Exchange 5

| Field | Value |
| --- | --- |
| Phase | Refactoring |
| Date | 2026-12-11 |
| Tool | Codex |
| Context | Following a request for questions about personal details, the owner authorized two details for the About section. |

### Prompt

```text
1. Third year in Computer Engineering and Software. 2. Football. I think I would rather leave the remaining questions unanswered.
```

### Response

```text
I added an About Me section in Kazakh, Russian and English to [PR #15](https://github.com/MadiAdilet/se-practice/pull/15). I interpreted the owner's answer as third year in Computer Engineering and Software and listed football as the hobby. All 13 local checks passed.

To make the section appear on the public website, extract the updated ZIP and replace the four files in htdocs on InfinityFree. The public site still returned HTTP 503 from the cloud environment, so I could not confirm the deployment independently.
```

### My evaluation

The change kept the same localized structure and confined personal content to what the owner supplied. The deployment note identified the extra upload needed to put the changed source online.

## Exchange 6

| Field | Value |
| --- | --- |
| Phase | Review |
| Date | 2026-12-11 |
| Tool | Codex |
| Context | The owner asked whether the published website covered the assignment content. |

### Prompt

```text
Everything works correctly, but I feel like the website might need something more. Is what it already has enough to meet the assignment requirements?
```

### Response

```text
I would add a little more. The structure covers three languages, a mobile layout, three coursework projects and a GitHub link. Section 2 of the brief also lists personal information the portfolio can present: KBTU studies and major, high school, interests, achievements, activities, future plans, and a short privacy statement.

I would keep the current layout and add three things in every language: a short About Me section using facts the owner wants to share, one specific sentence in each project card explaining what the owner did or learned, and a short privacy note. The GitHub link already works as a contact method. A single page per language is enough. Separate pages, a contact form and registration are unnecessary. If the owner provides their major, interests and a goal, the About Me section can be written in all three languages without inventing details.
```

### My evaluation

Comparing the content with the course brief revealed the need for a clearer personal introduction. The owner supplied the program, year and hobby. The other suggestions remained optional follow-up work.
