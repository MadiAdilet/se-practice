# TSIS 01 — Personal Website

## 1. Project

A small trilingual portfolio for Madi Adilet, based on coursework represented in this repository. Implementation and documentation are AI-assisted, with the publication and defence decisions reserved for the student.

## 2. Requirements

Visitors should be able to identify the author, understand the coursework, and find the author's GitHub profile. The audience is classmates, instructors, and readers interested in the projects.

| ID | Priority | Acceptance criterion |
| --- | --- | --- |
| R1 | Must | English, Kazakh, and Russian pages have equivalent content and the correct document language. |
| R2 | Must | Visitors can switch language and reach the work section using a keyboard, without JavaScript. |
| R3 | Must | Desktop and mobile layouts display the same projects without horizontal overflow at 320 px. |
| R4 | Must | The site presents confirmed coursework and includes no private contact details, documents, or student identifiers. |
| R5 | Must | The production site is available on a free InfinityFree subdomain with a valid HTTPS certificate. |
| R6 | Should | A visitor can reach the author's GitHub profile without submitting personal data. |

## 3. Agile plan, content, privacy, and ethics

CP1 defines requirements and scope. CP2 maps navigation and layouts. CP3 delivers a functional static prototype. CP4 validates parity, responsive layout, navigation and privacy. CP5 accepts a production deployment only after its HTTPS checks pass.

Content draws on the three weekly exercises in this repository. The site describes what was practiced and avoids claims about grades, employment, or qualifications. The project uses the public GitHub handle as its contact route. No forms, tracking, third-party images, or embedded documents are planned. Publish only the site directory. Keep the report, design, and test evidence in Git.

## 4. Design and UML

The [sitemap and wireframes](design/sitemap.md) define the shared content structure and mobile reading order. The [use-case diagram](design/use-cases.puml) defines visitor goals. The [sequence diagram](design/language-navigation.puml) follows a locale request through the browser and static host.

The visual design uses an oversized name, a warm paper background, blue accents, and a geometric illustration inspired by the three study exercises. Explicit locale links keep the page address shareable and navigation functional with scripts disabled.
