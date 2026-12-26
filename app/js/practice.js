(() => {
  const App = window.App;
  const { esc, rich, t, icons, pick } = App;
  const Data = App.data;
  const Q = App.questions;
  const LETTERS = 'ABCD';
  const MODES = ['all', 'new', 'bad'];
  const memory = {};
  let state = null;
  let mistakes = null;

  const topicsOf = (list) => [...new Set(list.map((q) => q.topic))];
  const local = (id) => (memory[id] ||= { topic: '', level: 0, mode: 'all', pos: 0, part: 0 });
  const baseAccess = (which) => ({
    read() {
      const s = Q.baseView(which);
      return { topic: s.t === '-1' ? '' : Q.baseTopics[+s.t] || '', level: 0, mode: s.m, pos: s.p, part: 0 };
    },
    write(v) {
      const s = Q.baseView(which);
      Object.assign(s, { t: v.topic ? String(Q.baseTopics.indexOf(v.topic)) : '-1', m: v.mode, p: v.pos });
      Q.saveBase();
    },
  });
  const memoryAccess = (id) => ({ read: () => ({ ...local(id) }), write: (v) => Object.assign(local(id), v) });
  const bankAccess = {
    read() {
      const f = Q.bankView();
      return { topic: f.s, level: 0, mode: f.m, pos: f.p, part: +f.k };
    },
    write(v) {
      Object.assign(Q.bankView(), { s: v.topic, m: v.mode, p: v.pos, k: v.part });
      Q.saveBank();
    },
  };

  const SETS = {
    lessons: { title: 'setLessons', text: 'setLessonsText', isNew: true, items: () => Q.lessons, access: memoryAccess('lessons') },
    exam2: { title: 'setExam2', text: 'setExam2Text', items: () => Q.exam2, access: memoryAccess('exam2') },
    exam3: { title: 'setExam3', text: 'setExam3Text', isNew: true, items: () => Q.exam3, access: memoryAccess('exam3') },
    exam: { title: 'setExam', text: 'setExamText', items: () => Q.exam, access: memoryAccess('exam') },
    genai: { title: 'setGenai', text: 'setGenaiText', items: () => Q.genai, access: memoryAccess('genai') },
    base: { title: 'setBase', text: 'setBaseText', items: () => Q.base, access: baseAccess(0) },
    hard: { title: 'setHard', text: 'setHardText', items: () => Q.hard, access: baseAccess(1) },
    oss: { title: 'setOss', text: 'setOssText', items: () => Q.bank(Q.bankView().c), access: bankAccess },
    topic: { title: 'setTopic', text: 'setTopicText', items: (lesson) => Q.forLesson(lesson), access: null },
    mistakes: { title: 'setMistakes', text: 'setMistakesText', items: () => collectMistakes(), access: memoryAccess('mistakes') },
  };

  const localItems = () => ['lessons', 'exam2', 'exam3', 'exam', 'genai', 'base', 'hard'].flatMap((id) => Q[id]);
  const collectMistakes = async () => {
    if (mistakes) return mistakes;
    const banks = await Promise.all(Q.banksWithAnswers().map((i) => Q.bank(i).catch(() => [])));
    mistakes = [...localItems(), ...banks.flat()].filter((q) => Q.status(q) === 'n');
    return mistakes;
  };

  const filterItems = () => {
    const v = state.view;
    state.list = state.items.filter((q) => {
      const status = Q.status(q);
      return (!v.topic || q.topic === v.topic) && (!v.level || q.level === v.level) && (!v.part || q.part === v.part) && (v.mode === 'all' || (v.mode === 'new' ? !status : status === 'n'));
    });
    if (v.pos >= state.list.length || v.pos < 0) v.pos = 0;
  };
  const ask = () => {
    const q = state.list[state.view.pos];
    state.done = false;
    state.chosen = new Set();
    state.order = q ? (q.kind === 'bank' ? q.options.map((_, i) => i) : App.shuffle(q.options.map((_, i) => i))) : [];
  };
  const persist = () => state.access.write(state.view);

  const option = (value, label, selected) => `<option value="${esc(value)}"${String(value) === String(selected) ? ' selected' : ''}>${esc(label)}</option>`;
  const select = (name, label, options) => `<label><span>${esc(label)}</span><select data-filter="${name}">${options}</select></label>`;
  const filtersHtml = () => {
    const v = state.view;
    const parts = [];
    if (state.id === 'oss') {
      parts.push(select('bank', t('fBank'), Q.BANKS.map(([name, n], i) => option(i, `${name}: ${n}`, Q.bankView().c)).join('')));
      parts.push(select('part', t('fPart'), ['partAll', 'part1', 'part2', 'part3'].map((k, i) => option(i, t(k), v.part)).join('')));
    }
    const topics = topicsOf(state.items);
    if (topics.length > 1) parts.push(select('topic', t('fTopic'), option('', t('allTopics'), v.topic) + topics.map((x) => option(x, topicName(x), v.topic)).join('')));
    const levels = [...new Set(state.items.map((q) => q.level))].sort();
    if (!['oss', 'base', 'hard'].includes(state.id) && levels.length > 1) parts.push(select('level', t('fLevel'), option(0, t('allLevels'), v.level) + levels.map((l) => option(l, Q.levelName(l), v.level)).join('')));
    if (state.id !== 'mistakes') parts.push(select('mode', t('fMode'), MODES.map((m) => option(m, t(`mode_${m}`), v.mode)).join('')));
    return `<div class="filters">${parts.join('')}</div>`;
  };
  const topicName = (topic) => {
    const group = Data.groups.find((g) => g.name === topic);
    return group && state?.id === 'lessons' ? Data.groupTitle(group) : App.dict(topic);
  };

  const optionHtml = (q, index, n) => {
    const o = q.options[index];
    const letter = q.kind === 'base' ? n + 1 : LETTERS[n];
    const body = `<span class="letter">${letter}</span><span class="otext">${Q.optionText(q, o)}`;
    const checked = state.chosen.has(index);
    if (!state.done) {
      if (q.kind === 'base') return `<button class="opt" data-choose="${index}">${body}</span></button>`;
      return `<label class="opt"><input type="${q.kind === 'bank' ? 'radio' : 'checkbox'}" name="opt" data-choose="${index}"${checked ? ' checked' : ''}>${body}</span></label>`;
    }
    const good = q.kind === 'multi' ? checked === o.ok : true;
    const cls = o.ok ? (q.kind === 'multi' && !checked ? 'ok miss' : 'ok') : checked ? 'no' : '';
    const verdict = q.kind === 'multi' ? t(o.ok ? (good ? 'optRightPicked' : 'optRightMissed') : checked ? 'optWrongPicked' : 'optWrongSkipped') : o.ok ? t('optRight') : checked ? t('optWrong') : '';
    const why = o.why ? `<small>${verdict ? `<b>${esc(verdict)}</b> ` : ''}${rich(pick(o.why))}</small>` : verdict ? `<small><b>${esc(verdict)}</b></small>` : '';
    return `<div class="opt done ${cls}">${body}${why}</span></div>`;
  };

  const bankExplain = (q) => {
    const chosen = [...state.chosen][0];
    const right = chosen === q.answer;
    const part = right ? '' : Q.whyNot(q, chosen);
    const useRu = App.lang === 'ru' && q.ru;
    const main = useRu ? `<p>${Q.inline(q.ru)}</p>` : Q.markdown(q.en || q.ru);
    const other = useRu ? q.en : q.en && q.ru;
    return `${right ? '' : `<div class="mine"><b>${esc(t('whyNot', { l: LETTERS[chosen] }))}</b><br>${part ? Q.inline(part) : esc(t('compare'))}</div>`}<div class="right"><b>${esc(t('review'))}${App.badge(useRu ? 'ru' : 'en')}</b>${main}</div>${q.fixed ? `<p>${esc(t('fixedNote'))}</p>` : ''}${other ? `<details><summary>${esc(t(useRu ? 'originalEn' : 'reviewRu'))}</summary>${useRu ? Q.markdown(other) : `<p>${Q.inline(other)}</p>`}</details>` : ''}`;
  };
  const verdictHtml = (q) => {
    const status = state.result;
    const count = q.options.filter((o) => o.ok).length;
    const title = q.kind === 'multi' ? `${t(status ? 'allRight' : 'hasMistake')} ${t('rightCount', { n: count })}` : q.kind === 'bank' ? `${t(status ? 'right' : 'wrong')} ${t('rightAnswer', { l: LETTERS[q.answer] })}` : t(state.gaveUp ? 'answerReview' : status ? 'right' : 'wrong');
    const body = q.kind === 'bank' ? bankExplain(q) : `${App.block(pick(q.sum))}${App.pre(q.solution)}`;
    const links = q.links.length ? `<p class="srcs">${q.links.map((u, i) => App.outLink(u, esc(t('sourceN', { n: i + 1 })))).join(' ')}</p>` : '';
    const lesson = q.lesson && Data.byId.has(q.lesson) ? `<p><b>${esc(t('lesson'))}:</b> ${App.lessonLink(q.lesson)}</p>` : '';
    return `<div class="verdict ${status ? 'good' : 'bad'}"><h2 tabindex="-1">${esc(title)}</h2>${body}${links}${lesson}</div>`;
  };
  const cardHtml = () => {
    const q = state.list[state.view.pos];
    if (!q) return `<section class="panel qcard"><h2 tabindex="-1">${esc(t(state.view.mode === 'bad' || state.id === 'mistakes' ? 'noMistakes' : 'nothingLeft'))}</h2></section>`;
    const text = q.kind === 'bank' ? `<div class="bigq bank" lang="en" tabindex="-1">${Q.markdown(q.q)}</div>` : `<h2 class="bigq" tabindex="-1">${rich(pick(q.q))}</h2>`;
    const hint = q.kind === 'multi' && !state.done ? `<p class="muted">${esc(t('pickAll'))}</p>` : '';
    const giveUp = q.kind === 'base' && !state.done ? `<button data-quiz="giveup">${esc(t('showAnswer'))}</button>` : '';
    const check = q.kind !== 'base' && !state.done ? `<button class="primary" data-quiz="check"${q.kind === 'bank' && !state.chosen.size ? ' disabled' : ''}>${esc(t('check'))}</button>` : '';
    const nextClass = state.done || q.kind === 'base' ? 'primary' : '';
    return `<section class="panel qcard"><div class="qmeta"><span>${state.view.pos + 1} / ${state.list.length}</span><span class="tag lilac">${esc(topicName(q.topic))}</span><span class="tag sand">${esc(Q.levelName(q.level))}</span>${q.fixed ? `<span class="tag">${esc(t('fixed'))}</span>` : ''}${Q.isUnverified(q) ? `<span class="tag orange">${esc(t('unverified'))}</span>` : ''}${App.badge(q.lang)}</div>
${text}${App.pre(q.code)}${hint}<div class="opts" role="group" aria-label="${esc(t('options'))}">${state.order.map((index, n) => optionHtml(q, index, n)).join('')}</div>${state.done ? verdictHtml(q) : ''}</section>
<div class="nextbar"><button data-quiz="prev">${icons.back}<span>${esc(t('back'))}</span></button>${giveUp}${check}<button class="${nextClass}" data-quiz="next"><span>${esc(t('next'))}</span>${icons.next}</button></div>`;
  };
  const scoreHtml = () => {
    const s = Q.score(state.items);
    const rows = topicsOf(state.items)
      .map((topic) => {
        const x = Q.score(state.items.filter((q) => q.topic === topic));
        return `<li><span>${esc(topicName(topic))}</span>${App.bar(x.right, x.total)}<b>${x.right} / ${x.total}</b></li>`;
      })
      .join('');
    return `<section class="panel"><h2>${esc(t('scoreByTopic'))}</h2><p><b>${esc(t('answered', { a: s.right + s.wrong, n: s.total, r: s.right, w: s.wrong }))}</b></p><ul class="scores">${rows}</ul>${state.id === 'mistakes' ? '' : `<p><button data-quiz="reset">${esc(t('resetSet'))}</button></p>`}</section>`;
  };
  const paint = (scroll) => {
    const runner = App.$('#runner');
    if (!runner) return;
    App.$('#filters').innerHTML = filtersHtml();
    runner.innerHTML = cardHtml();
    App.$('#score').innerHTML = scoreHtml();
    if (!scroll) return;
    App.$('.qcard')?.scrollIntoView({ block: 'start' });
    App.$('.qcard .bigq, .qcard h2')?.focus({ preventScroll: true });
  };

  const finish = () => {
    const q = state.list[state.view.pos];
    if (!q || state.done) return;
    if (q.kind === 'bank') {
      const chosen = [...state.chosen][0];
      if (chosen === undefined) return;
      state.result = chosen === q.answer;
      Q.record(q, chosen);
    } else if (q.kind === 'multi') {
      state.result = q.options.every((o, i) => o.ok === state.chosen.has(i));
      Q.record(q, state.result);
    } else {
      state.result = state.chosen.has(0);
      state.gaveUp = !state.chosen.size;
      Q.record(q, state.result);
    }
    state.done = true;
    if (state.id !== 'mistakes') mistakes = null;
    paint();
    App.$('.verdict')?.scrollIntoView({ block: 'nearest' });
    App.$('.verdict h2')?.focus({ preventScroll: true });
  };
  const move = (delta) => {
    if (!state.list.length) return;
    const q = state.list[state.view.pos];
    const at = state.view.pos;
    if (state.done && state.view.mode !== 'all') {
      filterItems();
      const stays = state.list.indexOf(q);
      state.view.pos = stays >= 0 ? stays + delta : delta > 0 ? at : at - 1;
    } else state.view.pos = at + delta;
    if (state.list.length) state.view.pos = (state.view.pos + state.list.length) % state.list.length;
    else state.view.pos = 0;
    persist();
    ask();
    paint(true);
  };

  const openSet = async (id, args, main, previous) => {
    const set = SETS[id];
    const topicLesson = id === 'topic' ? Data.byId.get(args[0]) : null;
    const path = [id, ...args].join('/');
    const kept = previous?.path === path ? previous : null;
    if (id === 'mistakes' && !kept) mistakes = null;
    const title = topicLesson ? `${t('setTopic')}: ${Data.view(topicLesson).t}` : t(set.title);
    const backTo = topicLesson ? topicLesson.id + '/' + Data.view(topicLesson).steps.length : 'practice';
    main.innerHTML = `<div class="page narrow withbar"><a class="crumblink" href="#/${backTo}">${icons.back}${esc(topicLesson ? Data.view(topicLesson).t : t('nav_practice'))}</a><header class="pagehead"><h1 tabindex="-1">${esc(title)}</h1><p>${esc(t(set.text))}</p></header><div id="filters"></div><div id="runner"><p class="muted">${esc(t('loading'))}</p></div><div id="score"></div>${id === 'oss' ? licenseHtml() : ''}</div>`;
    if (kept) {
      state = kept;
      paint();
      return title;
    }
    const token = App.route;
    let items;
    try {
      items = await set.items(args[0]);
    } catch {
      if (App.route === token) App.$('#runner').innerHTML = App.empty(t('loadFailed'), t('loadFailedText'));
      return title;
    }
    if (App.route !== token) return title;
    const access = set.access || memoryAccess(`topic-${args[0]}`);
    state = { id, path, items, access, view: access.read() };
    if (!MODES.includes(state.view.mode) || id === 'mistakes') state.view.mode = 'all';
    if (state.view.topic && !items.some((q) => q.topic === state.view.topic)) state.view.topic = '';
    if (id === 'topic') Object.assign(state.view, { topic: '', level: 0, mode: 'all', pos: Math.max(0, (parseInt(args[1], 10) || 1) - 1) });
    filterItems();
    persist();
    ask();
    paint();
    return title;
  };

  const licenseHtml = () => `<details class="panel license"><summary>${esc(t('licenseTitle'))}</summary><p>${esc(t('licenseText'))} ${App.outLink('https://github.com/kengio/databricks-certification-study-guide', 'Databricks Certification Study Guide (kengio)')}</p><pre>${esc(MIT)}</pre></details>`;

  const setCard = (id) => {
    const set = SETS[id];
    if (id === 'oss') {
      const answered = Q.bankAnswered();
      const total = Q.BANKS.reduce((n, b) => n + b[1], 0);
      return card('oss', t(set.title), t(set.text), answered, total, t('answeredOf', { n: answered, total }), 'en');
    }
    const items = set.items();
    if (!items.length) return '';
    const s = Q.score(items);
    return card(id, t(set.title), t(set.text), s.right, s.total, t('rightOf', { n: s.right, total: s.total }), items[0].lang, set.isNew);
  };
  const card = (id, title, text, value, total, foot, lang, isNew) =>
    `<a class="panel card" href="#/practice/${id}"><h3>${esc(title)}${isNew ? ` <i class="new">${esc(t('new'))}</i>` : ''}${App.badge(lang)}</h3><p>${esc(text)}</p>${App.bar(value, total)}<p class="cardfoot"><span>${esc(foot)}</span>${icons.next}</p></a>`;

  const hub = (main) => {
    const wrong = localItems().filter((q) => Q.status(q) === 'n').length;
    const mock = App.mock.info();
    main.innerHTML = `<div class="page"><header class="pagehead"><h1 tabindex="-1">${esc(t('practiceTitle'))}</h1><p>${esc(t('practiceLead'))}</p></header>
<div class="cards two"><a class="panel card accent" href="#/practice/mock"><h3>${esc(t('mockTitle'))}</h3><p>${esc(t('mockLead', { n: mock.questions, m: mock.minutes }))}</p><p class="cardfoot"><span>${esc(mock.active ? t('mockActive') : mock.last ? t('mockLast', { p: mock.last }) : t('start'))}</span>${icons.next}</p></a>
<a class="panel card hotcard" href="#/practice/mistakes"><h3>${esc(t('setMistakes'))}</h3><p>${esc(t('setMistakesText'))}</p><p class="cardfoot"><span>${esc(t('mistakesN', { n: wrong }))}${Q.bankAnswered() ? ` + ${esc(t('bankWord'))}` : ''}</span>${icons.next}</p></a></div>
<div class="sechead"><h2>${esc(t('setsTitle'))}</h2></div><div class="cards">${['lessons', 'exam2', 'exam3', 'exam', 'genai', 'base', 'hard', 'oss'].map(setCard).join('')}</div>${licenseHtml()}</div>`;
    return t('nav_practice');
  };

  const choose = (index) => {
    const q = state.list[state.view.pos];
    if (!q || state.done) return;
    if (q.kind === 'multi') {
      state.chosen.has(index) ? state.chosen.delete(index) : state.chosen.add(index);
    } else state.chosen = new Set([index]);
    if (q.kind === 'base') return finish();
    App.$$('input[data-choose]').forEach((input) => (input.checked = state.chosen.has(+input.dataset.choose)));
    const check = App.$('[data-quiz="check"]');
    if (check) check.disabled = q.kind === 'bank' && !state.chosen.size;
  };

  App.practice = {
    reload() {
      Q.reload();
      mistakes = null;
    },
    restart() {
      state = null;
    },
  };
  App.sections.practice = {
    render(args, main) {
      const [id, ...rest] = args;
      const previous = state;
      state = null;
      if (id === 'mock') return App.mock.render(rest, main);
      if (id === 'topic' && !Data.byId.has(rest[0])) return hub(main);
      if (!Object.hasOwn(SETS, id || '')) return hub(main);
      return openSet(id, rest, main, previous);
    },
    leave() {
      state = null;
      App.mock.leave();
    },
    click(target, e) {
      if (App.route.args[0] === 'mock') return App.mock.click(target, e);
      if (!state) return;
      const action = target.closest('[data-quiz]');
      const button = target.closest('button[data-choose]');
      if (button) return choose(+button.dataset.choose);
      if (!action) return;
      const run = { prev: () => move(-1), next: () => move(1), check: finish, giveup: finish };
      if (run[action.dataset.quiz]) return run[action.dataset.quiz]();
      App.confirmTap(action, () => {
        Q.clear(state.items);
        state.view.pos = 0;
        filterItems();
        persist();
        ask();
        paint();
      });
    },
    change(target) {
      if (App.route.args[0] === 'mock') return App.mock.change(target);
      if (!state) return;
      if (target.dataset.choose !== undefined) return choose(+target.dataset.choose);
      const name = target.dataset.filter;
      if (!name) return;
      state.view.pos = 0;
      if (name === 'bank') {
        Q.bankView().c = +target.value;
        state.view.topic = '';
        persist();
        state = null;
        return App.render({ keepScroll: true });
      }
      state.view[name] = ['level', 'part'].includes(name) ? +target.value : target.value;
      filterItems();
      persist();
      ask();
      paint();
      App.$(`[data-filter="${name}"]`)?.focus();
    },
    key(e) {
      if (App.route.args[0] === 'mock') return App.mock.key(e);
      if (!state?.list.length) return false;
      const q = state.list[state.view.pos];
      if (e.key === 'ArrowRight') move(1);
      else if (e.key === 'ArrowLeft') move(-1);
      else if (/^[1-4]$/.test(e.key) && !state.done) choose(state.order[+e.key - 1]);
      else if (e.key === 'Enter' && !e.target.closest('button,a,summary')) {
        if (state.done) move(1);
        else if (q.kind === 'multi' || (q.kind === 'bank' && state.chosen.size)) finish();
      } else return false;
      return true;
    },
  };

  const MIT = `MIT License

Copyright (c) 2026 Suppaseth Charoenkarnka

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;
})();
