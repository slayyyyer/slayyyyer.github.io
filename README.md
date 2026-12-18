# slayyyyer.github.io

A static personal site for fellow engineers: a homepage that indexes all twenty projects, a
`/projects/` page with a screenshot and the full story for each, and an illustrated `/world/` map —
one light source, one surface, two radii, one sans plus mono. Plain HTML, CSS and a small vanilla
script — no dependencies and no build step. Raster art is limited to the
share card `og.png` (1200×630), twenty 960×600 WebP stills under `projects/shots/`, and the favicon,
touch icon and web-manifest icons in the root.

## Preview locally

Open `index.html`, or serve the folder:

```
py -3 -m http.server 4180 --directory slayyyyer.github.io
```

Then visit <http://localhost:4180>.

## Publish it as a root GitHub Pages site

A root (user) site is served at `https://<username>.github.io/` with no repository name in
the path. GitHub only does this for a repository named exactly `<username>.github.io`, so
yours has to be **`slayyyyer.github.io`**.

1. Create the public repository `slayyyyer/slayyyyer.github.io` on GitHub (empty — no
   README, license or `.gitignore`).
2. Push this folder's contents to its `main` branch:

   ```
   cd slayyyyer.github.io
   git init -b main
   git add .
   git commit -m "Add the site"
   git remote add origin https://github.com/slayyyyer/slayyyyer.github.io.git
   git push -u origin main
   ```

3. In the repository: **Settings → Pages**.
4. Set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then save.
5. Watch the **Actions** tab for the first run (usually under a minute), then open
   <https://slayyyyer.github.io/>.

HTTPS is issued automatically. A custom domain can be added later with a `CNAME` file and
DNS records.

Notes:

- On GitHub Free, Pages for a user site needs the repository to be public.
- A root site coexists with project sites: a repo like `saf-explorer` can still publish at
  `https://slayyyyer.github.io/saf-explorer/`.
- Asset paths stay relative so a page also works from the filesystem; links to the project
  sites are root-relative (`/jerlang/`) so they survive a custom domain, while `canonical` and
  `og:image` stay absolute.
- No `.nojekyll` is needed: there are no underscore-prefixed folders here.

## The homepage

- An intro, then `#projects`: five groups in the World map's district order (Systems, Language,
  Games, Data, Motocross), each a heading row (`.index__head`, with a `Details →` link to that
  group's first card on `/projects/`) and a list of `a.row` links — path, name, one-line hook, tags.
- The first three Systems rows are `row--featured` and show their still from `projects/shots/`:
  the top-left quarter of the page at half size, inside an `overflow: hidden` `.row__still` box.
  The still comes after the row's name in the markup, so screen readers announce the project first.
- Under the index, the World map card and the last-code-push panel sit side by side; `#about`
  closes the page. There is no parallax and no entrance animation, so everything renders with
  JavaScript off.
- `assets/site.js` still has its `data-speed` / `data-mouse` parallax code, but no page uses it
  now; it also toggles `is-scrolled` on the body.
- Run `node --test scripts/check_site.test.mjs` after editing the homepage, the nav or the
  stylesheet. It checks the twenty rows and their order, the featured stills, the last-push
  markers, the shared nav, the `/projects/` anchors and the 404 page's styles (Node 18+, no
  packages).
- The `/projects/` page's back link (`assets/site.js`) steps back through history when the
  visitor arrived from the homepage, so the browser restores the section and scroll position they
  left from; its `href` still points at the homepage for a cold arrival, a new tab or a
  modified click.

## The world page

`/world/` is one static page with an inline SVG map and a grouped list fallback. The map is
three bands deep and five districts wide, holding twenty linked buildings: Foundry coast
(systems) and the Scriptorium terrace (language and text) share the top band, the Arcade quarter
(games) runs the full width of the middle, and Observatory hills (data) and Motocross valley
(play) share the bottom. Why’s page works, the whyx message board and the J interpreter’s
window-grid block stand together among the language buildings, and the fan-made digital circus big
top still closes the arcade.

- The map links work with JavaScript disabled. The list is the default below 700px; wide screens
  get the map. JavaScript only adds the Map/List toggle, the local-time sky, the dish scan, the
  blink and two optional live lines.
- `prefers-reduced-motion: reduce` stops the dish and the blink. The site is light-only, so there
  is no dark colour scheme.
- A new project means one SVG group inside `world/index.html` plus one entry in the matching
  `.world-items` list. Use the same `<a>` structure, a unique `<title>` id and a caption.
- Each building is drawn once in its own local coordinates and placed on the map with a
  `transform="translate(dx dy)"` on its `<a>`, so moving a district means changing one pair of
  numbers rather than redrawing the art. The map canvas is 1600×980 with baselines at y 330
  (top band), 620 (arcade) and 890 (bottom band). Notes and the two live lines ride along with
  the building, so a moved note only needs its `x` pulled back inside the canvas.
- Two live lines are wired, both same-origin and both optional:
  `/what-changed/data/today.json` and `/mx-lab/data/meta.json`. The script times out after four
  seconds, shows nothing on a first failure and marks a cached value `stale` after one.

## Editing

| What | Where |
| --- | --- |
| Copy, sections, links, email | `index.html` |
| Homepage project rows — name, one-liner, tags, featured stills | `index.html`, `#projects` (`a.row`) |
| Homepage row styling | `.intro`, `.index*`, `.row*`, `.aside*` and `.about*` in `assets/site.css` |
| Project cards — the full collection | `projects/index.html` |
| Project card styling | `.projectcard` in `assets/site.css` |
| Colours, type, layout, the scene light | `assets/site.css` (`:root` holds the palette; `.scene__base` is the light) |
| Smallest text size — mono labels, chips, paths, dates | `--fs-label` in `:root` of `assets/site.css` (12px) |
| Header state and the projects page's back link | `assets/site.js` |
| World map, buildings and captions | `world/index.html` |
| World view toggle, local-time sky and live details | `world/world.js` |
| World page styling | `.world-*` and the map classes at the end of `assets/site.css` |
| Last-code-push dates | written into `index.html` (beside the World card) by `scripts/last_push.py`, daily via `.github/workflows/last-push.yml`; keep the six-space `<!-- lastpush:end -->` line exactly as it is |
| Share card | `og.png` (1200×630, referenced from the `og:image` / `twitter:image` tags) |

The contact address appears in the homepage's About panel and the 404 page. Search for
`jbakerdev199@gmail.com` to change it everywhere.

## Subprojects

The sibling project sites on this domain, in the order they appear on `projects/index.html` (the
homepage's `#projects` section lists all twenty, grouped by World district):

| Card | URL |
| --- | --- |
| JErlang | <https://slayyyyer.github.io/jerlang/> |
| Three-repo reference system | <https://slayyyyer.github.io/orders-service/> · <https://slayyyyer.github.io/migration-lab/> · <https://slayyyyer.github.io/gcp-reference-platform/> |
| Buffy | <https://slayyyyer.github.io/buffy/> |
| Morphex (english-inflector) | <https://slayyyyer.github.io/morphex/> |
| Transcend | <https://slayyyyer.github.io/transcend/> |
| Yahtzee | <https://slayyyyer.github.io/yahtzee/> |
| Blackjack Lab | <https://slayyyyer.github.io/blackjack/> |
| Word Chomp! | <https://slayyyyer.github.io/word-chomp/> |
| Boggle Lab | <https://slayyyyer.github.io/boggle/> |
| Earth Radio | <https://slayyyyer.github.io/earth-radio/> |
| The Charlotte Almanac | <https://slayyyyer.github.io/clt-almanac/> |
| Murmur | <https://slayyyyer.github.io/murmur/> |
| What Changed Today | <https://slayyyyer.github.io/what-changed/> |
| MX Lab | <https://slayyyyer.github.io/mx-lab/> |
| MotoBuzz | <https://slayyyyer.github.io/motobuzz/> |
| SAF Explorer | <https://slayyyyer.github.io/saf-explorer/> |
| The Amazing Digital Circus (tadc) | <https://slayyyyer.github.io/tadc/> |
| j.ts (J interpreter) | <https://slayyyyer.github.io/j/> |
| Why (why-lang) | <https://slayyyyer.github.io/why-lang/> |
| whyx (X clone built on Why) | <https://whyx-sxzp.onrender.com/> |

Each is a separate repository. All but whyx are published at `https://slayyyyer.github.io/<repo>/`;
whyx (`slayyyyer/whyx`) is a Docker image on Render, and its card and map building link there. Adding a project
means adding its card (with an `id`) to `projects/index.html`, a row to the matching group in
`index.html`, its building on `/world/`, a row here, and the slug to `ORDER` in
`scripts/check_site.test.mjs`. The cards run in thematic runs — systems and tooling, then play, then Charlotte, then motocross — and because they flow
two-up, each pair is usually a theme too: the two exact games, then two browser-only pieces, then the
city's weather face beside its record diff, then motocross news beside its archive tool. All twenty
stay `two-up` in ten pairs, and each card's `id` is its slug so the homepage's `Details →` links can
land on it.

Every page's header and footer nav is the same four links: Projects (the homepage's `#projects`),
World, About (the homepage's `#about`) and GitHub.
