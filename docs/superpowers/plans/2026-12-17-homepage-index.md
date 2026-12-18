# Homepage Projects Index Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the pitch-first homepage with a projects-first index of all twenty projects, grouped like the World map, plus a compact About panel.

**Architecture:** Static HTML and one shared stylesheet. The homepage keeps the existing header, footer, scene gradient and last-push panel. Hero, Expertise, spec sheet and Contact band are replaced by an intro, a grouped project index, an aside (World card and last push) and an About panel. A Node stdlib test file pins the structure; the look is verified in the browser.

**Tech Stack:** HTML, CSS, the existing vanilla `assets/site.js`, Node 24 `node:test` (stdlib only) for checks, Python 3 `scripts/last_push.py` (unchanged).

**Spec:** `docs/superpowers/specs/2026-12-17-homepage-index-design.md`

## Global Constraints

- No build step, no framework, no npm dependency. The test file imports only `node:` modules.
- Content renders with JavaScript off.
- Project links stay root-relative (`/jerlang/`); whyx stays `https://whyx-sxzp.onrender.com/`.
- Files keep CRLF line endings (`core.autocrlf` is `true`; edit normally, don't convert).
- `index.html` keeps exactly one `<!-- lastpush:start -->` and exactly one line equal to six spaces + `<!-- lastpush:end -->`, start before end. `last_push.py` matches that literal line.
- Class names the script writes stay: `recent__head`, `recent__list`, `recent__when`, `recent__what`.
- One sans (`--sans`) for headings and body plus `--mono`. No `--display` serif.
- Small-text floor stays `--fs-label: 12px`.
- Every kicker rule is aqua. No pink on the homepage.
- Commit messages follow the repo style: sentence-case imperative, no prefix, then a blank line and this trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- **The daily CI rewrite.** The bot replaces the block between the markers every morning. If the end marker's indentation changes, the job exits non-zero and the panel freezes. Pinned by `lastpush markers survive` (Task 3).
- **Phones at 390px.** Long names ("The Amazing Digital Circus") and long paths must wrap, not scroll sideways. Pinned by a browser check, `scrollWidth <= innerWidth` at 390 (Task 4).
- **JavaScript off.** The no-js page must show every row; no entrance animation may leave rows at `opacity: 0`. Pinned by `no hidden-until-js rule touches new blocks` (Task 4).
- **The 404 page** is built on `.contact*` and `.notfound*` rules that the homepage no longer uses. Deleting them as dead CSS breaks it. Pinned by `404 keeps its styles` (Task 5) plus a screenshot.
- **Keyboard users.** Each row is a single link whose accessible name includes the project name, and focus is visible. Pinned by `every row is one named link` (Task 3) and a focus check in Task 4.

---

### Task 1: Branch, park the old work in progress, add the check file

**Files:**
- Create: `scripts/check_site.test.mjs`

**Interfaces:**
- Produces: `node --test scripts/check_site.test.mjs`, run from the repo root. It reads files only (no server). Helpers inside the file: `read(path): string`, `rows(html): {href, name, featured}[]` (parses `a.row` inside `#projects`), `navLinks(html, label): string[]` (the `href`s inside `<nav aria-label="Primary">` or `"Footer"`).

- [ ] **Step 1: Branch and stash.**
  Run: `git switch -c redesign/projects-index` and then `git stash push -m "pre-redesign WIP: serif headings and big hero diagrams" -- index.html assets/site.css`.
  Expected: `git status --short` shows only `?? .claude/`, `?? .preview/`, `?? docs/`. The stash can be recovered with `git stash list`.

- [ ] **Step 2: Write the tests.** All tests read files relative to the repo root. Constants:

  ```js
  const ORDER = {
    systems:   ["/jerlang/", "/orders-service/", "/buffy/"],
    language:  ["/morphex/", "/transcend/", "/why-lang/", "https://whyx-sxzp.onrender.com/", "/j/"],
    games:     ["/yahtzee/", "/blackjack/", "/word-chomp/", "/boggle/", "/tadc/"],
    data:      ["/earth-radio/", "/clt-almanac/", "/murmur/", "/what-changed/"],
    motocross: ["/mx-lab/", "/motobuzz/", "/saf-explorer/"],
  };
  const DETAILS = { systems: "jerlang", language: "morphex", games: "yahtzee", data: "earth-radio", motocross: "mx-lab" };
  const SLUGS = ["jerlang","orders-service","buffy","morphex","transcend","yahtzee","blackjack","word-chomp","boggle","earth-radio","clt-almanac","murmur","what-changed","mx-lab","motobuzz","saf-explorer","tadc","j","why-lang","whyx"];
  const PAGES = ["index.html", "projects/index.html", "world/index.html", "404.html"];
  ```

  Tests (name: assertion):
  - `homepage lists twenty rows in group order`: for each key of `ORDER`, `#group-<key>` exists and its `a.row` hrefs equal `ORDER[key]` exactly; the total is 20.
  - `three featured rows with stills`: exactly 3 `a.row.row--featured`, hrefs `/jerlang/`, `/orders-service/`, `/buffy/`, each containing one `img.row__shot` with a non-empty `alt`, `width="960" height="600"`, `loading="lazy"`.
  - `every row is one named link`: every `a.row` contains `.row__name` with non-empty text, `.row__path`, `.row__hook`, and no nested `<a`.
  - `group details link into the projects page`: each `#group-<key>` contains `a.index__details` with `href="projects/#<DETAILS[key]>"`.
  - `projects page cards have ids`: in `projects/index.html`, each slug in `SLUGS` appears exactly once as `id="<slug>"` on an `a.projectcard`.
  - `lastpush markers survive`: in `index.html`, `<!-- lastpush:start -->` occurs once, the line `      <!-- lastpush:end -->` (six spaces) occurs once, start comes before end, and the block contains `class="recent__list"`.
  - `headings in order`: `index.html` has exactly one `<h1`; `#projects` and `#about` each contain one `<h2`; each `#group-*` contains one `<h3`.
  - `old sections are gone`: `index.html` contains none of `data-speed`, `class="layers`, `id="expertise"`, `class="sheet`, `class="workcard`, `id="contact"`.
  - `nav is the same on every page`: for each of `PAGES`, Primary nav link texts equal `["Projects", "World", "About", "GitHub"]`, and no file in `PAGES` contains `#expertise` or `#contact"`.
  - `one sans plus mono`: `assets/site.css` contains no `--display` and no `font-family: var(--display)`.

- [ ] **Step 3: Run the tests and see them fail.**
  Run: `node --test scripts/check_site.test.mjs`
  Expected: every test fails except `one sans plus mono`, which passes because the serif lived only in the stashed changes.

- [ ] **Step 4: Commit.**
  `git add scripts/check_site.test.mjs docs/superpowers` and commit: "Add the homepage redesign spec, plan and structure checks".

### Task 2: Shared nav and project-card anchors

**Files:**
- Modify: `index.html`, `projects/index.html`, `world/index.html`, `404.html` (header `nav.nav` and footer `nav.footer__links`)
- Modify: `projects/index.html` (each `a.projectcard`)

**Interfaces:**
- Produces: on every page the Primary nav is, in order: `Projects` → `/#projects` (homepage: `#projects`), `World` → `/world/` (homepage: `world/`; world page: `./`), `About` → `/#about` (homepage: `#about`), `GitHub` → `https://github.com/slayyyyer` with `target="_blank" rel="noopener"`. Use the same relative style each page uses today. The footer nav uses the same four, plus `Back to top ↑` on the homepage only.
- Produces: `id="<slug>"` on each `/projects/` card, slug from `SLUGS` (whyx → `whyx`).

- [ ] **Step 1: Update all four headers and footers.** Drop the `nav__sm-hide` class; with four items the nav fits at 390px. Check this in Task 4.
- [ ] **Step 2: Add the ids to the twenty cards** and add `section[id], .projectcard[id] { scroll-margin-top: 100px; }` so anchored cards land below the sticky header. Extend the existing `section[id]` rule in `assets/site.css`.
- [ ] **Step 3: Run the tests.** Expected: `nav is the same on every page` and `projects page cards have ids` pass. The homepage tests still fail.
- [ ] **Step 4: Commit** "Point every nav at Projects, World, About and GitHub; anchor the project cards".

### Task 3: Homepage markup

**Files:**
- Modify: `index.html` (everything inside `<main id="top">`; the skip link)

**Interfaces:**
- Consumes: the card copy and `.stack` tags from `projects/index.html` (Task 2).
- Produces these classes for Task 4: `.intro`, `.intro__lede`, `.intro__facts`, `.index`, `.index__group`, `.index__head`, `.index__district`, `.index__count`, `.index__details`, `.index__list`, `.row`, `.row--featured`, `.row__shot`, `.row__path`, `.row__body`, `.row__name`, `.row__hook`, `.row__mark`, `.aside`, `.aside__world`, `.about`, `.about__text`. Existing classes reused: `.shell`, `.kicker`, `.label`, `.sectionhead`, `.sectionhead__sub`, `.stack`, `.btn`, `.specs`, and the `.recent*` block unchanged.

- [ ] **Step 1: Skip link** becomes `<a class="skip-link" href="#projects">Skip to projects</a>`.
- [ ] **Step 2: Intro** (`<section class="intro shell">`). Copy, verbatim from the spec:
  - `<p class="kicker">Justin Baker · Charlotte, NC</p>`
  - `<h1>I build things end to end — mostly to see if I can.</h1>`
  - `<p class="intro__lede">Principal engineer by day: backend platforms on Java, Postgres and Google Cloud. Below are twenty projects from after hours: compilers, languages, solvers, datasets and a few games.</p>`
  - `<p class="intro__facts"><span>20 projects</span><span>5 themes</span><span>Java</span><span>Postgres</span><span>Google Cloud</span></p>`
- [ ] **Step 3: Index** (`<section class="index shell" id="projects">`). A `.sectionhead` with label `01 / Projects`, `<h2>Projects</h2>` and sub "Grouped the way the World map draws them. Screenshots and the full story for each are on the projects page." Then five `<div class="index__group" id="group-<key>">`, in `ORDER` order, each with:
  - `.index__head`: `<h3>` theme name (Systems, Language, Games, Data, Motocross), `<span class="index__district">` (Foundry coast, Scriptorium, Arcade quarter, Observatory hills, Motocross valley), `<span class="index__count">` ("3 projects" and so on), and `<a class="index__details" href="projects/#<DETAILS[key]>">Details <span aria-hidden="true">→</span></a>`.
  - `<ul class="index__list">`, one `<li>` per project holding one `<a class="row" href="…">`. Inside: `<span class="row__path">` (`/jerlang/`; whyx shows `on render`), `<span class="row__body"><span class="row__name">…</span> <span class="row__hook">…</span></span>`, the card's `<ul class="stack">`, and `<span class="row__mark" aria-hidden="true">↗</span>`. Names and hooks come word for word from the spec's one-liner table; render `` `.why` `` and `` `.saf` `` as `<code>`.
  - The three Systems rows also get `row--featured` and, first inside the link, the existing `<img class="row__shot" src="projects/shots/<slug>.webp" …>` with the alt text the current homepage uses.
- [ ] **Step 4: Aside** (`<div class="aside shell">`): `<a class="aside__world" href="world/">` with `<p class="label">The World map</p>`, `<p>The same twenty, drawn as a town: five districts, one building each.</p>` and `<span class="btn btn--glass">Open the map <span aria-hidden="true">→</span></span>`. Beside it, the existing `<div class="recent">` block moved here **byte for byte**, markers included. Keep the end marker at six spaces of indentation: the aside is not nested deeper than the old `.recent` was.
- [ ] **Step 5: About** (`<section class="about shell" id="about">`): label `02 / About`, `<h2>About</h2>`, then `.about__text` with two paragraphs:
  - "I'm a principal engineer at Reason Consulting with fifteen years of building software for people who need it to work — mostly public-sector systems, where a migration has to be right the first time and a release has to be boring."
  - "My day job spans three layers: the architecture, the backend platform underneath it, and the operations that keep it honest. The projects above are where I try ideas that don't fit in a day job."

  Then `<dl class="specs">` with Role (Principal Engineer), Company (Reason Consulting), Experience (15+ years), Cloud (Google Cloud · Professional Cloud Architect), Stack (Java · Spring · React), Email (`mailto:jbakerdev199@gmail.com`), GitHub (`github.com/slayyyyer`, `target="_blank" rel="noopener"`).
- [ ] **Step 6: Delete** the hero, `#expertise`, the old `#about` spec sheet, the old `#projects` section and `#contact`. Keep the `.scene` div, header, footer and `<script src="assets/site.js">`.
- [ ] **Step 7: Run the tests.** Expected: all pass. If `lastpush markers survive` fails, fix the indentation; don't touch the script.
- [ ] **Step 8: Commit** "Rebuild the homepage as an index of all twenty projects".

### Task 4: Homepage styles

**Files:**
- Modify: `assets/site.css`: add a `/* ---------- intro ---------- */`, `index`, `aside` and `about` block where the hero and expertise blocks were; add mobile rules inside the existing `@media (max-width: 720px)` block.

**Interfaces:**
- Consumes: the classes from Task 3.

- [ ] **Step 1: Add the test** `no hidden-until-js rule touches new blocks` to `scripts/check_site.test.mjs`. For every CSS rule whose selector mentions `.intro`, `.index`, `.row`, `.aside` or `.about`, the declarations contain no `opacity: 0` and no `visibility: hidden`. The one exception is a selector whose last compound is `.row__mark`, the decorative arrow. Run it; it passes trivially now and guards the step below.
- [ ] **Step 2: Write the styles**, using the spec's "Look" section for values:
  - `.intro`: `padding: 132px 0 56px` desktop. `h1` uses `--sans`, `clamp(2.2rem, 4.2vw, 3.1rem)`, weight 700, `letter-spacing: -.035em`, `line-height: 1.08`, `max-width: 18ch`. `.intro__lede`: 17px, `--ink-2`, `max-width: 60ch`. `.intro__facts`: `--mono`, `--fs-label`, separators drawn like the old `.hero__meta span + span::before`, with an aqua dot.
  - `.index`: one panel (`--surface`, `--r`, `--shadow-1`, hairline border `--line-soft`); groups separated by `--line`. `.index__head` is a baseline-aligned flex row; `.index__district` and `.index__count` in `--mono --fs-label --path`; `.index__details` pushed right.
  - `.row`: a grid `9.5rem minmax(0,1fr) auto 1rem` (path | body | stack | mark), `padding: 14px 20px`, hairline top border between rows, `color: inherit`, no underline. `:hover` and `:focus-visible` set the background to `rgba(0,167,196,.06)` and show `.row__mark` (opacity 0 → 1 at rest only, never on the row itself). `.row__name`: 16px, weight 650, `--ink`. `.row__hook`: 15px, `--ink-2`. `.row__path`: `--mono --fs-label --path`, `overflow-wrap: anywhere`.
  - `.row--featured`: a grid `280px minmax(0,1fr)` with the shot on the left, `aspect-ratio: 16 / 10`, `object-fit: cover`, `object-position: 0 0`, `--r-sm` radius, `--line-soft` border; path, body and stack stack in the right column.
  - `.aside`: two-column grid, `gap: 16px`, `margin-top: 24px`; `.aside__world` uses the same surface as `.index`.
  - `.about`: `padding: 72px 0 96px`; `.about__text` two-column grid (paragraphs | `dl.specs`) collapsing to one column under 960px.
  - Every `.label::before` and `.kicker::before` uses `var(--aqua)`; no pink is used outside `/projects/` and `/world/`.
  - Motion: no entrance animation runs on any homepage element. Remove or scope away existing `.js`-gated reveal rules for `.sectionhead`, `.label` and similar; keep `prefers-reduced-motion` handling for the hover transition.
  - At `max-width: 720px`: `.row` becomes one column (path, then body, then stack; mark hidden); `.row--featured` puts the shot full width on top; `.aside` is one column; `.intro` padding `104px 0 40px`.
- [ ] **Step 3: Run the tests.** Expected: all pass.
- [ ] **Step 4: Verify in the browser** (`preview_start` name `site`, port 4180), on `/`:
  - At 1440×900 and 1211×908: screenshot the intro, the Systems group with the featured rows, the Games group, the aside and About. Everything sits on one panel style, sans throughout, and no row text overlaps.
  - At 390×844 (`resize_window` preset mobile, then reload): `document.documentElement.scrollWidth <= window.innerWidth` is `true` at the top, at `#group-games` and at `#about`. The nav's four links fit on one line.
  - Tab from the top: the skip link appears, then the nav, then each row shows a visible focus outline and its `↗`.
  - `read_console_messages` with `onlyErrors`: none.
  - Reset with preset `desktop`.
- [ ] **Step 5: Commit** "Style the index, aside and about panels in one sans and mono".

### Task 5: Dead CSS, other pages, README

**Files:**
- Modify: `assets/site.css` (delete dead rules), `README.md`, `scripts/check_site.test.mjs` (one test)

- [ ] **Step 1: Add the test** `404 keeps its styles`: every class used in `404.html` (from its `class="…"` attributes) has at least one selector in `assets/site.css`. Run it; it passes before cleanup.
- [ ] **Step 2: List dead rules** with `node .preview/dead.mjs` (an untracked helper already in the repo folder). Delete the rules it lists for the removed homepage blocks: `hero*`, `layer*`, `lights*`, `scrollcue*`, `workcard*`, `work`, `workgrid`, `sheet*`, `monogram`, `contact__mail`, `btn--blue` if unused, and the `.contact:not(.notfound)` dark-band rules. Keep `.contact`, `.contact__copy`, `.contact__actions`, `.notfound*`, `.projectcard*` and `.world-*`. Delete the `.projectcard--wide` rules only if no page uses that class. Remove unused custom properties it reports, except `--pink` if `/world/` or `/projects/` still use it.
- [ ] **Step 3: Run the tests.** Expected: all pass, including `404 keeps its styles`.
- [ ] **Step 4: Verify the other pages in the browser** at 1440 and 390: `/projects/` (header, a card, then `/projects/#morphex` lands with the card below the sticky header), `/world/` (map at 1440, list at 390), `/404.html`. None should differ from before apart from the nav. No console errors.
- [ ] **Step 5: Update `README.md`:** the opening paragraph, "How the parallax works" (the homepage has no parallax now; `site.js` keeps the back link and the `is-scrolled` header class), the Editing table rows for the homepage (index rows, featured stills, about), and the Subprojects note about the "first three" featured cards. Add a line: run `node --test scripts/check_site.test.mjs` after editing the homepage or nav.
- [ ] **Step 6: Commit** "Drop the dead hero, expertise and spec-sheet rules; document the index".
