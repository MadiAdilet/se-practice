# TSIS #01 — AI Evidence

The interaction occurred in a single Codex chat. The user supplied the assignment wording, asked what to do, then sent the exact implementation authorization:

```text
сделай
```

The response included direct repository edits and commands rather than one textual response containing the site. The project uses the actual Git artifacts as output evidence. This document is a provenance index, with the six available turns documented below and the formal evidence requirement only partially met.

| Phase | Verifiable output |
| --- | --- |
| Planning | CP1 commit `9d2e12a` and complete baseline in CP2 commit `e6e71cf` |
| Design | `design/` sources in CP2 |
| Implementation | First unedited site tree in `b9aed7f` |
| Testing | Browser test code and results in `tests/smoke.cjs` and `evidence/local-tests.md` |
| Debugging and refactoring | Replace arrows that appeared as missing glyphs in Chromium |
| Review | Report section 8 records the review performed in the same Codex session |

Each entry leads with an English translation of the prompt. The original quotations below the translations are the historical record. The six entries transcribe actual user messages and the corresponding final answers in this thread. The planning and implementation prompt blocks include the verbatim opening excerpt of the task brief followed by the respective follow-up. The planning answer is excerpted and the implementation answer is the final report after repository edits. Several prompts were short follow-ups that depended on the chat history. Evaluations are Codex notes, with student review pending.

## Exchange 1

| Field | Value |
| --- | --- |
| Phase | Planning |
| Date | 2026-12-11 |
| Tool | Codex |
| Context | The user pasted the assignment brief and asked how to approach it. |

### Prompt

**English translation**

> Using the assignment brief below, what do I need to do?

**Original prompt**

```text
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)

Build and publish your own personal website through a documented vibe-coding workflow:\
requirements, design, coding, testing, review and launch as one traceable process.\
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.\
A website without verifiable engineering evidence is incomplete. The report is Markdown in\
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.

что нужно сделать
```

### Response

```text
Нужно сделать **личный сайт на казахском, русском и английском**, опубликовать его на бесплатном поддомене InfinityFree с HTTPS и показать в GitHub, как ты прошёл путь от требований до запуска. **Сдаётся ссылка на открытый pull request**, а в самом PR должны быть сайт, отчёт и проверяемые доказательства работы.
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

**English translation**

> Carry out the assignment described in the brief below.

**Original prompt**

```text
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)

Build and publish your own personal website through a documented vibe-coding workflow:\
requirements, design, coding, testing, review and launch as one traceable process.\
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.\
A website without verifiable engineering evidence is incomplete. The report is Markdown in\
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.

сделай
```

### Response

```text
Собрал трёхъязычный сайт, отправил коммиты CP1–CP4 в ветку `tsis-01` и оставил [PR №15 — TSIS 01 - Personal Website](https://github.com/MadiAdilet/se-practice/pull/15) открытым.

В PR есть сайт, отчёт, макеты, UML, локальные скриншоты и результаты проверок. **Все 13 локальных тестов прошли**, включая переключение языков, мобильную ширину, клавиатурную навигацию и axe-core. Официальный чекер показал **15 из 26**, валидатор декларации — **11 из 14**. Оставшиеся пункты перечислены в [отчёте](https://github.com/MadiAdilet/se-practice/blob/tsis-01/tsis-01/report.md). Студенческий ID и группу в публичной декларации оставил пустыми.

**CP5 ещё открыт.** Для публикации нужен активированный бесплатный сайт InfinityFree. Панель из облачной среды вернула 403. Подготовил [ZIP для загрузки](/workspace/artifacts/tsis-01-infinityfree.zip) с четырьмя файлами сайта. Когда появится публичный HTTPS-адрес, пришли его сюда для проверки страниц, скриншотов, тега и обновления PR. Пароль и FTP-данные в чат не нужны.

Перед сдачей также остаются твоя проверка переводов, тест с другим человеком, шесть документированных AI-обменов и личная рефлексия на 400–600 слов.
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

**English translation**

> The only comments were that the About Me section was at the bottom and that the GitHub link seemed too small.

**Original prompt**

```text
замечаний только то что обо мне находилось снизу и гит как будто слишком маленький
```

### Response

```text
Записал оба замечания в раздел **7.4** и обновил [PR №15](https://github.com/MadiAdilet/se-practice/pull/15). В отчёте предложил добавить ссылку «Обо мне» в начале страницы и сделать ссылку на GitHub крупнее. Опубликованную версию сайта пока не менял.

Проверка пользовательского теста прошла. Общий результат чекера — **20 из 26**.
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

**English translation**

> Why does “.html” get added to the URL when I switch languages, for example at https://adilet.infinityfreeapp.com/kk.html?

**Original prompt**

```text
почему когда я меняю язык  у меня прибовляется приставка html в ссылке [https://adilet.infinityfreeapp.com/kk.html](https://adilet.infinityfreeapp.com/kk.html)
```

### Response

```text
Это нормально. Сайт сделан из трёх отдельных HTML-страниц. Переключатель языка открывает нужную страницу:

- **English** — `/` (хостинг автоматически открывает `index.html`)
- **Қазақша** — `/kk.html`
- **Русский** — `/ru.html`

`.html` — расширение файла. Если по адресу `/kk.html` открывается казахская версия, переключатель работает как задумано.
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

**English translation**

> 1. Third year in Computer Engineering and Software. 2. Football. I think I would rather leave the remaining questions unanswered.

**Original prompt**

```text
1 втипо 3 2футбол  и думаю на остальные вопросы не хочу отвечать
```

### Response

```text
Добавил в [PR №15](https://github.com/MadiAdilet/se-practice/pull/15) блок **«Обо мне»** на казахском, русском и английском. «ВТиПО 3» понял как третий курс по специальности «Вычислительная техника и программное обеспечение». Из увлечений указал футбол. Все 13 локальных проверок прошли.

Чтобы блок появился на публичном сайте, распакуй [обновлённый ZIP](/workspace/artifacts/tsis-01-infinityfree.zip) и замени четыре файла в `htdocs` на InfinityFree. Из моей облачной среды сайт по-прежнему возвращает `503`, поэтому публичную версию я пока не подтвердил.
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

**English translation**

> Everything works correctly, but I feel like the website might need something more. Is what it already has enough to meet the assignment requirements?

**Original prompt**

```text
все работает правильно но кажется как будто сайт нужно дополнить или это хватает по условию задачи
```

### Response

```text
**Я бы немного дополнил сайт.** По структуре его хватает: есть три языка, мобильная версия, три учебных проекта и ссылка на GitHub. Но сейчас он больше похож на витрину учебных работ. В разделе 2 задания перечислены и сведения о тебе: обучение в KBTU и специальность, предыдущая школа, интересы, достижения, занятия вне учёбы и будущие планы. Там же нужна короткая заметка о приватности. [README задания](https://github.com/MadiAdilet/se-practice/blob/tsis-01/tsis-01/README.md#2-boundaries--read-these-before-you-write-a-single-page)

Я бы оставил текущий дизайн и добавил на всех трёх языках:

- **«Обо мне»** — 3–5 предложений об учёбе, интересах и планах. Школу и достижения указывай, только если готов опубликовать эти сведения.
- **В карточках проектов** — по одному конкретному предложению о том, что ты сделал или чему научился. Репозиторий уже даёт материал: обработка данных в Python, сравнение ответов ИИ тестами и моделирование требований в UML.
- **Внизу страницы** — короткую заметку о приватности: сайт не собирает данные посетителей через формы и не использует аналитику. Ссылка на GitHub уже подходит как способ связи.

Для этого хватит одной страницы на язык. Отдельные страницы, форма связи и регистрация не нужны. Если напишешь специальность, пару реальных интересов и цель после учёбы, я смогу составить блок «Обо мне» на трёх языках без выдуманных деталей.
```

### My evaluation

Comparing the content with the course brief revealed the need for a clearer personal introduction. The owner supplied the program, year and hobby. The other suggestions remained optional follow-up work.
