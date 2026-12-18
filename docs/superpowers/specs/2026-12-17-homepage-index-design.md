# Homepage redesign: projects-first index

Date: 2026-12-17 · Status: draft, awaiting approval

## Why

The site's main audience is **fellow engineers**. They visit to see what Justin has built and
how he thinks, not for a pitch. Today the homepage spends its first three screens on pitch
(the hero's layer cards, the Expertise section, the spec sheet) and shows only 3 of the 20
projects. The redesign puts all twenty projects on the homepage and lets the work make the
case.

## Goals

- All twenty projects visible on the homepage, grouped by theme, each with a one-line
  technical hook that makes an engineer want to click.
- The first screen says who Justin is in two or three lines and then gets out of the way.
- A calmer, denser look than the current glass-panel style, with one consistent type system.
- The World map and the last-push feed stay as playful ways into the work.

## Non-goals

- Long technical write-ups per project (that was option B; it can come later for two or three
  projects).
- Redesigning `/world/`. It keeps its own layout and only gets the shared header, footer and
  type changes.
- Changing the project sites themselves.

## Anti-goals (a failure even if it works)

- Reads like a résumé or a sales page.
- Any project link, the `/world/` page, the `/projects/` page, the 404 page or the daily
  last-push automation stops working.
- A build step, a framework, a dependency, or content that needs JavaScript to appear.

## Approaches considered

- **A. Projects-first index** (chosen by Justin): all twenty projects on the homepage in
  themed groups with one-liners; about and contact shrink into a small strip.
- **B. Engineering notebook:** three to five projects with short technical write-ups. Engineers
  like it most, but it needs real writing from Justin per project. It can grow out of A later.
- **C. Same structure, polished:** fix bugs, one type system, reorder sections. Quick, but it
  still reads as a pitch page.

## The design

### Page structure (top to bottom)

1. **Header.** Brand on the left. Nav: `Projects` (`#projects`), `World`, `About` (`#about`),
   `GitHub`. Drop `Expertise` and `Contact`. Apply the same nav on `/projects/`, `/world/` and
   `404.html`, all of which currently link to `/#expertise`.
2. **Intro.** No hero diagrams, no parallax panes, no scroll cue. A short kicker, a large
   sans headline and two lines of copy, then one line of facts. Draft copy (Justin to edit):
   - Kicker: `Justin Baker · Charlotte, NC`
   - Headline: **I build things end to end — mostly to see if I can.**
   - Copy: *Principal engineer by day: backend platforms on Java, Postgres and Google Cloud.
     Below are twenty projects from after hours: compilers, languages, solvers, datasets and a
     few games.*
   - Facts line (mono): `20 projects · 5 themes · Java · Postgres · Google Cloud`. No date
     here: the last-push panel changes daily through CI, and a hand-typed date would go stale.
3. **Index (`#projects`).** Five groups in the World map's district order, named the same way
   so the two pages agree. Each group has a heading row: the theme name, its World district
   name in mono, and a count. Each project is one row:
   - left: path in mono (`/jerlang/`)
   - middle: name in bold, then the one-liner
   - right: two or three tags in the existing `.stack` chip style
   - the whole row is the link; hover lifts the row's background and shows `↗`
   - **Featured:** the first three Systems rows (JErlang, Orders Service, Buffy) are taller
     and show their still, cropped to the top-left region with `object-fit: cover` so the
     image reads at about 280×175 instead of shrinking a full page. All other rows are text.
4. **Aside, under the index:** two cards side by side (stacked on phones).
   - **World map:** a short line ("The same twenty, drawn as a town") linking to `/world/`.
     Use a small static SVG preview or a text card; no new raster art.
   - **Last code push:** the existing panel, unchanged inside its
     `<!-- lastpush:start -->` / `<!-- lastpush:end -->` markers. `scripts/last_push.py`
     writes `.recent__head`, `.recent__list`, `.recent__when` and `.recent__what`, so those
     class names stay.
5. **About (`#about`).** One compact panel replacing Expertise, the spec sheet and the dark
   Contact band. Two short paragraphs (reuse the spec-sheet text, trimmed), then a small fact
   list: Role, Company, Experience, Cloud certification, Stack, Email, GitHub. Drop the "JB"
   monogram. The "architecture / platform / operations" idea survives as one sentence, not
   three cards.
6. **Footer.** As today, with the nav updated to match the header.

### Project one-liners (Justin to check every line)

Drafted from the existing card copy on `/projects/`. Tags come from the existing cards and are
trimmed to three at most.

| Group (World district) | Project | One-liner |
| --- | --- | --- |
| Systems (Foundry coast) | JErlang `/jerlang/` | Erlang compiled to BEAM and run on the JVM; OTP's own gen_server runs unmodified. |
| | Orders Service `/orders-service/` | One orders domain across three repos: six zero-downtime Postgres migrations, measured against a busy writer. |
| | Buffy `/buffy/` | Your coding agent's activity as an always-on-top desk companion; Windows, macOS and Linux, no telemetry. |
| Language (Scriptorium) | Morphex `/morphex/` | English plurals, exact on 36,241 words where the stock library lands at 96.5%. |
| | Transcend `/transcend/` | An English↔French translator trained from scratch; 26.44 BLEU and it runs on-device. |
| | Why `/why-lang/` | A JVM page language: drop a `.why` file in a folder, hit its URL, it runs. |
| | whyx (on Render) | An X clone where every URL is one `.why` file: sessions, PBKDF2 and SQLite. |
| | j.ts `/j/` | A J interpreter in TypeScript, with exact rationals, rank and trains, running in the browser. |
| Games (Arcade quarter) | Yahtzee `/yahtzee/` | A CPU opponent that solves every roll with exact probabilities. |
| | Blackjack Lab `/blackjack/` | A strategy chart that re-derives itself whenever a rule changes. |
| | Word Chomp! `/word-chomp/` | Unscramble the rack and clear every word before 2:20 runs out. |
| | Boggle Lab `/boggle/` | Every word, every path and the board's exact maximum score. |
| | The Amazing Digital Circus `/tadc/` | Thirty-three acts in a fan-made big top, with a cast voiced by a GRU trained in pure Node. |
| Data (Observatory hills) | Earth Radio `/earth-radio/` | One UTC day of USGS earthquakes, played as a 90-second piece. |
| | Charlotte Almanac `/clt-almanac/` | A forecast retrained every morning on the station record back to 1939. |
| | Murmur `/murmur/` | A small face whose mood follows Charlotte's weather, air, rivers and quakes. |
| | What Changed Today `/what-changed/` | A daily field-level diff of Charlotte 311 and the Federal Register. |
| Motocross (Motocross valley) | MX Lab `/mx-lab/` | Seven seasons of pro motocross with byte-identical rebuilds and Elo ratings. |
| | MotoBuzz `/motobuzz/` | What the motocross world is talking about, ranked hourly. |
| | SAF Explorer `/saf-explorer/` | Unpack and repack MX Simulator `.saf` archives: a pure-stdlib Python exe. |

The TADC row keeps the "fan-made, unofficial" wording that its card already uses.

### Look

- **Type:** one sans (the existing `--sans` system stack) for all headings and body, plus
  `--mono` for paths, tags, dates and group labels. Drop the serif `--display` stack, which is
  in the uncommitted working-tree changes. Headline about 3rem on desktop with tight tracking.
  Row names at 16px semibold, one-liners at 15px.
- **Colour:** keep the Deep Water tokens (`--ink`, `--ink-2`, `--deep`, `--aqua`, `--path`)
  and the light scene gradient. Drop the darker `#a9c4de` band, the dark contact band and the
  pink accents. Use aqua for every kicker rule.
- **Surfaces:** the index is one light panel with hairline dividers between rows, not twenty
  separate glass cards. The two aside cards and the about panel use the same surface and the
  two existing radii.
- **Motion:** row hover only. Remove the hero parallax and the entrance animations from the
  homepage. `prefers-reduced-motion` still turns everything off.
- **Mobile (below 700px):** each row stacks path over name, one-liner below, tags below that;
  featured stills go full width above their text. Aside cards stack.

### Other pages

- **`/projects/`:** keeps its gallery of full descriptions and stills, reframed as "Details".
  Each homepage group heading links to that group's first card on `/projects/`. Add an `id`
  per card so this works. It picks up the shared type and colour changes; its layout stays
  the same.
- **`/world/`, `404.html`:** header and footer nav updated; nothing else changes. Check that
  the shared CSS changes don't break them.
- **`README.md`:** update the parallax, Editing and Subprojects notes to describe the new
  homepage.

### Fixes that come along for free

These go away because the sections are removed: the Operations card bug, the inconsistent
Expertise cards, and the overlapping hero cards.

## Constraints

- Plain HTML, CSS and the existing small script; no build step, no dependencies.
- Content renders with JavaScript off.
- GitHub Pages user site; the root-relative project links (`/jerlang/`) stay root-relative.
- `scripts/last_push.py` and `.github/workflows/last-push.yml` keep working unchanged.
- Accessibility at least as good as today: skip link, focus outlines, real link text, alt text
  on the three stills, headings in order (h1 intro → h2 Projects / About → h3 group names).

## My calls (Justin to confirm or override)

- Group names and order follow the World map's districts.
- Drop the serif headings from the uncommitted changes; one sans plus mono.
- Remove the hero diagrams and parallax rather than shrinking them.
- Keep `/projects/` as the detailed gallery rather than retiring it.
- The intro copy and all twenty one-liners above are drafts.
- The working-tree changes to `index.html` and `assets/site.css` get replaced by this work.
  Their useful parts (the 12px label floor, the bug-free bits) are kept.

## Left to the builder

- Exact spacing, row heights and breakpoints within the rules above.
- How the World card is drawn (small inline SVG or text only).
- Cleaning dead CSS (hero, layer, workcard, sheet rules) once nothing uses it. Check
  `/projects/`, `/world/` and `404.html` before deleting shared rules. `404.html` is built on
  `.contact`, `.contact__copy`, `.contact__actions` and `.notfound*`, so those rules stay or
  move to the 404 page's own selectors even though the homepage no longer has a Contact band.
- `assets/site.js` keeps working with no `.hero` or `[data-speed]` on the page (it checks for
  them); leave it alone apart from removing dead branches if you want to.
