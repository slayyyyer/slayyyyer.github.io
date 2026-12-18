// Structure checks for the homepage index, the shared nav and the stylesheet.
// Run from the repo root: node --test scripts/check_site.test.mjs
// Node standard library only; reads files, starts no server.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");

const ORDER = {
  systems:   ["/jerlang/", "/orders-service/", "/buffy/"],
  language:  ["/morphex/", "/transcend/", "/why-lang/", "https://whyx-sxzp.onrender.com/", "/j/"],
  games:     ["/yahtzee/", "/blackjack/", "/word-chomp/", "/boggle/", "/tadc/"],
  data:      ["/earth-radio/", "/clt-almanac/", "/murmur/", "/what-changed/"],
  motocross: ["/mx-lab/", "/motobuzz/", "/saf-explorer/"],
};
const DETAILS = { systems: "jerlang", language: "morphex", games: "yahtzee", data: "earth-radio", motocross: "mx-lab" };
const SLUGS = ["jerlang", "orders-service", "buffy", "morphex", "transcend", "yahtzee", "blackjack", "word-chomp", "boggle", "earth-radio", "clt-almanac", "murmur", "what-changed", "mx-lab", "motobuzz", "saf-explorer", "tadc", "j", "why-lang", "whyx"];
const PAGES = ["index.html", "projects/index.html", "world/index.html", "404.html"];

const text = (html) => html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

/** The markup of the element that carries id="<id>", up to its matching close tag. */
function byId(html, id) {
  const open = new RegExp(`<(\\w+)[^>]*\\sid="${id}"[^>]*>`).exec(html);
  if (!open) return null;
  const tag = open[1];
  const re = new RegExp(`<${tag}\\b|</${tag}>`, "g");
  re.lastIndex = open.index + open[0].length;
  let depth = 1;
  for (let m; (m = re.exec(html));) {
    depth += m[0].startsWith("</") ? -1 : 1;
    if (depth === 0) return html.slice(open.index, m.index + m[0].length);
  }
  return null;
}

/** Each a.row: its href, whether it is featured, and its inner markup. */
function rows(html) {
  return [...html.matchAll(/<a class="row( row--featured)?" href="([^"]+)">([\s\S]*?)<\/a>/g)]
    .map((m) => ({ href: m[2], featured: Boolean(m[1]), inner: m[3] }));
}

/** Link texts inside the nav with the given aria-label. */
function navLinks(html, label) {
  const nav = new RegExp(`<nav[^>]*aria-label="${label}"[^>]*>([\\s\\S]*?)</nav>`).exec(html);
  if (!nav) return null;
  return [...nav[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map((m) => text(m[1]));
}

const home = () => read("index.html");

test("homepage lists twenty rows in group order", () => {
  let total = 0;
  for (const [key, hrefs] of Object.entries(ORDER)) {
    const group = byId(home(), `group-${key}`);
    assert.ok(group, `#group-${key} exists`);
    assert.deepEqual(rows(group).map((r) => r.href), hrefs, `#group-${key} rows`);
    total += hrefs.length;
  }
  assert.equal(rows(byId(home(), "projects") ?? "").length, 20);
  assert.equal(total, 20);
});

test("three featured rows with stills", () => {
  const featured = rows(home()).filter((r) => r.featured);
  assert.deepEqual(featured.map((r) => r.href), ["/jerlang/", "/orders-service/", "/buffy/"]);
  for (const row of featured) {
    const imgs = [...row.inner.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
    assert.equal(imgs.length, 1, `${row.href} has one image`);
    const img = imgs[0];
    assert.match(img, /class="row__shot"/);
    assert.match(img, /alt="[^"]+"/);
    assert.match(img, /width="960"/);
    assert.match(img, /height="600"/);
    assert.match(img, /loading="lazy"/);
  }
});

test("every row is one named link", () => {
  const all = rows(home());
  assert.ok(all.length > 0, "rows exist");
  for (const row of all) {
    const name = /<span class="row__name">([\s\S]*?)<\/span>/.exec(row.inner);
    assert.ok(name && text(name[1]).length > 0, `${row.href} has a name`);
    assert.match(row.inner, /class="row__path"/, `${row.href} has a path`);
    assert.match(row.inner, /class="row__hook"/, `${row.href} has a hook`);
    assert.doesNotMatch(row.inner, /<a\b/, `${row.href} has no nested link`);
  }
});

test("featured rows are named by the project before the still", () => {
  for (const row of rows(home()).filter((r) => r.featured)) {
    const name = row.inner.indexOf('class="row__name"');
    const img = row.inner.indexOf("<img");
    assert.ok(name >= 0 && img > name, `${row.href}: .row__name comes before the still`);
  }
});

test("details links have distinct names", () => {
  const labels = [...home().matchAll(/<a class="index__details"[^>]*>/g)].map((m) => (/aria-label="([^"]+)"/.exec(m[0]) ?? [])[1]);
  assert.equal(labels.length, 5);
  assert.ok(labels.every(Boolean), "every Details link has an aria-label");
  assert.equal(new Set(labels).size, 5, "labels are distinct");
  for (const label of labels) assert.match(label, /details/i, `"${label}" keeps the visible word`);
});

test("projects intro links to the projects page", () => {
  const head = /<section class="index[\s\S]*?<\/div>\s*<\/div>|<p class="sectionhead__sub">[\s\S]*?<\/p>/.exec(byId(home(), "projects") ?? "");
  assert.ok(head, "projects sectionhead exists");
  assert.match(head[0], /<a href="projects\/">/);
});

test("group details link into the projects page", () => {
  for (const [key, slug] of Object.entries(DETAILS)) {
    const group = byId(home(), `group-${key}`);
    assert.ok(group, `#group-${key} exists`);
    assert.match(group, new RegExp(`<a class="index__details" href="projects/#${slug}"`), `#group-${key} details link`);
  }
});

test("projects page cards have ids", () => {
  const page = read("projects/index.html");
  for (const slug of SLUGS) {
    const hits = page.match(new RegExp(`<a class="projectcard[^"]*" id="${slug}"`, "g")) ?? [];
    assert.equal(hits.length, 1, `card #${slug}`);
  }
});

test("lastpush markers survive", () => {
  const page = home();
  const start = "<!-- lastpush:start -->";
  const endLine = "      <!-- lastpush:end -->";
  assert.equal(page.split(start).length - 1, 1, "one start marker");
  const endLines = page.split(/\r?\n/).filter((line) => line === endLine);
  assert.equal(endLines.length, 1, "one end line with six spaces");
  assert.ok(page.indexOf(start) < page.indexOf(endLine), "start before end");
  const block = page.slice(page.indexOf(start), page.indexOf(endLine));
  assert.match(block, /class="recent__list"/);
});

test("headings in order", () => {
  const page = home();
  assert.equal((page.match(/<h1\b/g) ?? []).length, 1, "one h1");
  for (const id of ["projects", "about"]) {
    const section = byId(page, id);
    assert.ok(section, `#${id} exists`);
    assert.equal((section.match(/<h2\b/g) ?? []).length, 1, `one h2 in #${id}`);
  }
  for (const key of Object.keys(ORDER)) {
    const group = byId(page, `group-${key}`);
    assert.ok(group, `#group-${key} exists`);
    assert.equal((group.match(/<h3\b/g) ?? []).length, 1, `one h3 in #group-${key}`);
  }
});

test("old sections are gone", () => {
  const page = home();
  for (const gone of ["data-speed", 'class="layers', 'id="expertise"', 'class="sheet', 'class="workcard', 'id="contact"']) {
    assert.ok(!page.includes(gone), `no ${gone}`);
  }
});

test("nav is the same on every page", () => {
  for (const path of PAGES) {
    const page = read(path);
    assert.deepEqual(navLinks(page, "Primary"), ["Projects", "World", "About", "GitHub"], `${path} primary nav`);
    assert.ok(!page.includes("#expertise"), `${path} has no #expertise`);
    assert.ok(!page.includes('#contact"'), `${path} has no #contact`);
  }
});

test("no hidden-until-js rule touches new blocks", () => {
  const css = read("assets/site.css").replace(/\/\*[\s\S]*?\*\//g, "");
  const offenders = [];
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!/opacity:\s*0(?![.\d])|visibility:\s*hidden/.test(body)) continue;
    for (const selector of selectors.split(",").map((s) => s.trim())) {
      if (!/\.(intro|index|row|aside|about)\b/.test(selector)) continue;
      if (/\.row__mark$/.test(selector)) continue;
      offenders.push(selector);
    }
  }
  assert.deepEqual(offenders, []);
});

test("404 keeps its styles", () => {
  const css = read("assets/site.css").replace(/\/\*[\s\S]*?\*\//g, "");
  const page = read("404.html");
  // Classes on <html> and <body> are page hooks, not styles.
  const tags = [...page.matchAll(/<(?!html\b|body\b)\w+\b[^>]*\sclass="([^"]*)"/g)];
  const classes = new Set(tags.flatMap((m) => m[1].split(/\s+/)).filter(Boolean));
  const unstyled = [...classes].filter((c) => !new RegExp(`\\.${c}(?![\\w-])`).test(css));
  assert.deepEqual(unstyled, []);
});

test("one sans plus mono", () => {
  const css = read("assets/site.css");
  assert.ok(!css.includes("--display"), "no --display stack");
  assert.ok(!css.includes("font-family: var(--display)"), "no display font-family");
});
