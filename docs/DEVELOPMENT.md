# Working on Study Flow

How to run the app, where things are in the code, how the content is checked, and what has to stay the same so nobody loses their saved progress. The [README](../README.md) says what the app is, and [content/WRITING.md](../content/WRITING.md) says how to write a lesson.

## Setup and commands

You need Node.js. The deploy uses Node 22. On Node 22, `npm ci` prints one warning (`ts-fsrs` asks for Node 24 or newer) and still works.

```bash
npm ci               # install exactly what package-lock.json lists
npm run dev          # check the content, then serve on http://localhost:5173
npm run content      # only check and pack content/ into src/generated/
npm run build        # content check, type check (tsc -b), production build in dist/
npm run preview      # serve dist/ on http://localhost:4173 (build first)
npm run lint         # oxlint; one old warning in src/core/Sources.tsx is known
npm run links        # test every link in the roadmap files (needs open internet)
```

- To see the app on a phone on the same Wi-Fi: `npm run dev -- --host`, then open the Network address it prints.
- `src/generated/` is built by `npm run content` and ignored by git. Never edit or commit it. A fresh clone doesn't type-check until the content script has run once.
- There are no unit tests. The checks are `npm run build` (content rules, types, bundle), `npm run lint`, and looking at the screens.

**Deploy:** every push to `main` runs `.github/workflows/deploy.yml`: `npm ci`, then `npm run build` with `BASE_PATH=/study-flow/`, then GitHub Pages. The live site is https://bluwry.github.io/study-flow/. The old address under the previous username is dead. `.github/workflows/links.yml` runs the link check on the 1st of each month and by hand from the Actions tab. Sites that block bots are listed as "could not check", which is not a failure.

## Stack

React 19, TypeScript, Vite, React Router with hash routes, plain CSS in one file (no Tailwind, no component library), `react-markdown` with KaTeX for maths, Mermaid for diagrams, `ts-fsrs` for flashcard timing, `vite-plugin-pwa` for install and offline use. There is no server, no account, no analytics and no API key. Everything a student does stays in their browser.

## Where things are

```
content/
  subjects/<course>/subject.yaml        one course: title, semester, exam date, lesson order, exam scope
  subjects/<course>/topics/<id>.md      one lesson, with <id>.fr.md as its French twin
  exams/<course>/<name>.md              past papers, TDs and revision sheets, solved
  roadmaps/<path>/roadmap.yaml          a job path, skill track or goal, with stages
  roadmaps/<path>/resources.yaml        links and exercises for its stages
  roadmaps/<path>/topics/<id>.md        lessons that belong to that path
  WRITING.md                            how to write a lesson. Read it before touching content.

scripts/build-content.ts                reads content/, checks it, writes src/generated/
scripts/check-links.ts                  the link check

src/App.tsx                             shell, navigation, routes
src/types.ts                            the shape of all content
src/index.css                           every style and every theme
src/core/
  config.ts                             kinds of subject, lesson versions, year and semester groups, review limits
  content.ts                            loads content, picks English or French, loads lesson text per course
  progress.ts                           saved progress
  prefs.ts                              saved look and reading settings, and the list of themes
  srs.ts                                flashcards: card keys, which cards are due, scheduling
  i18n.ts                               French text for buttons and screens (the English text is the key)
  RichText.tsx                          turns lesson Markdown into the page
  lessonParts.ts                        recognises "Worked example", "Common mistakes"... and styles each part
  Outline.tsx, lessonPlace.ts           "On this page" list, and the place where reading stopped
  Diagram.tsx                           Mermaid
  graphSpec.ts, GraphFigure.tsx         graph blocks: parser and drawing
  StepThrough.tsx                       Back and Next frame, and steps blocks
  subjectIcons.ts                       the small drawing for each course
  exerciseReview.ts                     roadmap exercises marked as missed, back after 3 days
src/features/<name>/index.tsx           one folder per screen, picked up automatically
  today, library, exams, search, settings, quiz, review, paths
  library/screens.tsx                   course, roadmap and lesson pages
  library/shelves.tsx                   the Courses tab
  library/LessonMap.tsx                 the "In this lesson" box
src/visuals/                            interactive widgets used inside lessons, French text in fr.ts
```

**Addresses** (all after `#`): `/`, `/courses`, `/courses?shelf=beyond`, `/subject/:id`, `/roadmap/:id`, `/topic/:id`, `/exams`, `/exam/:id`, `/quiz`, `/review`, `/search`, `/settings`, `/settings/look`, `/settings/study`, `/settings/exams`, `/settings/data`. Example: `http://localhost:4173/#/topic/stp`.

**A new screen** is a folder with an `index.tsx` that default-exports a `Feature` (`src/core/feature.ts`). No other file changes. Keep the phone bar at five tabs or fewer.

**New text in the interface** goes through `useT()`: write the English in the component and add the French to `src/core/i18n.ts` (or `src/visuals/fr.ts` for a widget).

## How content works

### Courses

A `subject.yaml` looks like this. Only `id` is strictly required, but set the others too.

```yaml
id: networking                  # never change it once published
title: Switched Networks & Network Services
title_fr: "Réseaux commutés et services réseau"
kind: course                    # labels are in src/core/config.ts
lang: en
semester: L2 S1                 # read by the groups in config.ts
exam_date: 2027-01-09           # leave out when there is no exam to count down to
source: one line on where the course comes from
sources:                        # shown under "Sources"; link, never upload, course files
  - title: Chapitre 2, protocole STP
    url: https://...
exam_scope:                     # what the teacher announced, shown at the top of the course
  date: "2026-12-10"
  en: ["All four chapters..."]
  fr: ["Les quatre chapitres..."]
exam_focus: [stp, vlan-trunking]   # listed under "On the exam"
not_on_exam: [rip]                 # listed under "Not on this exam"; the rest is "Also useful"
topics: [stp, vlan-trunking, rip]  # lesson ids in teaching order
```

- `status: coming-soon` marks a course with no lessons yet. It must list no topics.
- `icon:` picks a drawing from `subjectIcons.ts`.
- The groups "This year (L2)" and "First year (L1)" are fixed in `src/core/config.ts`. They need a change when the school year changes.

### Lessons

One file per lesson. `content/WRITING.md` is the full guide. In short:

- Header: `id`, `title`, `lang`, `minutes`, `tags`, `prereqs`. The id must be unique across courses and roadmaps.
- `## Learn` is the regular lesson: opening, one `###` per idea with an example right away, check-yourself questions, `### Worked example: ...`, `### Common mistakes`, `### In one sentence`.
- `## Learn (beginner)` is the step-by-step version for someone starting from zero: `### What you will be able to do`, `### Step 1: ...`, `### Exam recipe: ...`, `### Exam-style exercise, solved slowly`, `### Remember this`.
- Then `## Key points`, `## Explain it back`, `## Cards`, `## Quiz`, `## Practice`.
- Those `###` names matter. `lessonParts.ts` recognises them in English and French to style, number and list each part.

Cards are `Q:` and `A:` on two lines with an empty line between cards, or `term :: definition` on one line. A quiz question is `### Question`, then `- [ ]` and `- [x]` options, then an optional `> explanation`.

### French twins

`<id>.fr.md` next to a lesson has only `id`, `title` and `lang: fr` in its header, written in informal French ("tu"). The French headings are in `WRITING.md`. Any fix to a lesson goes in both versions and in both languages.

- Same number of cards, in the same order. The content check fails otherwise.
- Never reword the question of an existing English card. Add new cards at the end of `## Cards`, in both files.

Every course lesson has a French twin. Roadmap lessons are in English only and show in English when the app is in French.

### Exam pages

Header: `id`, `subject`, `type` (`past-exam` or `revision-sheet`), `kind` (`ds`, `td`, `exam`), `year`, `session`, `duration_min`, `lang`, `source`. Then `## Terms` (`trame :: frame`) and one `### Exercice ...` per exercise, each with a `topics: [lesson-id]` line, the question as it was set, and the solution in `<details><summary>Solution</summary>`.

Questions stay in their original language and solutions are in English. An exam can have a full French twin, `<name>.fr.md` with the same `id` and the same exercises in the same order. Three probability series have one so far.

### Figures

- **`graph` block:** graphs, trees, networks and automata, with `step:` lines to walk through an algorithm. `WRITING.md` has the whole syntax. Example:

  ````
  ```graph
  start q0
  final q1
  q0 at 0 0
  q1 at 1.5 0
  q0 -> q0 b
  q0 -> q1 a
  step: Start in q0.
  focus q0
  step: Read **a**, move to q1.
  plain q0
  focus q1
  ```
  ````

- **`steps` block:** Markdown tables that change one step at a time. Mark the changed cell with `<mark>`.
- **`mermaid` block:** flowcharts, sequences, classes, states. Draw top to bottom, because wide diagrams are unreadable on a phone. Set a small width for `xychart`.
- **`<figure class="fig"><svg viewBox="0 0 340 ...">`:** hand-drawn figures. Use the `f-` classes in `src/index.css` (`f-box`, `f-a`, `f-line`, `f-head`, `f-m`, `f-s`...), never fixed colours, so every theme works.
- **`<visual name="..."></visual>`:** a React widget from `src/visuals/`. The names are listed in `src/visuals/index.tsx`.
- Put a `<p class="caption">` line under a figure saying what to notice.

### What `npm run content` stops on

Missing or repeated ids, a missing title or `## Learn`, a card or quiz it can't read, a quiz with no right answer, a French twin with a different number of cards or exercises, a lesson, exam, prerequisite or roadmap that points at something that doesn't exist, a coming-soon course with lessons, a check listed twice in one roadmap, and a resource without an `https://` link. It also prints readability tips for paragraphs over 60 words and sentences over 28. Those are tips, not errors.

It does not check that the maths, code or facts are right, or that the French says the same as the English.

### Traps already met

- `$maths$` doesn't render inside `<summary>` or inside a raw HTML tag such as `<p class="caption">`. Use plain symbols there.
- A `|` inside maths in a Markdown table breaks the table. Write `\lvert x \rvert`.
- Keep the empty lines after `<summary>` and before `</details>`, or the Markdown inside isn't formatted.
- Split long display formulas with `aligned`, so they fit a phone.
- A `<li>` that scrolls loses its bullet, a flex `<summary>` breaks code into columns, and a grid column needs `minmax(0, 1fr)` or wide content stretches the page. All three are fixed in the app, so don't bring them back.
- An exam `session` with a comma can show a double comma in the page name (`src/features/exams/names.ts`).

### Job paths, skill tracks and goals

Each is a `roadmap.yaml` whose `kind` is `career`, `track`, `project` (a goal) or `practice`. `order` sorts them, `needs_first` and `goes_with` link them, `job_ready` holds the honest "Getting hired" section. A stage has `title`, `hours`, `goal`, `topics`, `checks`, `project`, `resources`, `questions`, and optionally `done_in` (already taught in another path) or `moonshot: true` (the final challenge, last stage only).

## Saved progress

Everything is in the browser's `localStorage`, on that device and that web address only.

| Key | What it holds |
| --- | --- |
| `study-flow:progress:v1` | Cards, answers, lessons read, quiz scores, "explain it back", roadmap ticks, own exam dates, new cards per day, chosen goal |
| `study-flow-prefs` | Theme, font, sizes, language, reading settings |
| `study-flow:lesson-level` | Regular or step-by-step version |
| `study-flow:lesson-place` | Where reading stopped, newest 60 lessons |
| `study-flow-exercise-review` | Roadmap exercises to redo |
| `study-flow-answer:<task text>` | Own answers to roadmap exercises |

The backup file in Settings > Data and install holds only the first row.

**These must stay the same, or saved progress is lost:**

- The `localStorage` key names above.
- Lesson ids. They key cards, lessons read and quiz scores. A file can move to another folder if its id stays.
- The English question of a card. A card is saved under its lesson id plus a hash of that question. Fixing the answer is safe.
- Course ids (own exam dates, chosen course) and roadmap ids.
- The exact text of a roadmap check and of a roadmap exercise task.

New fields in progress go into the `Progress` type and `empty` in `progress.ts`. `normalize()` fills them in for old saves. Never rename a field without converting the old one.

Two rules of behaviour to keep: a lesson counts as read only after its end was reached and 15 seconds have passed, and new cards come only from lessons already read, with exam courses first.

## Themes and layout

| Setting | On the page | Look |
| --- | --- | --- |
| Match my phone | `data-theme="system"` | Light or Dark |
| Light | `light` | Blue ink on pale paper, yellow highlighter |
| Dark | `dark` | iOS style dark grey `#1C1C1E`, off-white text |
| Mono Ice | `mono` | Black page, one ice-blue accent, square corners |
| Cahier | `cahier` | French school notebook, handwritten titles |
| Focus | `focus` | Calm grey page, one amber accent |
| Focus Night | `focus` plus `data-shade="night"` | The same rules on a dark page |

- Colours are CSS variables at the top of `src/index.css` and in each theme's block (`--paper`, `--surface`, `--ink`, `--muted`, `--rule`, `--blue`, `--highlight`...). Use them everywhere. Never write a fixed colour in a component or lesson.
- A new theme needs its entry in `prefOptions.theme` and the `Prefs` type, the browser bar colour in `applyPrefs()`, its variables in `index.css`, a French name, and an exception in the `prefers-color-scheme: dark` blocks if it must not follow the phone.
- **Focus rule: one lit spot per screen.** Full amber goes only on the next thing to do: Up next on Today, Continue on a course, the nearest exam in Courses, the next exam day in Exams. Other exam items get a thin amber edge or outline. Finished and off-exam items fade by losing colour, never by opacity, so text keeps WCAG AA contrast.
- Reading settings (line spacing, line length, contrast, motion, text size) are `data-` attributes on `<html>`. New styles must work with all of them, and movement stays off under reduced motion.
- The phone comes first. The bottom bar becomes a sidebar at 900 px, and the outline moves beside the text at 1260 px (1420 px with long lines).
- Nothing may be wider than the screen. Wide maths, tables and figures scroll inside their own box.

### Checking screens

Build, run `npm run preview`, and look at the changed screens:

1. At 320, 390, 900 and 1366 px wide.
2. In Light, Dark, Mono Ice, Cahier, Focus and Focus Night.
3. At 320 px with extra large text, once with high contrast, and once in French.
4. Compare `document.documentElement.scrollWidth` with `innerWidth`. It must not be larger.

Settings can be set in the console, for example `localStorage.setItem('study-flow-prefs', JSON.stringify({ theme: 'mono', size: 'xlarge', lang: 'fr' }))`. Reload afterwards, because they are read once at start. Earlier checks used headless Chromium, not real phones or Safari.
