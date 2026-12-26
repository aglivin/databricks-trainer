import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const app = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "app");
const LANGS = ["ru", "en", "de"];
const ENTITIES = { lt: "<", gt: ">", amp: "&", quot: '"', nbsp: " ", "#39": "'" };

const page = fs.readFileSync(path.join(app, "index.html"), "utf8");
const pageScripts = [...page.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]);
const dataScripts = pageScripts.filter((file) => !file.startsWith("js/"));

const pick = (value, lang) => (value && typeof value === "object" ? value[lang] || value.ru || value.en || "" : value ?? "");
const App = {
  lang: "ru",
  store: { get: (key, fallback) => fallback, map: () => ({}), set() {}, text: () => null, setText() {} },
  pick: (value, lang = App.lang) => pick(value, lang),
  esc: String,
};
const ctx = { App };
ctx.window = ctx;
vm.createContext(ctx);
const load = (file) => vm.runInContext(fs.readFileSync(path.join(app, file), "utf8"), ctx, { filename: file });

App.t = (key) => ctx.I18N?.[key]?.[LANGS.indexOf(App.lang)] ?? key;
App.dict = (text) => (App.lang !== "ru" && ctx.I18N_DICT?.[text]?.[LANGS.indexOf(App.lang) - 1]) || text;
App.loadScript = async (file) => load(file);

[...dataScripts, "i18n/lessons.en.js", "i18n/lessons.de.js", "js/base-questions.js", "js/theory.js", "js/i18n.js", "js/data.js", "js/questions.js"].forEach(load);

const { data: Data, questions: Q } = App;

const decode = (text) => text.replace(/&(lt|gt|amp|quot|nbsp|#39);/g, (_, name) => ENTITIES[name]);
const tidy = (text) => text.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
const inlineTags = (text) =>
  text
    .replace(/<\/?code>/g, "`")
    .replace(/<\/?b>/g, "")
    .replace(/<br>/g, "\n")
    .replace(/<li>/g, "\n- ")
    .replace(/<\/li>|<\/?[uo]l>/g, "\n");
const rich = (value) => tidy(decode(inlineTags(String(value ?? ""))));
const html = (value) =>
  value
    .split(/(<pre[^>]*>[\s\S]*?<\/pre>)/)
    .map((part) => {
      if (part.startsWith("<pre")) return `\n\`\`\`\n${decode(part.replace(/<[a-z/][^>]*>/gi, ""))}\n\`\`\`\n`;
      const blocks = inlineTags(part)
        .replace(/<\/(td|th)>/g, " | ")
        .replace(/<\/(p|div|tr|h[1-6]|table|b)>/g, "\n")
        .replace(/<[a-z/][^>]*>/gi, "");
      return decode(blocks);
    })
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
const fence = (code) => (code ? `\`\`\`\n${String(code).trim()}\n\`\`\`` : "");
const join = (...parts) => parts.filter(Boolean).join("\n\n");
const bullets = (items) => items.map((item) => `- ${rich(item)}`).join("\n");
const hash = (text) => crypto.createHash("sha256").update(text).digest("hex").slice(0, 10);

const documents = [];
const questions = [];
const addDocument = ({ sections, links = [], ...doc }) => {
  const filled = sections.map(([heading, text]) => ({ heading: rich(heading), text })).filter((s) => s.text?.trim());
  if (filled.length) documents.push({ url: links[0] ?? null, path: null, links, trust: "verified", ...doc, sections: filled });
};
const withLang = (lang, build) => {
  App.lang = lang;
  return build();
};

const LABELS = {
  question: ["Вопрос", "Question", "Frage"],
  answer: ["Ответ вслух", "Spoken answer", "Gesprochene Antwort"],
  deep: ["Подробно", "In depth", "Im Detail"],
  traps: ["Ловушки", "Traps", "Fallen"],
  follow: ["Что спросят дальше", "Follow-up questions", "Anschlussfragen"],
  strong: ["Сильный ответ", "Strong signals", "Starke Signale"],
  weak: ["Слабый ответ", "Weak signals", "Schwache Signale"],
  input: ["Вход", "Input", "Eingabe"],
  output: ["Выход", "Output", "Ausgabe"],
  correct: ["верно", "correct", "richtig"],
  wrong: ["неверно", "wrong", "falsch"],
  solution: ["Решение", "Solution", "Lösung"],
  why: ["Почему", "Why", "Warum"],
  start: ["Начальная архитектура", "Components", "Komponenten"],
  notyet: ["Пока не нужно", "Not needed yet", "Noch nicht nötig"],
  grow: ["Когда расти дальше", "When to grow", "Wann es wächst"],
  weight: ["вес", "weight", "Gewicht"],
  plan: ["План подготовки, день", "Preparation plan, day", "Vorbereitungsplan, Tag"],
};
const label = (name) => LABELS[name][LANGS.indexOf(App.lang)];

const lessonDocument = (lesson, lang) => {
  const view = Data.view(lesson);
  if (view.lang !== lang) return;
  const sections = view.steps.map((step) => [
    step.title,
    join(
      rich(step.text),
      step.list && bullets(step.list),
      step.input && `${label("input")}:\n${fence(step.input)}`,
      fence(step.code),
      step.out && `${label("output")}:\n${fence(step.out)}`,
      rich(step.idea),
    ),
  ]);
  if (view.d) sections.unshift([view.t, rich(view.d)]);
  addDocument({
    id: `lesson/${lesson.id}/${lang}`, source: "lesson", kind: "lesson", title: rich(view.t), lang, topic: view.g,
    path: `app/index.html#/${lesson.id}/1`, links: lesson.sources, sections,
  });
};

const blockName = (id) => pick(Data.blocks.find((b) => b.id === id)?.t, App.lang) || id;

const interviewDocument = (q, lang) => {
  const say = (value) => rich(pick(value, lang));
  const deep = join(say(q.deep), fence(q.code));
  const traps = bullets((q.traps || []).map((x) => pick(x, lang)));
  const follow = (q.follow || []).map((f) => `${say(f.q)}\n${say(f.a)}`).join("\n\n");
  const id = `interview/${q.id}/${lang}`;
  addDocument({
    id, source: "interview", kind: "question", title: say(q.q), lang, topic: blockName(q.block),
    path: `app/index.html#/interview/${q.block}/${q.id}`, links: q.sources,
    sections: [[label("answer"), say(q.short)], [label("deep"), deep], [label("traps"), traps], [label("follow"), follow]],
  });
  questions.push({
    id, source: "interview", block: q.block, level: q.level, lang, question: say(q.q), options: [], answer: say(q.short),
    explanation: join(deep, traps && `${label("traps")}:\n${traps}`, follow && `${label("follow")}:\n${follow}`), trust: "verified",
  });
};

const stageDocument = (stage, lang) => {
  const list = (items) => bullets((items || []).map((x) => pick(x, lang)));
  addDocument({
    id: `stage/${stage.id}/${lang}`, source: "interview", kind: "stage", title: rich(pick(stage.t, lang)), lang, topic: App.t("stagesTitle"),
    path: "app/index.html#/interview", links: stage.sources,
    sections: [[stage.t[lang], rich(pick(stage.what, lang))], [label("strong"), list(stage.strong)], [label("weak"), list(stage.weak)]],
  });
};

const planDocument = (day, lang) =>
  addDocument({
    id: `plan/${day.day}/${lang}`, source: "interview", kind: "plan", title: `${label("plan")} ${day.day}: ${rich(pick(day.t, lang))}`, lang,
    topic: label("plan"), path: "app/index.html#/interview",
    sections: [[pick(day.t, lang), join(bullets(day.do.map((x) => pick(x, lang))), day.blocks.map(blockName).join(", "))]],
  });

const lastLine = (text) => text.replace(/^```[^]*?^```/gm, "").split("\n").filter((line) => line.trim()).at(-1);
const markdownText = (q, value) => (q.kind === "bank" ? String(value) : rich(value));
const quizDocument = (q, lang, source, id, topic, path) => {
  const say = (value) => markdownText(q, pick(value, lang));
  const letter = (index) => (q.kind === "bank" ? `${"ABCDEFGH"[index]}. ` : "");
  const options = q.options.map((o, i) => ({ text: letter(i) + say(o.t), correct: o.ok, why: o.why ? say(o.why) : "" }));
  const right = options.filter((o) => o.correct).map((o) => o.text);
  const question = join(say(q.q), fence(q.code));
  const optionLines = options.map((o) => `- [${label(o.correct ? "correct" : "wrong")}] ${o.text}${o.why ? `\n  ${o.why}` : ""}`).join("\n");
  const explanation = join(q.sum && say(q.sum), q.solution && `${label("solution")}:\n${fence(q.solution)}`, q.en, q.ru);
  const trust = Q.isUnverified(q) || q.set === "base" ? "unverified" : "verified";
  addDocument({
    id, source, kind: "question", title: lastLine(say(q.q)).slice(0, 200), lang, topic, path, links: q.links, trust,
    sections: [[label("question"), join(question, optionLines)], [label("why"), explanation]],
  });
  questions.push({ id, source, block: topic, level: q.level, lang, question, options, answer: right.join("\n"), explanation, trust });
};

const certDocument = (cert, lang) =>
  addDocument({
    id: `cert/${cert.id}/${lang}`, source: "cert", kind: "certification", title: cert.name, lang, topic: cert.level,
    path: "app/index.html#/certs", links: [cert.url, cert.guideUrl].filter(Boolean),
    sections: [
      [cert.name, join(rich(pick(cert.notes, lang)), `status: ${cert.status}, exam guide: ${cert.examVersion}, questions: ${cert.questions}, minutes: ${cert.minutes}`)],
      ...cert.sections.map((s) => [`${s.name} (${label("weight")} ${s.weight ?? "?"}%)`, s.topics.map((x) => `- ${rich(pick(x.t, lang))}`).join("\n")]),
    ],
  });

const blueprintDocument = (blueprint, lang) => {
  const say = (value) => rich(pick(value, lang));
  addDocument({
    id: `blueprint/${blueprint.id}/${lang}`, source: "blueprint", kind: "architecture", title: say(blueprint.t), lang, topic: "architecture",
    path: `app/index.html#/blueprints/${blueprint.id}`, links: blueprint.sources,
    sections: [
      [blueprint.t[lang], say(blueprint.d)],
      ...blueprint.stages.map((s) => [
        `${say(s.h)} (${say(blueprint.axis)}: ${s.label})`,
        join(
          say(s.p),
          s.chips.map(([name, value]) => `${say(name)}: ${say(value)}`).join("; "),
          `${label("start")}:\n${s.run.map((r) => `- ${rich(r.n)}: ${say(r.why)}`).join("\n")}`,
          s.notyet?.length && `${label("notyet")}:\n${bullets(s.notyet.map((x) => pick(x, lang)))}`,
          s.grow?.length && `${label("grow")}:\n${bullets(s.grow.map((x) => pick(x, lang)))}`,
        ),
      ]),
    ],
  });
};

const videoDocument = (video, lang) =>
  addDocument({
    id: `video/${new URL(video.url).searchParams.get("v")}/${lang}`, source: "video", kind: "video", title: video.title, lang,
    topic: video.exam || "interview", trust: "third_party", links: [video.url],
    sections: [[video.title, join(rich(pick(video.note, lang)), `${video.channel}, ${video.date}`, (video.marks || []).map((m) => `- ${m.time} ${pick(m.t, lang)}`).join("\n"))]],
  });

for (const lang of LANGS) {
  withLang(lang, () => {
    Data.lessons.forEach((lesson) => lessonDocument(lesson, lang));
    Data.interview.forEach((q) => interviewDocument(q, lang));
    Data.stages.forEach((stage) => stageDocument(stage, lang));
    Data.plan.forEach((day) => planDocument(day, lang));
    Data.certs.forEach((cert) => certDocument(cert, lang));
    Data.blueprints.forEach((blueprint) => blueprintDocument(blueprint, lang));
    Data.videos.forEach((video) => videoDocument(video, lang));
    Q.lessons.forEach((q) => quizDocument(q, lang, "quiz", `quiz/${q.lesson}-${hash(q.key)}/${lang}`, Data.view(Data.byId.get(q.lesson)).g, `app/index.html#/${q.lesson}/1`));
  });
}

App.lang = "ru";
for (const set of ["exam", "exam2", "exam3", "genai", "base", "hard"]) {
  Q[set].forEach((q) => quizDocument(q, "ru", "exam", `exam/${set}-${hash(q.key)}/ru`, q.topic, "app/index.html#/practice"));
}
ctx.THEORY.forEach((part, index) =>
  addDocument({
    id: `theory/${index + 1}/ru`, source: "theory", kind: "theory", title: rich(part.t), lang: "ru", topic: "Delta Lake", trust: "unverified",
    path: "app/index.html#/cheatsheets", sections: html(part.h).split(/\n(?=### )/).map((text) => [part.t, text]),
  }),
);
App.lang = "en";
for (const index of Q.BANKS.keys()) {
  const list = await Q.bank(index);
  list.forEach((q) => quizDocument(q, "en", "bank", `bank/${q.key}/en`, `${Q.BANKS[index][0]}: ${q.topic}`, "app/index.html#/practice"));
}

process.stdout.write(JSON.stringify({ documents, questions }));
