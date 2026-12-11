# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Madi Adilet  
**Date:** 2026-12-11

## 1. Setup

| Field | Value |
| --- | --- |
| Vibe-coding platform and plan | Codex, free workflow with no hosting, domain, or token purchase |
| Assistant | Codex |
| Exact model | not displayed |
| Stack | Static HTML and CSS |
| Languages | Kazakh, Russian, English |
| Hosting | Free InfinityFree planned, account not yet provisioned |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| Item | Description |
| --- | --- |
| Target audience | Classmates, instructors and visitors interested in coursework |
| User goals | Identify the author, read project summaries and reach GitHub |
| Scope | A portfolio with three locale editions |
| Constraints | Free InfinityFree subdomain, HTTPS, mobile and desktop |
| Risks | Unverified claims, translation drift, hosting delay |
| Exclusions | Accounts, analytics, uploads, and private contact information |

### 2.2 Requirements

| ID | Functional requirement |
| --- | --- |
| FR-01 | Display the author and a localized introduction. |
| FR-02 | Present the Python marks exercise. |
| FR-03 | Present the prompt-comparison exercise. |
| FR-04 | Present the requirements and UML exercise. |
| FR-05 | Offer links to Kazakh, Russian and English on every page. |
| FR-06 | Provide a direct link to the work heading. |
| FR-07 | Provide an outbound link to the author's GitHub profile. |
| FR-08 | Mark the current language in the navigation. |

| ID | Quality | Non-functional requirement |
| --- | --- | --- |
| NFR-01 | Responsiveness | No horizontal scrolling at viewport widths 320 and 1440 CSS pixels. |
| NFR-02 | Usability | Reach the coursework from the introduction with one action. |
| NFR-03 | Accessibility | Keyboard-usable links, visible focus, correct document language and skip navigation. |
| NFR-04 | Privacy | Publish no student ID, addresses, phones, documents, or grades. |
| NFR-05 | Security | Serve the launch site over valid HTTPS and store no credentials in source. |
| NFR-06 | Performance | Each HTML page plus shared CSS stays below 32 KiB uncompressed. |
| NFR-07 | Maintainability | All three locale pages reference the same local stylesheet. |

### 2.3 User stories and acceptance criteria

| ID | Story |
| --- | --- |
| US-01 | As a visitor, I want an introduction so I know whose site I opened. |
| US-02 | As a classmate, I want project summaries so I can see what the author practiced. |
| US-03 | As a multilingual reader, I want to switch language so I can read comfortably. |
| US-04 | As a mobile visitor, I want the portfolio to fit without sideways scrolling. |
| US-05 | As a keyboard visitor, I want to skip directly to content so I can navigate efficiently. |
| US-06 | As an interested reader, I want a GitHub link so I can find the author's public profile. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The landing page is available | I load it | I see the name Madi Adilet |
| AC-02 | US-02 | I see the introduction | I follow the work link | The work section has three projects |
| AC-03 | US-03 | I am on a locale page | I follow another locale link | The corresponding equivalent page loads with the right lang |
| AC-04 | US-04 | The viewport is 320 px wide | I load any edition | The document fits horizontally |
| AC-05 | US-05 | I load the portfolio with keyboard input | I press Tab | The visible skip link is focused |
| AC-06 | US-06 | I reach the footer | I inspect the GitHub link | It links to the public MadiAdilet profile |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Landing and navigation | US-01, US-02, US-05, US-06 | must | 1 | planned |
| Localize and test | US-03, US-04 | must | 2 | planned |
| Publish over HTTPS | NFR-05 | must | 2 | pending account |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 9d2e12a | — | Initial scope, privacy plan and PR opened |
| CP2 Design | 2026-12-11 | 3e38485 | — | Sitemap, wireframes and interaction sources |
| CP3 Prototype | 2026-12-11 | b9aed7f | — | First static version |
| CP4 Quality | 2026-12-11 | ee30488 | — | Browser tests, axe and visual correction |
| CP5 Launch | 2026-12-11 | ce96015 | — | Recorded public screenshots and the owner’s Firefox HTTPS check |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction | yes | yes | yes | Name in course repository, Madi Adilet | Personal portfolio requested by user |
| About me | yes | yes | yes | Degree program, year and football interest confirmed by Madi Adilet | Approved for this portfolio |
| Marks project | yes | yes | yes | Week 01 source, Madi Adilet | Original summary, no source copied |
| Prompt project | yes | yes | yes | Week 02 source, Madi Adilet | Original summary, no source copied |
| Requirements project | yes | yes | yes | Week 03 artifacts, Madi Adilet | Original summary, no course graphics copied |
| Illustration | n/a | n/a | n/a | CSS authored for this portfolio | Original project artwork |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Name | public | Identifies the portfolio owner |
| GitHub profile | public | Provides a contact route |
| Program, study year and football interest | public | The owner provided these details for the About section |
| Student ID | omitted | Course boundary bars publication |
| Home address and phone | omitted | Unneeded for the portfolio |
| Grades and documents | omitted | Course boundary bars publication |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong | Mitigation |
| --- | --- | --- |
| Oversharing | Private data copied from coursework | Use short, original project summaries |
| Copyright | Artwork copied without permission | Draw the illustration with CSS |
| False claims | Generated claims about employment or achievements | Check statements against repository artifacts |
| Bias in generated text | Localized copy drifts in meaning | Compare three editions against the same scope |
| Account security | Credentials enter source or evidence | Keep access in the hosting account, outside Git |

### 3.4 Contact method

A link to the author's public GitHub profile lets readers find public work without a form or private contact data.

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Portfolio — index.html, kk.html, ru.html
  Introduction → work anchor → three project summaries
  About me → degree program, year and hobby
  Footer → GitHub profile
```

| Wireframe | Source |
| --- | --- |
| Desktop | [wireframe-desktop.puml](design/wireframe-desktop.puml) |
| Mobile | [wireframe-mobile.puml](design/wireframe-mobile.puml) |

### 4.2 Diagrams

| Diagram | Kind | File |
| --- | --- | --- |
| Behaviour | sequence | [language-navigation.puml](design/language-navigation.puml) |
| Structure | component | [components.puml](design/components.puml) |

### 4.3 Architecture

| Field | Design |
| --- | --- |
| Page or component structure | Three semantic documents share one stylesheet. |
| Navigation | Normal links reach work and GitHub. |
| Language switching | Relative links load equivalent locale documents. |
| Storage | The selected locale lives in the URL. |

### 4.4 Design decisions

| # | Decision | Alternative | Trade-off |
| --- | --- | --- | --- |
| 1 | One HTML document per locale | JS dictionaries | Repeated markup, with independent shareable URLs |
| 2 | CSS illustration | Raster photo | Smaller asset footprint, with an abstract visual |

### 4.5 Reused components

| Component | Source | Licence |
| --- | --- | --- |
| None | Original page and CSS | Original project material |

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

First site output committed unchanged: `b9aed7f`. The implementation was requested in the same Codex thread as the assignment brief. The final user instruction that started code work was `сделай`. There was no separate implementation prompt of 30 words. See [AI evidence](ai-evidence.md) for provenance and its limits.

### 5.2 Clean-up of the generated code

| Review area | Finding |
| --- | --- |
| Unused code | No runtime JavaScript or build output is needed. |
| Placeholder | The public name and project summaries are populated. |
| Fabricated | Coursework statements are limited to the three exercises in this repository. |
| Exposed secrets | Deployment photos, documentation and credentials are outside the web source. |
| Unnecessary packages | Browser tools are used for verification only. |
| Rendering | Replaced unsupported arrow glyphs after the first Chromium screenshot. |

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | kk | ru | en |
| --- | --- | --- | --- | --- |
| Language landmark | navigation | Тіл | Язык | Language |
| Skip to main | navigation | Мазмұнға өту | Перейти к содержанию | Skip to content |
| Work action | button | Жұмыстарымды көру | Посмотреть работы | Explore my work |
| Author | content | Мәди Әділет | Мади Адилет | Madi Adilet |
| Work section | content | Таңдаулы оқу жұмыстары | Избранные учебные работы | Selected coursework |
| About heading | content | Өзім туралы | Обо мне | About me |
| Project 1 | content | Python-да бағаларды талдау | Анализ оценок на Python | Python marks analyzer |
| Project 3 | content | Талаптар және UML | Требования и UML | Requirements and UML |
| Page title topic | metadata | Бағдарламалық инженерия тәжірибесі | Практика программной инженерии | Software engineering practice |

There are no forms and no application-level validation messages. Missing-page error text is supplied by the host.

### 6.2 Review and encoding

| Item | Evidence |
| --- | --- |
| How I reviewed | Codex compared the scope and three project summaries. Owner language review is pending. |
| How the switch | Each navigation points to the equivalent portfolio document. |
| lang | Every HTML root has its native language code. |
| UTF-8 | All three pages declare UTF-8 and Chromium detected it. |

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

| Criterion | Implementation | Tests | Result |
| --- | --- | --- | --- |
| AC-01 | Hero and heading | T-01 | PASS |
| AC-02 | Work anchor and cards | T-02 | PASS |
| AC-03 | Locale navigation | T-03 | PASS |
| AC-04 | Shared responsive CSS | T-04, T-05 | PASS |
| AC-05 | Skip link and focusable main | T-08, T-13 | PASS |
| AC-06 | Footer profile link | T-06 | PASS |

### 7.2 Executed tests

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | Navigation | Load English landing page | Author is visible | Author is visible | PASS | Local Chromium |
| T-02 | Navigation | Click the work link | Work anchor and three cards | Work anchor and three cards | PASS | Local Chromium |
| T-03 | Language switching | Follow locale links with scripts disabled | All editions have the correct lang and current link | All editions have the correct lang and current link | PASS | Local Chromium |
| T-04 | Responsive layout | Measure every locale at 320px | No horizontal overflow | No horizontal overflow | PASS | Local Chromium |
| T-05 | Responsive layout | Measure desktop cards | Three cards share one row | Three cards share one row | PASS | Local Chromium |
| T-06 | Links | Inspect footer destination | Public author profile | Public author profile | PASS | Local Chromium |
| T-07 | Forms | Inspect each edition for data entry | No form or inputs as defined in scope | No form or inputs as defined in scope | PASS | Local Chromium |
| T-08 | Accessibility | Press Tab and Enter on each edition | Skip link focuses main | Skip link focuses main | PASS | Local Chromium |
| T-09 | Browser compatibility | Load all editions in a fresh Chromium context | Localized titles and UTF-8 | Localized titles and UTF-8 | PASS | Local Chromium |
| T-10 | Error handling | Request a missing resource | HTTP 404, followed by successful home load | HTTP 404, followed by successful home load | PASS | Local Chromium |
| T-11 | Performance | Measure page plus stylesheet | Each edition below 32 KiB | Each edition below 32 KiB | PASS | Local Chromium |
| T-12 | Maintainability | Inspect page stylesheet references | Each edition uses the same CSS | Each edition uses the same CSS | PASS | Local Chromium |
| T-13 | Accessibility | Run axe-core on every locale | Zero rules violations | Zero rules violations | PASS | Local Chromium |

| T-14 | Deployed-site | Request the public root and release assets over HTTPS | HTTP 200 and deployed files | HTTP 503 from cloud proxy | FAIL | Cloud HTTPS, 2026-12-11 |

### 7.3 Automated checks

| Tool | Scope | Result |
| --- | --- | --- |
| Playwright with Chromium | Responsive layout, navigation, keyboard tests, UTF-8 and missing pages | 13 passed including the axe check |
| axe-core 4.10.3 | All three locale pages | No reported violations |
| PlantUML 1.2025.4 | Diagram and wireframe sources | All five sources rendered as SVG |

Exact browser output is in [local-tests.md](evidence/local-tests.md). These are two lines from that run.

```text
| T-12 | Maintainability | Inspect page stylesheet references | Each edition uses the same CSS | Each edition uses the same CSS | PASS | Local Chromium |
| T-13 | Accessibility | Run axe-core on every locale | Zero rules violations | Zero rules violations | PASS | Local Chromium |
```

The local screenshots are [English](evidence/local-lang-en.png), [Kazakh](evidence/local-lang-kk.png), [Russian](evidence/local-lang-ru.png), and [mobile](evidence/local-mobile.png).

### 7.4 Manual user test

| Tester (role) | What they tried | What they found | Follow-up |
| --- | --- | --- | --- |
| Friend | Look for the About section | About is below the project cards and easy to miss | Add a direct link near the top of the page in a later revision |
| Friend | Locate the GitHub link | The link looks too small | Make the link text larger and increase the tap area in a later revision |

The owner relayed these observations. The device and browser were not reported. The published release still uses the tested layout.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Browser PASS (owner) | Firefox reported a secure connection on all three public language pages. Cloud retest returned proxy HTTP 503. |
| Input validation | Out of scope | The site has no forms or inputs, verified by T-07 |
| Secret handling | Reviewed | Static source and deployment manifest contain no credentials |
| Authentication | None | All portfolio pages are public |
| Graceful failure | Local PASS | T-10 confirms a missing page returns 404 and home remains available |
| Backup | Source in Git | The open PR stores the source independently of hosting |

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | What the agent used |
| --- | --- |
| Requirements | The assignment brief and the archive's structural checker |
| Repository map | Weeks 01–03 as content sources and `tsis-01/` for the deliverable |
| Constraints | No published student ID, no invented credentials or evidence, no paid hosting |
| Relevant files | Prototype HTML/CSS, UML, smoke tests, and generated screenshots |

### 8.2 The agentic review

Codex reviewed the rendered prototype and exercised the requirements through Playwright, axe-core and PlantUML. This was a review within the same session. There is no separately recorded review prompt or independent agent transcript.

### 8.3 Suggestions and decisions

| # | Finding or proposed change | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | FR-05 Preserve direct locale links | accepted | Shareable locale URLs work without JavaScript | T-03 |
| 2 | NFR-03 Keep the focusable skip target | accepted | Keyboard readers can skip the repeated navigation | T-08 |
| 3 | Verify all three editions with axe-core | accepted | Language-independent scan of the final rendered pages | T-13 |
| 4 | Replace missing decorative arrow glyphs | corrected | The first desktop rendering showed placeholder squares | CSS arrow and updated screenshots |
| 5 | Add a contact form | rejected | It would expand scope and require storing visitor data | FR-07, T-07 |

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| Field | Value |
| --- | --- |
| Public URL | https://adilet.infinityfreeapp.com/ (verified manually by the owner) |
| Final commit | `4dd5e4fbf7157b11a80600bb571925af37a0cdd0` |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-11 (owner verification) |
| Hosting limitations | The environment allowlisted the hostname on 2026-12-11. The proxy established the HTTPS tunnel, then returned HTTP 503 after the upstream connection terminated. |
| Known limitations | Static content, no form, no user accounts, owner language review pending |

### 9.2 Checks on the deployed site

The owner reported that the public portfolio worked in their browser and supplied [desktop](evidence/launch-desktop.png) and [mobile](evidence/launch-mobile.png) screenshots, plus [English](evidence/lang-en.png), [Russian](evidence/lang-ru.png) and [Kazakh](evidence/lang-kk.png) views. The desktop capture shows the public hostname. The language captures show localized coursework headings and interface text. The mobile capture shows the single-column layout. These are user captures of the deployment.

The owner opened all three public language pages in Firefox and reported a secure connection on each. A screenshot in the project chat shows the Firefox secure connection indicator for the InfinityFree hostname.

Independent HTTPS requests to the root and several release files returned HTTP 503 from the cloud proxy. Its upstream connection terminated before the origin response. The owner also confirmed that the latest About section about the third year of study and football appears in all three languages. The release tag identifies the repository revision containing those site files. Independent byte-for-byte comparison, certificate inspection and exhaustive navigation testing remain unverified. Section 7.3 links to separate local browser checks.

### 9.3 Checks I am keeping as FAIL or ERROR

The [official checker](evidence/official-checker.txt) reported 20 PASS, 6 FAIL and 0 ERROR.

- **A1** 0 complete exchanges, 6 needed (phase, tool, date, context, a prompt of 10+ words, the response of 30+ words, an evaluation of 20+ words); no complete exchange for: planning, implementation, testing, debugging, refactoring, review.
- **L7** section 5.1: the exact initial prompt (30+ words).
- **L8** section 6.1: no element of kind validation.
- **L13** section 8.2: the review prompt (15+ words).
- **L14** section 9.2: PASS or FAIL for every language, every navigation, every asset, every form, mobile.
- **L15** section 10: 53 words, the task asks for 400-600.

## 10. Reflection

The student needs to write the 400–600-word personal reflection after reviewing the work. Useful points to discuss are the choice of static locale pages, the arrow rendering issue seen only in a screenshot, what axe can and cannot measure, the privacy boundaries, and the difference between local evidence and a verified launch.
