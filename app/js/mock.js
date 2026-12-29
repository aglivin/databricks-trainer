(() => {
  const App = window.App;
  const { esc, t, icons } = App;
  const Data = App.data;
  const Q = App.questions;
  const LETTERS = 'ABCD';
  const BANK_INDEX = 0;
  let ticker = null;
  let items = new Map();
  let shown = null;
  let live = null;

  const cert = () => Data.certs.find((c) => c.id === 'de-pro');
  const size = () => ({ questions: cert()?.questions || 59, minutes: cert()?.minutes || 120 });
  const isMap = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const valid = (run) =>
    isMap(run) &&
    Array.isArray(run.ids) &&
    run.ids.length > 0 &&
    run.ids.every((id) => typeof id === 'string') &&
    isMap(run.answers) &&
    Object.values(run.answers).every((v) => Number.isInteger(v) && v >= 0 && v < LETTERS.length) &&
    isMap(run.flags) &&
    Number.isInteger(run.pos) &&
    run.pos >= 0 &&
    run.pos < run.ids.length &&
    Number.isFinite(run.start) &&
    run.start > 0 &&
    Number.isFinite(run.minutes) &&
    run.minutes > 0 &&
    Number.isFinite(run.done) &&
    run.done >= 0;
  const validResult = (h) =>
    [h?.d, h?.r, h?.n, h?.s].every(Number.isFinite) && !Number.isNaN(new Date(h.d).getTime()) && h.n > 0 && h.r >= 0 && h.r <= h.n;
  const read = () => {
    const run = App.store.map('dbxmock');
    return valid(run) ? run : null;
  };
  const readShown = () => {
    const run = read();
    return run && !run.done && run.start === shown?.start ? run : null;
  };
  const write = (run) => App.store.set('dbxmock', run);
  const history = () => {
    const list = App.store.get('dbxmockh', []);
    return Array.isArray(list) ? list.filter(validResult) : [];
  };
  const remaining = (run) => run.minutes * 60 - (Date.now() - run.start) / 1000;

  const draw = (list, count) => {
    const topics = [...new Set(list.map((q) => q.topic))];
    const sections = cert()?.sections || [];
    const weightOf = (topic) => sections[Data.proTopics.indexOf(topic)]?.weight || list.filter((q) => q.topic === topic).length / 3;
    const sum = topics.reduce((n, topic) => n + weightOf(topic), 0);
    const plan = topics.map((topic) => ({ topic, exact: (weightOf(topic) / sum) * count }));
    plan.forEach((p) => (p.n = Math.floor(p.exact)));
    let left = count - plan.reduce((n, p) => n + p.n, 0);
    for (const p of [...plan].sort((a, b) => b.exact - b.n - (a.exact - a.n))) if (left-- > 0) p.n++;
    const chosen = plan.flatMap((p) => App.shuffle(list.filter((q) => q.topic === p.topic)).slice(0, p.n));
    const rest = App.shuffle(list.filter((q) => !chosen.includes(q)));
    return App.shuffle([...chosen, ...rest.slice(0, Math.max(0, count - chosen.length))]);
  };

  const grade = (run) => {
    const topics = {};
    let right = 0;
    for (const id of run.ids) {
      const q = items.get(id);
      if (!q) continue;
      const ok = run.answers[id] === q.answer;
      topics[q.topic] ||= [0, 0];
      topics[q.topic][1]++;
      if (ok) {
        topics[q.topic][0]++;
        right++;
      }
    }
    return { right, total: run.ids.length, topics };
  };

  const finish = (startedAt) => {
    const run = read();
    if (!run || run.done || run.start !== startedAt) return refresh();
    App.practice.reload();
    run.done = run.feed ? Date.now() : Math.min(Date.now(), run.start + run.minutes * 60000);
    if (!run.feed) {
      for (const id of run.ids) {
        const q = items.get(id);
        if (q && id in run.answers) Q.record(q, run.answers[id]);
      }
    }
    const result = grade(run);
    write(run);
    App.store.set('dbxmockh', [...history(), { d: run.done, r: result.right, n: result.total, s: run.feed ? 0 : Math.round((run.done - run.start) / 1000) }].slice(-50));
    App.practice.reload();
    refresh();
  };

  const stop = () => {
    clearInterval(ticker);
    ticker = null;
  };
  const focusOn = (selector, scrollTo) => {
    App.$(scrollTo)?.scrollIntoView({ block: 'start' });
    App.$(selector)?.focus({ preventScroll: true });
  };
  const refresh = async () => {
    stop();
    await App.render({ keepScroll: true });
    if (App.route.args[0] !== 'mock') return;
    if (App.$('#mocktime')) focusOn('.bigq', '.qcard');
    else focusOn('h1', '.page');
  };
  const watch = () => {
    stop();
    const tick = () => {
      const node = App.$('#mocktime');
      if (!node) return stop();
      const run = readShown();
      if (!run) return refresh();
      const left = remaining(run);
      node.textContent = App.clock(left);
      node.classList.toggle('low', left < 600);
      if (left <= 0) finish(run.start);
    };
    ticker = setInterval(tick, 1000);
    tick();
  };

  const historyHtml = () => {
    const list = history().slice(-8).reverse();
    if (!list.length) return '';
    const date = new Intl.DateTimeFormat(App.lang, { dateStyle: 'medium', timeStyle: 'short' });
    return `<section class="panel"><h2>${esc(t('mockHistory'))}</h2><ul class="scores">${list.map((h) => `<li><span>${esc(date.format(h.d))}</span>${App.bar(h.r, h.n)}<b>${Math.round((h.r / h.n) * 100)}% · ${h.s ? App.clock(h.s) : esc(t('mockFeedShort'))}</b></li>`).join('')}</ul></section>`;
  };
  const intro = (main) => {
    const s = size();
    main.innerHTML = `<div class="page narrow"><a class="crumblink" href="#/practice">${icons.back}${esc(t('nav_practice'))}</a><header class="pagehead"><h1 tabindex="-1">${esc(t('mockTitle'))}</h1><p>${esc(t('mockLead', { n: s.questions, m: s.minutes }))}</p></header>
<section class="panel"><ul class="facts"><li>${esc(t('mockRule1'))}</li><li>${esc(t('mockRule2'))}</li><li>${esc(t('mockRule3', { m: s.minutes }))}</li></ul><div class="actions"><button class="btn primary" data-mock="start">${esc(t('mockStartFeed'))}${icons.next}</button><button class="btn" data-mock="timed">${esc(t('mockStartTimed', { m: s.minutes }))}</button></div></section>${historyHtml()}</div>`;
    return t('mockTitle');
  };
  const palette = (run) =>
    `<div class="palette">${run.ids.map((id, i) => `<button data-mockgo="${i}" class="${id in run.answers ? 'has' : ''}${run.flags[id] ? ' flag' : ''}"${i === shown.pos ? ' aria-current="true"' : ''} aria-label="${esc(t('questionN', { n: i + 1 }))}">${i + 1}</button>`).join('')}</div>`;
  const paintProgress = (run) => {
    App.$('.palette').outerHTML = palette(run);
    App.$('.mockhead span').textContent = t('mockAnswered', { n: Object.keys(run.answers).length, total: run.ids.length });
  };
  const question = (run, main) => {
    shown = { start: run.start, pos: run.pos };
    const id = run.ids[run.pos];
    const q = items.get(id);
    const options = q.options
      .map((o, i) => `<label class="opt"><input type="radio" name="mock" data-mockpick="${i}"${run.answers[id] === i ? ' checked' : ''}><span class="letter">${LETTERS[i]}</span><span class="otext">${Q.optionText(q, o)}</span></label>`)
      .join('');
    main.innerHTML = `<div class="page narrow withbar"><div class="mockhead"><b id="mocktime" role="timer">${App.clock(remaining(run))}</b><span>${esc(t('mockAnswered', { n: Object.keys(run.answers).length, total: run.ids.length }))}</span><button data-mock="finish">${esc(t('mockFinish'))}</button></div>
<section class="panel qcard"><div class="qmeta"><span>${run.pos + 1} / ${run.ids.length}</span><label class="check"><input type="checkbox" data-mockflag${run.flags[id] ? ' checked' : ''}><span>${esc(t('mockFlag'))}</span></label></div><div class="bigq bank" lang="en" tabindex="-1">${Q.markdown(q.q)}</div><div class="opts" role="radiogroup" aria-label="${esc(t('options'))}">${options}</div></section>
<div class="nextbar"><button data-mockgo="${run.pos - 1}"${run.pos ? '' : ' disabled'}>${icons.back}<span>${esc(t('back'))}</span></button><button class="primary" data-mockgo="${run.pos + 1}"${run.pos < run.ids.length - 1 ? '' : ' disabled'}><span>${esc(t('next'))}</span>${icons.next}</button></div>
<details class="panel"${App.compact.matches ? '' : ' open'}><summary>${esc(t('mockMap'))}</summary>${palette(run)}</details></div>`;
    watch();
    return t('mockTitle');
  };
  const answeredText = (run) => t('mockAnswered', { n: Object.keys(run.answers).length, total: run.ids.length });
  const makeFeed = (run) =>
    App.feed.create({
      list: run.ids.map((id) => items.get(id)),
      pos: run.pos,
      topicName: App.dict,
      restore: (q) => readShown()?.answers[q.key],
      status: () => {
        const now = readShown() || run;
        const { right } = grade(now);
        return t('feedStatus', { r: right, w: Object.keys(now.answers).length - right });
      },
      end: () => `<div class="actions"><button class="btn primary" data-mock="finish">${esc(t('mockFinish'))}</button></div>`,
      onMove(pos) {
        const now = readShown();
        if (now) write({ ...now, pos });
      },
      onAnswer(q, card) {
        const now = readShown();
        if (!now) return setTimeout(refresh);
        if (q.key in now.answers) return;
        [now.answers[q.key]] = card.chosen;
        write(now);
        Q.record(q, now.answers[q.key]);
        App.$('#mockfeed span').textContent = answeredText(now);
      },
    });
  const questionFeed = (run, main) => {
    shown = { start: run.start };
    if (live?.start !== run.start) live = { start: run.start, feed: makeFeed(run) };
    main.innerHTML = `<div class="page narrow withbar"><a class="crumblink" href="#/practice">${icons.back}${esc(t('nav_practice'))}</a><header class="pagehead"><h1 tabindex="-1">${esc(t('mockTitle'))}</h1></header><div class="mockhead" id="mockfeed"><span>${esc(answeredText(run))}</span><button data-mock="finish">${esc(t('mockFinish'))}</button></div><div id="runner"></div></div>`;
    App.feed.open(live.feed);
    return t('mockTitle');
  };
  const result = (run, main) => {
    const g = grade(run);
    const percent = Math.round((g.right / g.total) * 100);
    const topics = Object.entries(g.topics)
      .map(([name, [r, n]]) => `<li><span>${esc(App.dict(name))}</span>${App.bar(r, n)}<b>${r} / ${n}</b></li>`)
      .join('');
    const wrong = run.ids
      .map((id) => items.get(id))
      .filter((q) => q && run.answers[q.key] !== q.answer)
      .map((q) => {
        const mine = run.answers[q.key];
        return `<details class="panel review"><summary>${esc(q.q.split('\n')[0].replaceAll('`', '').slice(0, 140))}</summary><div class="bigq bank" lang="en">${Q.markdown(q.q)}</div>${q.options
          .map((o, i) => `<div class="opt done ${i === q.answer ? 'ok' : i === mine ? 'no' : ''}"><span class="letter">${LETTERS[i]}</span><span class="otext">${Q.optionText(q, o)}</span></div>`)
          .join('')}<div class="right">${App.lang === 'ru' && q.ru ? `<p>${Q.inline(q.ru)}</p>` : Q.markdown(q.en)}</div></details>`;
      })
      .join('');
    main.innerHTML = `<div class="page narrow"><a class="crumblink" href="#/practice">${icons.back}${esc(t('nav_practice'))}</a><header class="pagehead"><h1 tabindex="-1">${esc(t('mockResult', { p: percent }))}</h1><p>${esc(t(run.feed ? 'mockResultFeed' : 'mockResultText', { r: g.right, n: g.total, time: App.clock((run.done - run.start) / 1000) }))}</p></header>
<section class="panel"><h2>${esc(t('scoreByTopic'))}</h2><ul class="scores">${topics}</ul><div class="actions"><button class="btn primary" data-mock="again">${esc(t('mockAgain'))}</button></div></section>${wrong ? `<div class="sechead"><h2>${esc(t('mockWrong'))}</h2></div>${wrong}` : ''}${historyHtml()}</div>`;
    return t('mockTitle');
  };

  const start = async (asFeed) => {
    const s = size();
    const list = await Q.bank(BANK_INDEX);
    const running = read();
    if (running && !running.done) return refresh();
    const ids = draw(list, s.questions).map((q) => q.key);
    write({ ids, answers: {}, flags: {}, pos: 0, start: Date.now(), minutes: s.minutes, done: 0, ...(asFeed && { feed: 1 }) });
    return refresh();
  };
  const goTo = (index) => {
    const run = readShown();
    if (!run) return refresh();
    if (index < 0 || index >= run.ids.length) return;
    run.pos = index;
    write(run);
    return refresh();
  };

  App.mock = {
    leave() {
      stop();
      live = null;
    },
    history,
    validResult,
    merge(current, incoming) {
      const own = valid(current) ? current : null;
      const other = valid(incoming) ? incoming : null;
      if (!own || !other) return own || other;
      return own.done && other.start > own.start ? other : own;
    },
    sync() {
      if (App.$('#mockfeed')) {
        const now = readShown();
        if (!now) return refresh();
        App.$('#mockfeed span').textContent = answeredText(now);
        return App.feed.sync();
      }
      const run = App.$('#mocktime') && readShown();
      if (!run) return;
      const id = run.ids[shown.pos];
      App.$$('[data-mockpick]').forEach((input) => (input.checked = run.answers[id] === +input.dataset.mockpick));
      App.$('[data-mockflag]').checked = !!run.flags[id];
      paintProgress(run);
    },
    info() {
      const run = read();
      const last = history().at(-1);
      return { ...size(), active: !!run && !run.done, last: last ? Math.round((last.r / last.n) * 100) : 0 };
    },
    async render(_, main) {
      stop();
      if (!read()) return intro(main);
      const token = App.route;
      if (!items.size) main.innerHTML = `<div class="page"><p class="muted">${esc(t('loading'))}</p></div>`;
      try {
        items = new Map((await Q.bank(BANK_INDEX)).map((q) => [q.key, q]));
      } catch {
        main.innerHTML = `<div class="page">${App.empty(t('loadFailed'), t('loadFailedText'))}</div>`;
        return t('mockTitle');
      }
      if (App.route !== token) return t('mockTitle');
      const run = read();
      if (!run) return intro(main);
      if (!run.ids.every((id) => items.has(id))) {
        App.store.setText('dbxmock', null);
        return intro(main);
      }
      if (!run.done && !run.feed && remaining(run) <= 0) {
        await finish(run.start);
        return t('mockTitle');
      }
      if (run.done) return result(run, main);
      return run.feed ? questionFeed(run, main) : question(run, main);
    },
    click(target) {
      if (App.feed.click(target)) return;
      const go = target.closest('[data-mockgo]');
      if (go) return goTo(+go.dataset.mockgo);
      const button = target.closest('[data-mock]');
      if (!button) return;
      const action = button.dataset.mock;
      if (['start', 'timed'].includes(action)) start(action === 'start').catch(() => App.toast(t('loadFailed')));
      if (action === 'finish') {
        const run = readShown();
        const complete = run?.feed && Object.keys(run.answers).length === run.ids.length;
        if (complete) finish(shown.start);
        else App.confirmTap(button, () => finish(shown.start));
      }
      if (action === 'again') {
        if (read()?.done) App.store.setText('dbxmock', null);
        refresh();
      }
    },
    change(target) {
      if (!App.$('#mocktime')) return;
      const run = readShown();
      if (!run) return refresh();
      const id = run.ids[shown.pos];
      if (target.dataset.mockpick !== undefined) run.answers[id] = +target.dataset.mockpick;
      else if (target.dataset.mockflag !== undefined) target.checked ? (run.flags[id] = 1) : delete run.flags[id];
      else return;
      write(run);
      paintProgress(run);
    },
    key(e) {
      if (!App.$('#mocktime')) return App.feed.key(e);
      if (e.key === 'ArrowRight') goTo(shown.pos + 1);
      else if (e.key === 'ArrowLeft') goTo(shown.pos - 1);
      else if (/^[1-4]$/.test(e.key)) App.$(`[data-mockpick="${e.key - 1}"]`)?.click();
      else return false;
      return true;
    },
  };
})();
