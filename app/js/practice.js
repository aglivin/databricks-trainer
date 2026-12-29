(() => {
  const App = window.App;
  const { esc, t, icons } = App;
  const Data = App.data;
  const Q = App.questions;
  const PRO_BANK = 0;
  const MODES = ['all', 'new', 'bad'];
  const EMPTY = { topic: '', level: 0, mode: 'all', pos: 0, part: 0, key: '' };
  let state = null;
  let mistakes = null;

  const topicsOf = (list) => [...new Set(list.map((q) => q.topic))];
  const isMap = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const readPlace = (id) => {
    const saved = App.store.map('dbxfeed')[id];
    if (!isMap(saved)) return { ...EMPTY };
    return {
      ...EMPTY,
      topic: typeof saved.topic === 'string' ? saved.topic : '',
      level: [1, 2, 3].includes(saved.level) ? saved.level : 0,
      mode: MODES.includes(saved.mode) ? saved.mode : 'all',
      key: typeof saved.key === 'string' ? saved.key : '',
    };
  };
  const writePlace = (id, { topic, level, mode, key }) => App.store.set('dbxfeed', { ...App.store.map('dbxfeed'), [id]: { topic, level, mode, key } });
  const placeAccess = (id) => ({ read: () => readPlace(id), write: (v) => writePlace(id, v) });
  const baseAccess = (which) => ({
    read() {
      const s = Q.baseView(which);
      return { topic: s.t === '-1' ? '' : Q.baseTopics[+s.t] || '', level: 0, mode: s.m, pos: s.p, part: 0, key: readPlace(which ? 'hard' : 'base').key };
    },
    write(v) {
      const s = Q.baseView(which);
      Object.assign(s, { t: v.topic ? String(Q.baseTopics.indexOf(v.topic)) : '-1', m: v.mode, p: v.pos });
      Q.saveBase();
      writePlace(which ? 'hard' : 'base', v);
    },
  });
  const bankPlace = () => `oss${Q.bankView().c}`;
  const bankAccess = {
    read() {
      const f = Q.bankView();
      return { topic: f.s, level: 0, mode: f.m, pos: f.p, part: +f.k, key: readPlace(bankPlace()).key };
    },
    write(v) {
      Object.assign(Q.bankView(), { s: v.topic, m: v.mode, p: v.pos, k: v.part });
      Q.saveBank();
      writePlace(bankPlace(), v);
    },
  };
  const switchBank = (index) => {
    if (!Q.BANKS[index] || index === Q.bankView().c) return;
    Object.assign(Q.bankView(), { c: index, s: '', p: 0 });
    Q.saveBank();
  };
  const topicAccess = {
    read: () => ({ ...EMPTY }),
    write() {
      const q = state.list[state.feed.pos];
      if (q) history.replaceState(null, '', `#/practice/${state.path}/${state.items.indexOf(q) + 1}`);
    },
  };

  const SETS = {
    lessons: { title: 'setLessons', text: 'setLessonsText', isNew: true, items: () => Q.lessons, access: placeAccess('lessons') },
    exam2: { title: 'setExam2', text: 'setExam2Text', items: () => Q.exam2, access: placeAccess('exam2') },
    exam3: { title: 'setExam3', text: 'setExam3Text', isNew: true, items: () => Q.exam3, access: placeAccess('exam3') },
    exam: { title: 'setExam', text: 'setExamText', items: () => Q.exam, access: placeAccess('exam') },
    genai: { title: 'setGenai', text: 'setGenaiText', items: () => Q.genai, access: placeAccess('genai') },
    base: { title: 'setBase', text: 'setBaseText', items: () => Q.base, access: baseAccess(0) },
    hard: { title: 'setHard', text: 'setHardText', items: () => Q.hard, access: baseAccess(1) },
    oss: { title: 'setOss', text: 'setOssText', items: () => Q.bank(Q.bankView().c), access: bankAccess },
    topic: { title: 'setTopic', text: 'setTopicText', items: (lesson) => Q.forLesson(lesson), access: topicAccess },
    mistakes: { title: 'setMistakes', text: 'setMistakesText', items: () => collectMistakes(), access: placeAccess('mistakes') },
  };

  const localItems = () => ['lessons', 'exam2', 'exam3', 'exam', 'genai', 'base', 'hard'].flatMap((id) => Q[id]);
  const collectMistakes = async () => {
    if (mistakes) return mistakes;
    const banks = await Promise.all(Q.banksWithAnswers().map((i) => Q.bank(i).catch(() => [])));
    mistakes = [...localItems(), ...banks.flat()].filter((q) => Q.status(q) === 'n');
    return mistakes;
  };

  const matches = (q, v) => (!v.topic || q.topic === v.topic) && (!v.level || q.level === v.level) && (!v.part || q.part === v.part);
  const dropStaleFilters = (items, view) => {
    if (!items.some((q) => q.topic === view.topic)) view.topic = '';
    if (!items.some((q) => q.level === view.level)) view.level = 0;
    if (!items.some((q) => matches(q, view))) Object.assign(view, { topic: '', level: 0, part: 0 });
  };
  const filterItems = () => {
    const v = state.view;
    state.list = state.items.filter((q) => {
      const status = Q.status(q);
      return matches(q, v) && (v.mode === 'all' || (v.mode === 'new' ? !status : status === 'n'));
    });
  };
  const startAt = () => {
    const { key, pos } = state.view;
    if (!key) return state.list[pos] ? pos : 0;
    const from = state.items.findIndex((q) => q.key === key);
    const later = new Set(from < 0 ? [] : state.items.slice(from));
    return Math.max(0, state.list.findIndex((q) => later.has(q)));
  };
  const persist = () => {
    const { pos } = state.feed;
    Object.assign(state.view, { pos, key: state.list[pos]?.key || '' });
    state.access.write(state.view);
  };
  const buildFeed = (pos) => {
    const { id, items, list, view } = state;
    state.feed = App.feed.create({
      list,
      pos,
      past: true,
      topicName,
      status: () => {
        const s = Q.score(items);
        return t('feedStatus', { r: s.right, w: s.wrong });
      },
      emptyText: () => {
        const noMistakes = id === 'mistakes' ? !items.length : view.mode === 'bad' && !items.some((q) => Q.status(q) === 'n');
        return t(noMistakes ? 'noMistakes' : 'nothingLeft');
      },
      onMove: persist,
      onAnswer(q, card) {
        Q.record(q, q.kind === 'bank' ? [...card.chosen][0] : card.result);
        if (id !== 'mistakes') mistakes = null;
        paintScore();
      },
    });
  };
  const rebuild = () => {
    filterItems();
    App.feed.close();
    buildFeed(0);
    persist();
    paint();
    App.feed.settle();
  };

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

  const scoreHtml = () => {
    const s = Q.score(state.items);
    const rows = topicsOf(state.items)
      .map((topic) => {
        const x = Q.score(state.items.filter((q) => q.topic === topic));
        return `<li><span>${esc(topicName(topic))}</span>${App.bar(x.right, x.total)}<b>${x.right} / ${x.total}</b></li>`;
      })
      .join('');
    const open = App.$('#score details')?.open ? ' open' : '';
    return `<details class="panel"${open}><summary>${esc(t('answered', { a: s.right + s.wrong, n: s.total, r: s.right, w: s.wrong }))}</summary><h2>${esc(t('scoreByTopic'))}</h2><ul class="scores">${rows}</ul>${state.id === 'mistakes' ? '' : `<p><button data-quiz="reset">${esc(t('resetSet'))}</button></p>`}</details>`;
  };
  const paintScore = () => (App.$('#score').innerHTML = scoreHtml());
  const paint = () => {
    App.$('#filters').innerHTML = filtersHtml();
    paintScore();
    App.feed.open(state.feed);
  };

  const openSet = async (id, args, main, previous) => {
    const set = SETS[id];
    if (id === 'oss' && args.length) {
      switchBank(+args[0]);
      history.replaceState(null, '', '#/practice/oss');
    }
    const topicLesson = id === 'topic' ? Data.byId.get(args[0]) : null;
    const path = topicLesson ? `topic/${args[0]}` : id;
    const asked = Math.max(0, (parseInt(args[1], 10) || 1) - 1);
    const kept = previous?.path === path ? previous : null;
    if (id === 'mistakes' && !kept) mistakes = null;
    const title = topicLesson ? `${t('setTopic')}: ${Data.view(topicLesson).t}` : t(set.title);
    const backTo = topicLesson ? topicLesson.id + '/' + Data.view(topicLesson).steps.length : 'practice';
    main.innerHTML = `<div class="page narrow withbar"><a class="crumblink" href="#/${backTo}">${icons.back}${esc(topicLesson ? Data.view(topicLesson).t : t('nav_practice'))}</a><header class="pagehead"><h1 tabindex="-1">${esc(title)}</h1><p>${esc(t(set.text))}</p></header><div id="filters"></div><div id="score"></div><div id="runner"><p class="muted">${esc(t('loading'))}</p></div>${id === 'oss' ? licenseHtml() : ''}</div>`;
    if (kept) {
      state = kept;
      if (topicLesson && state.items[asked] !== state.list[state.feed.pos]) {
        state.view = { ...EMPTY };
        filterItems();
        buildFeed(state.list[asked] ? asked : 0);
      }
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
    state = { id, path, items, access: set.access, view: set.access.read() };
    if (!MODES.includes(state.view.mode) || id === 'mistakes') state.view.mode = 'all';
    dropStaleFilters(items, state.view);
    if (topicLesson) state.view.pos = asked;
    filterItems();
    buildFeed(startAt());
    persist();
    paint();
    return title;
  };

  const licenseHtml = () => `<details class="panel license"><summary>${esc(t('licenseTitle'))}</summary><p>${esc(t('licenseText'))} ${App.outLink('https://github.com/kengio/databricks-certification-study-guide', 'Databricks Certification Study Guide (kengio)')}</p><pre>${esc(MIT)}</pre></details>`;

  const setCard = (id) => {
    const set = SETS[id];
    if (id === 'oss') return bankCard('oss', t(set.title), t(set.text), Q.bankAnswered(), Q.BANKS.reduce((n, b) => n + b[1], 0));
    const items = set.items();
    if (!items.length) return '';
    const s = Q.score(items);
    return card(id, t(set.title), t(set.text), s.right, s.total, t('rightOf', { n: s.right, total: s.total }), items[0].lang, set.isNew);
  };
  const bankCard = (path, title, text, answered, total) => card(path, title, text, answered, total, t('answeredOf', { n: answered, total }), 'en');
  const proBankCard = () => {
    const total = Q.BANKS[PRO_BANK][1];
    return bankCard(`oss/${PRO_BANK}`, t('setProBank', { n: total }), t('setProBankText'), Q.bankAnswered(PRO_BANK), total);
  };
  const card = (id, title, text, value, total, foot, lang, isNew) =>
    `<a class="panel card" href="#/practice/${id}"><h3>${esc(title)}${isNew ? ` <i class="new">${esc(t('new'))}</i>` : ''}${App.badge(lang)}</h3><p>${esc(text)}</p>${App.bar(value, total)}<p class="cardfoot"><span>${esc(foot)}</span>${icons.next}</p></a>`;

  const hub = (main) => {
    const wrong = localItems().filter((q) => Q.status(q) === 'n').length;
    const mock = App.mock.info();
    main.innerHTML = `<div class="page"><header class="pagehead"><h1 tabindex="-1">${esc(t('practiceTitle'))}</h1><p>${esc(t('practiceLead'))}</p></header>
<div class="sechead"><h2>Data Engineer Professional</h2></div><div class="cards"><a class="panel card accent" href="#/practice/mock"><h3>${esc(t('mockTitle'))}</h3><p>${esc(t('mockLead', { n: mock.questions, m: mock.minutes }))}</p><p class="cardfoot"><span>${esc(mock.active ? t('mockActive') : mock.last ? t('mockLast', { p: mock.last }) : t('start'))}</span>${icons.next}</p></a>${setCard('exam2')}${proBankCard()}</div>
<div class="cards"><a class="panel card hotcard" href="#/practice/mistakes"><h3>${esc(t('setMistakes'))}</h3><p>${esc(t('setMistakesText'))}</p><p class="cardfoot"><span>${esc(t('mistakesN', { n: wrong }))}${Q.bankAnswered() ? ` + ${esc(t('bankWord'))}` : ''}</span>${icons.next}</p></a></div>
<div class="sechead"><h2>${esc(t('otherSets'))}</h2></div><div class="cards">${['lessons', 'exam3', 'exam', 'genai', 'base', 'hard', 'oss'].map(setCard).join('')}</div>${licenseHtml()}</div>`;
    return t('nav_practice');
  };

  App.practice = {
    reload() {
      Q.reload();
      mistakes = null;
    },
    restart() {
      state = null;
      App.mock.leave();
    },
  };
  App.sections.practice = {
    render(args, main) {
      const [id, ...rest] = args;
      const previous = state;
      state = null;
      App.feed.close();
      if (id === 'mock') return App.mock.render(rest, main);
      App.mock.leave();
      if (id === 'topic' && !Data.byId.has(rest[0])) return hub(main);
      if (!Object.hasOwn(SETS, id || '')) return hub(main);
      return openSet(id, rest, main, previous);
    },
    settle: App.feed.settle,
    leave() {
      state = null;
      App.feed.close();
      App.mock.leave();
    },
    click(target) {
      if (App.route.args[0] === 'mock') return App.mock.click(target);
      if (!state || App.feed.click(target)) return;
      const reset = target.closest('[data-quiz="reset"]');
      if (!reset) return;
      App.confirmTap(reset, () => {
        Q.clear(state.items);
        rebuild();
      });
    },
    change(target) {
      if (App.route.args[0] === 'mock') return App.mock.change(target);
      if (!state) return;
      const name = target.dataset.filter;
      if (!name) return;
      if (name === 'bank') {
        switchBank(+target.value);
        state = null;
        return App.render({ keepScroll: true });
      }
      state.view[name] = ['level', 'part'].includes(name) ? +target.value : target.value;
      rebuild();
      App.$(`[data-filter="${name}"]`)?.focus();
    },
    key(e) {
      if (App.route.args[0] === 'mock') return App.mock.key(e);
      return App.feed.key(e);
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
