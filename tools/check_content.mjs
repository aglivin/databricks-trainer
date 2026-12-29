import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { contentVersion, stampedVersion } from "./stamp_version.mjs";

const app = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "app");
const ctx = { BANK: [] };
ctx.window = ctx;
vm.createContext(ctx);
const errors = [];
const counts = {};
const fail = (where, what) => errors.push(`${where}: ${what}`);
const load = (file, required) => {
  const full = path.join(app, file);
  if (!fs.existsSync(full)) return required && fail(file, "missing");
  try {
    vm.runInContext(fs.readFileSync(full, "utf8").replace(/^(const|let) /gm, "var "), ctx);
  } catch (e) {
    fail(file, e.message);
  }
};
const base = ["hard", "lessons", "exam", "new", "exam2", "map", "exam3", "q0", "q1", "q2", "q3", "q4", "q5"];
base.forEach((f) => load(`${f}.js`, true));
["i18n/lessons.en.js", "i18n/lessons.de.js", "interview.js", "certs.js", "blueprints.js", "videos.js", "lessons-data.js", "lessons-genai.js", "lessons-ml.js"].forEach((f) => load(f, false));

const LANGS = ["ru", "en", "de"];
const FORBIDDEN = /azure|microsoft|\bfabric\b|synapse|power ?bi/i;
const CYRILLIC = /[а-яё]/i;
const lessons = new Map([...ctx.LESSONS, ...ctx.NEWL].map((l) => [l.id, l]));
const more = ctx.MORE_LESSONS || [];
for (const l of more) lessons.has(l.id) ? fail(`more.${l.id}`, "duplicate id") : lessons.set(l.id, l);
const moreIds = new Set(more.map((l) => l.id));
const nodes = (s) => (s || "").split(";").filter((x) => x.trim()).length;
const l3 = (where, v) => {
  if (!v || typeof v !== "object") return fail(where, "needs ru/en/de");
  for (const l of LANGS) if (typeof v[l] !== "string" || !v[l].trim()) fail(where, `empty ${l}`);
  if (CYRILLIC.test(`${v.en} ${v.de}`)) fail(where, "Cyrillic in en/de");
};
const list = (where, v, fn) => (Array.isArray(v) ? v.forEach((x, i) => fn(`${where}[${i}]`, x)) : fail(where, "not an array"));
const lesson = (where, id) => id == null || lessons.has(id) || fail(where, `unknown lesson ${id}`);
const urls = (where, v) => list(where, v, (w, u) => /^https:\/\/\S+$/.test(u) || fail(w, `bad url ${u}`));
const unique = (where, v) => {
  const seen = new Set();
  for (const x of v) seen.has(x.id) ? fail(where, `duplicate id ${x.id}`) : seen.add(x.id);
};
const clean = (where, v) => {
  const hit = JSON.stringify(v).match(FORBIDDEN);
  if (hit) fail(where, `forbidden word ${hit[0]}`);
};
const wires = (where, s, w) => {
  const n = nodes(s);
  for (const pair of (w || "").trim().split(/\s+/).filter(Boolean)) {
    const m = pair.match(/^(\d+)-(\d+)/);
    if (!m || +m[1] >= n || +m[2] >= n) fail(where, `bad wire ${pair}`);
  }
};
const shape = (where, a, b) => {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return fail(where, "array length differs");
    return a.forEach((x, i) => shape(`${where}[${i}]`, x, b[i]));
  }
  if (a && typeof a === "object") {
    return Object.keys(a).forEach((k) => ["id", "w"].includes(k) || shape(`${where}.${k}`, a[k], b?.[k]));
  }
  if (typeof a === "string" && a.trim()) {
    if (typeof b !== "string" || !b.trim()) return fail(where, "missing text");
    if (CYRILLIC.test(b)) fail(where, "Cyrillic left");
    if (where.endsWith(".s") && nodes(a) !== nodes(b)) fail(where, "scene node count differs");
  }
};

for (const lang of ["en", "de"]) {
  const pack = ctx.L10N_LESSONS?.[lang];
  if (!pack) continue;
  counts[`lessons.${lang}`] = Object.keys(pack).length;
  for (const [id, src] of lessons) if (!moreIds.has(id)) pack[id] ? shape(`${lang}.${id}`, src, pack[id]) : fail(`${lang}.${id}`, "not translated");
}
if (more.length) {
  counts.more = more.length;
  clean("MORE_LESSONS", more);
  for (const l of more) {
    const w = `more.${l.id}`;
    if (!/^[a-z]+$/.test(l.id)) fail(w, "id must be [a-z]+");
    if (l.ru?.e?.length !== 3) fail(w, "needs 3 examples");
    wires(w, l.ru?.s, l.w);
    shape(`${w}.en`, l.ru, l.en);
    shape(`${w}.de`, l.ru, l.de);
    urls(`${w}.sources`, l.sources);
    if (!l.sources?.length) fail(w, "no source");
    if (l.quiz?.length !== 4) fail(w, "needs 4 quiz questions");
    list(`${w}.quiz`, l.quiz, (x, q) => {
      l3(`${x}.q`, q.q);
      l3(`${x}.sum`, q.sum);
      if (q.options?.length !== 4) fail(x, "needs 4 options");
      list(`${x}.options`, q.options, (y, o) => (l3(`${y}.t`, o.t), l3(`${y}.why`, o.why), typeof o.ok === "boolean" || fail(y, "ok must be boolean")));
    });
  }
}
if (ctx.INTERVIEW) {
  counts.interview = ctx.INTERVIEW.length;
  clean("INTERVIEW", [ctx.INTERVIEW, ctx.INTERVIEW_STAGES, ctx.INTERVIEW_PLAN]);
  unique("INTERVIEW", ctx.INTERVIEW);
  const blocks = new Set((ctx.INTERVIEW_BLOCKS || []).map((b) => b.id));
  list("BLOCKS", ctx.INTERVIEW_BLOCKS, (w, b) => l3(w, b.t));
  for (const q of ctx.INTERVIEW) {
    const w = `interview.${q.id}`;
    ["q", "short", "deep"].forEach((k) => l3(`${w}.${k}`, q[k]));
    list(`${w}.traps`, q.traps, l3);
    list(`${w}.follow`, q.follow, (x, f) => (l3(`${x}.q`, f.q), l3(`${x}.a`, f.a)));
    lesson(w, q.lesson);
    urls(`${w}.sources`, q.sources);
    if (!q.sources?.length) fail(w, "no source");
    if (!blocks.has(q.block)) fail(w, `unknown block ${q.block}`);
    if (![1, 2, 3].includes(q.level)) fail(w, "level must be 1..3");
  }
  list("STAGES", ctx.INTERVIEW_STAGES, (w, s) => (l3(`${w}.t`, s.t), l3(`${w}.what`, s.what), list(`${w}.strong`, s.strong, l3), list(`${w}.weak`, s.weak, l3)));
  list("PLAN", ctx.INTERVIEW_PLAN, (w, d) => {
    l3(`${w}.t`, d.t);
    list(`${w}.do`, d.do, l3);
    d.lessons.forEach((id) => lesson(w, id));
    d.blocks.forEach((id) => blocks.has(id) || fail(w, `unknown block ${id}`));
  });
}
if (ctx.CERTS) {
  counts.certs = ctx.CERTS.length;
  clean("CERTS", ctx.CERTS);
  unique("CERTS", ctx.CERTS);
  for (const c of ctx.CERTS) {
    l3(`certs.${c.id}.notes`, c.notes);
    urls(`certs.${c.id}`, [c.url]);
    list(`certs.${c.id}.sections`, c.sections, (w, s) => s.topics.forEach((t) => lesson(w, t.lesson)));
  }
}
if (ctx.BLUEPRINTS) {
  counts.blueprints = ctx.BLUEPRINTS.length;
  clean("BLUEPRINTS", ctx.BLUEPRINTS);
  unique("BLUEPRINTS", ctx.BLUEPRINTS);
  for (const b of ctx.BLUEPRINTS) {
    const w = `blueprints.${b.id}`;
    ["t", "d", "axis"].forEach((k) => l3(`${w}.${k}`, b[k]));
    urls(`${w}.sources`, b.sources);
    list(`${w}.stages`, b.stages, (x, s) => {
      l3(`${x}.h`, s.h);
      l3(`${x}.p`, s.p);
      wires(x, s.s, s.w);
      list(`${x}.chips`, s.chips, (y, c) => l3(y, c[0]));
      list(`${x}.run`, s.run, (y, r) => (l3(`${y}.why`, r.why), lesson(y, r.lesson)));
      list(`${x}.notyet`, s.notyet, l3);
      list(`${x}.grow`, s.grow, l3);
    });
  }
}
if (ctx.VIDEOS) {
  counts.videos = ctx.VIDEOS.length;
  ctx.VIDEOS.forEach((v, i) => (l3(`videos[${i}].note`, v.note), urls(`videos[${i}]`, [v.url])));
}
load("js/i18n.js", true);
for (const [key, entry] of Object.entries(ctx.I18N || {})) {
  if (!Array.isArray(entry) || entry.length !== LANGS.length || entry.some((v) => typeof v !== "string" || !v.trim())) fail(`i18n.${key}`, "needs ru, en, de");
}
for (const file of fs.readdirSync(path.join(app, "js")).filter((f) => f !== "i18n.js")) {
  const code = fs.readFileSync(path.join(app, "js", file), "utf8");
  for (const [, key] of code.matchAll(/\bt\('(\w+)'/g)) if (!ctx.I18N?.[key]) fail(`js/${file}`, `no string ${key}`);
}
const onDisk = (where, file) => fs.existsSync(path.join(app, file)) || fail(where, `missing file ${file}`);
const page = fs.readFileSync(path.join(app, "index.html"), "utf8");
const pageFiles = [...page.matchAll(/<(?:script|link|img)\b[^>]*?\b(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
const cachedFiles = vm.runInNewContext(`${fs.readFileSync(path.join(app, "sw.js"), "utf8")};[...CORE, ...EXTRA]`, { self: { addEventListener() {} } });
pageFiles.forEach((file) => onDisk("index.html", file));
cachedFiles.forEach((file) => onDisk("sw.js", file));
pageFiles.filter((file) => file.endsWith(".js") && !cachedFiles.includes(file)).forEach((file) => fail("sw.js", `not cached ${file}`));
if (stampedVersion() !== contentVersion()) fail("sw.js", "VERSION is stale, run node tools/stamp_version.mjs");
console.log(JSON.stringify({ lessons: lessons.size, bank: ctx.BANK.map((b) => b.length), ...counts }));
errors.slice(0, 60).forEach((e) => console.log(`ERROR ${e}`));
if (errors.length) {
  console.log(`${errors.length} errors`);
  process.exit(1);
}
