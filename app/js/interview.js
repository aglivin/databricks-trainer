(() => {
  const App = window.App;
  const { esc, rich, t, icons, pick } = App;
  const Data = App.data;
  const RATINGS = { k: 'rateKnow', u: 'rateUnsure', d: 'rateNo' };
  const WEIGHT = { d: 0, u: 1, undefined: 2, k: 3 };
  const SECONDS = 45;
  let ratings = App.store.map('dbxiv');
  let plan = App.store.map('dbxplan');
  let opened = null;
  let weakQueue = null;
  let timer = null;

  const rate = (id) => ratings[id]?.r;
  const answerLang = () => (App.LANGS.includes(App.store.text('dbxivlang')) ? App.store.text('dbxivlang') : App.lang);
  const has = (id) => Data.blocks.some((b) => b.id === id);
  const weakest = () => [...Data.interview].sort((a, b) => WEIGHT[rate(a.id)] - WEIGHT[rate(b.id)] || (ratings[a.id]?.ts || 0) - (ratings[b.id]?.ts || 0));
  const queueOf = (name) => {
    if (name === 'weak') return (weakQueue ||= weakest());
    return name === 'all' ? Data.interview : Data.interview.filter((q) => q.block === name);
  };
  const known = (list) => list.filter((q) => rate(q.id) === 'k').length;

  const stopTimer = () => {
    clearInterval(timer?.handle);
    timer = null;
  };
  const stopSpeech = () => window.speechSynthesis?.cancel();
  const speak = (text) => {
    if (!('speechSynthesis' in window)) return App.toast(t('noVoice'));
    if (speechSynthesis.speaking) return stopSpeech();
    const lang = answerLang();
    const say = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
    say.lang = { ru: 'ru-RU', en: 'en-US', de: 'de-DE' }[lang];
    const voices = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
    const voice = voices.find((v) => v.localService) || voices[0];
    if (voice) say.voice = voice;
    else if (speechSynthesis.getVoices().length) App.toast(t('noVoice'));
    speechSynthesis.speak(say);
  };

  const planHtml = () => {
    if (!Data.plan.length) return '';
    const total = Data.plan.reduce((n, d) => n + d.do.length, 0);
    const done = Data.plan.reduce((n, d) => n + d.do.filter((_, i) => plan[`${d.day}-${i}`]).length, 0);
    const today = Data.plan.find((d) => d.do.some((_, i) => !plan[`${d.day}-${i}`]))?.day;
    const days = Data.plan
      .map((d) => {
        const ready = d.do.filter((_, i) => plan[`${d.day}-${i}`]).length;
        const tasks = d.do.map((x, i) => `<li><label class="check"><input type="checkbox" data-plan="${d.day}-${i}"${plan[`${d.day}-${i}`] ? ' checked' : ''}><span>${rich(pick(x))}</span></label></li>`).join('');
        const links = [...(d.lessons || []).map((id) => App.lessonLink(id)), ...(d.blocks || []).filter(has).map((id) => `<a class="chip lilac" href="#/interview/${esc(id)}">${esc(pick(Data.blocks.find((b) => b.id === id).t))}</a>`)].join('');
        return `<details class="panel day"${d.day === today ? ' open' : ''}><summary><b class="num">${d.day}</b><span>${rich(pick(d.t))}</span><small data-dayscore="${d.day}">${ready}/${d.do.length}</small></summary><ul class="checks">${tasks}</ul><div class="chips">${links}</div></details>`;
      })
      .join('');
    return `<section><div class="sechead"><h2>${esc(t('planTitle', { n: Data.plan.length }))}</h2><small id="planscore">${done} / ${total}</small></div><div class="days">${days}</div></section>`;
  };

  const stagesHtml = () =>
    Data.stages.length
      ? `<section><div class="sechead"><h2>${esc(t('stagesTitle'))}</h2></div><div class="stages">${Data.stages
          .map(
            (s, i) => `<details class="panel day"><summary><b class="num">${i + 1}</b><span>${rich(pick(s.t))}</span></summary>${App.block(pick(s.what))}<div class="split"><div><h3>${esc(t('strong'))}</h3><ul>${(s.strong || []).map((x) => `<li>${rich(pick(x))}</li>`).join('')}</ul></div><div class="hot"><h3>${esc(t('weak'))}</h3><ul>${(s.weak || []).map((x) => `<li>${rich(pick(x))}</li>`).join('')}</ul></div></div>${sources(s.sources)}</details>`,
          )
          .join('')}</div></section>`
      : '';

  const sources = (list) =>
    list?.length ? `<p class="srcs"><b>${esc(t('sources'))}:</b> ${list.map((u) => App.outLink(u, esc(u.replace(/^https?:\/\/(www\.)?/, '')))).join(' ')}</p>` : '';

  const blockCards = () =>
    Data.blocks
      .map((b) => {
        const list = queueOf(b.id);
        return list.length
          ? `<a class="panel card" href="#/interview/${esc(b.id)}"><h3>${esc(pick(b.t))}</h3>${App.bar(known(list), list.length)}<p class="cardfoot"><span>${esc(t('knownOf', { n: known(list), total: list.length }))}</span>${icons.next}</p></a>`
          : '';
      })
      .join('');

  const overview = (main) => {
    if (!Data.interview.length && !Data.stages.length && !Data.plan.length) {
      main.innerHTML = `<div class="page"><h1 tabindex="-1">${esc(t('nav_interview'))}</h1>${App.empty(t('soon'), t('soonText'))}</div>`;
      return t('nav_interview');
    }
    const counts = { d: 0, u: 0, k: 0 };
    Data.interview.forEach((q) => rate(q.id) && counts[rate(q.id)]++);
    main.innerHTML = `<div class="page"><header class="pagehead"><h1 tabindex="-1">${esc(t('interviewTitle'))}</h1><p>${esc(t('interviewLead'))}</p></header>
${
  Data.interview.length
    ? `<div class="actions"><a class="btn primary" href="#/interview/weak">${esc(t('weakFirst'))}${icons.next}</a><a class="btn" href="#/interview/all">${esc(t('allQuestions', { n: Data.interview.length }))}</a></div>
<div class="tags"><span class="tag blue">${esc(t('rateKnow'))}: ${counts.k}</span><span class="tag sand">${esc(t('rateUnsure'))}: ${counts.u}</span><span class="tag orange">${esc(t('rateNo'))}: ${counts.d}</span></div>
<section><div class="sechead"><h2>${esc(t('blocksTitle'))}</h2></div><div class="cards">${blockCards()}</div></section>`
    : ''
}${planHtml()}${stagesHtml()}</div>`;
    return t('nav_interview');
  };

  const queueTitle = (name) => (name === 'weak' ? t('weakFirst') : name === 'all' ? t('allQuestions', { n: Data.interview.length }) : pick(Data.blocks.find((b) => b.id === name)?.t));

  const listPage = (name, main) => {
    if (name === 'weak') weakQueue = weakest();
    const list = queueOf(name);
    const rows = list
      .map((q, i) => {
        const r = rate(q.id);
        const mark = { k: ['ok', '✓'], u: ['mid', '~'], d: ['no', '✕'] }[r] || ['', i + 1];
        return `<li><a href="#/interview/${esc(name)}/${esc(q.id)}"><i class="st ${mark[0]}">${mark[1]}</i><span>${rich(pick(q.q))}</span><small>${esc(App.questions.levelName(q.level))}</small></a></li>`;
      })
      .join('');
    main.innerHTML = `<div class="page narrow"><a class="crumblink" href="#/interview">${icons.back}${esc(t('nav_interview'))}</a><header class="pagehead"><h1 tabindex="-1">${esc(queueTitle(name))}</h1><p>${esc(t('knownOf', { n: known(list), total: list.length }))}</p></header>
<div class="actions"><a class="btn primary" href="#/interview/${esc(name)}/${esc(list[0]?.id)}">${esc(t('start'))}${icons.next}</a></div><ul class="qlist panel">${rows}</ul></div>`;
    return queueTitle(name);
  };

  const answerHtml = (q, lang) => {
    const list = (items, build) => (items?.length ? items.map(build).join('') : '');
    const traps = list(q.traps, (x) => `<li>${rich(pick(x, lang))}</li>`);
    const follow = list(q.follow, (f) => `<details><summary>${rich(pick(f.q, lang))}</summary>${App.block(pick(f.a, lang))}</details>`);
    return `<div lang="${lang}"><section class="spoken"><div class="spokenhead"><h2 tabindex="-1">${esc(t('spoken'))}</h2><button class="small" data-iv="speak">${icons.speak}<span>${esc(t('listen'))}</span></button></div>${App.block(pick(q.short, lang))}</section>
<section><h2>${esc(t('deep'))}</h2>${App.block(pick(q.deep, lang))}${App.pre(q.code)}</section>
${traps ? `<section class="trapbox"><h2>${esc(t('trapsTitle'))}</h2><ul>${traps}</ul></section>` : ''}
${follow ? `<section class="follow"><h2>${esc(t('followUps'))}</h2>${follow}</section>` : ''}</div>
${q.lesson && Data.byId.has(q.lesson) ? `<p><b>${esc(t('lesson'))}:</b> ${App.lessonLink(q.lesson)}</p>` : ''}${sources(q.sources)}
<section class="ratebox"><h2>${esc(t('howWas'))}</h2><div class="rates">${Object.entries(RATINGS)
      .map(([key, label], i) => `<button class="rate r-${key}" data-rate="${key}" aria-pressed="${rate(q.id) === key}"><kbd>${i + 1}</kbd>${esc(t(label))}</button>`)
      .join('')}</div></section>`;
  };

  const current = () => {
    const [name, id] = App.route.args;
    const list = queueOf(name);
    const index = Math.max(0, list.findIndex((q) => q.id === id));
    return { name, list, index, q: list[index] };
  };

  const questionPage = (main) => {
    const { name, list, index, q } = current();
    const lang = answerLang();
    const open = opened === q.id;
    const at = (i) => `interview/${name}/${list[(i + list.length) % list.length].id}`;
    const langs = App.LANGS.map((l) => `<button data-ivlang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('');
    const block = Data.blocks.find((b) => b.id === q.block);
    main.innerHTML = `<div class="page narrow withbar"><a class="crumblink" href="#/interview/${esc(name)}">${icons.back}${esc(queueTitle(name))}</a>
<article class="panel qcard"><div class="qmeta"><span>${index + 1} / ${list.length}</span><span class="tag sand">${esc(App.questions.levelName(q.level))}</span>${block ? `<span class="tag lilac">${esc(pick(block.t))}</span>` : ''}<span class="seg" role="group" aria-label="${esc(t('answerLang'))}">${langs}</span></div>
<h1 tabindex="-1" lang="${lang}" class="bigq">${rich(pick(q.q, lang))}</h1>
${
  open
    ? answerHtml(q, lang)
    : `<p class="muted">${esc(t('sayAloud'))}</p><div class="actions"><button class="btn primary" data-iv="show">${esc(t('showAnswer'))}</button><button class="btn" data-iv="timer">${icons.timer}<span id="ivtimer" aria-live="off">${esc(t('timer', { n: SECONDS }))}</span></button></div>`
}</article>
<div class="nextbar"><button data-go="${at(index - 1)}">${icons.back}<span>${esc(t('back'))}</span></button><button class="primary" data-go="${at(index + 1)}"><span>${esc(t('next'))}</span>${icons.next}</button></div></div>`;
    return pick(q.q, lang);
  };

  const startTimer = () => {
    if (timer) {
      stopTimer();
      App.$('#ivtimer').textContent = t('timer', { n: SECONDS });
      return;
    }
    const end = Date.now() + SECONDS * 1000;
    const tick = () => {
      const node = App.$('#ivtimer');
      if (!node) return stopTimer();
      const left = Math.ceil((end - Date.now()) / 1000);
      node.textContent = left > 0 ? App.clock(left) : t('timeUp');
      node.closest('button').classList.toggle('over', left <= 0);
      if (left <= 0) stopTimer();
    };
    timer = { handle: setInterval(tick, 250) };
    tick();
  };

  const show = () => {
    opened = current().q.id;
    stopTimer();
    App.render({ keepScroll: true });
    App.$('.spoken h2')?.scrollIntoView({ block: 'nearest' });
    App.$('.spoken h2')?.focus({ preventScroll: true });
  };
  const setRating = (value) => {
    const { name, list, index, q } = current();
    ratings[q.id] = { r: value, ts: Date.now(), n: (ratings[q.id]?.n || 0) + 1 };
    App.store.set('dbxiv', ratings);
    if (name === 'weak' && index < list.length - 1) App.go(`interview/${name}/${list[index + 1].id}`);
    else {
      App.render({ keepScroll: true });
      App.$(`[data-rate="${value}"]`)?.focus({ preventScroll: true });
    }
  };

  App.interview = {
    counts: () => ({ known: known(Data.interview), total: Data.interview.length }),
    reload() {
      ratings = App.store.map('dbxiv');
      plan = App.store.map('dbxplan');
      weakQueue = null;
    },
  };
  App.sections.interview = {
    render(args, main) {
      const [name, id] = args;
      if (!name || !queueOf(name).length) return overview(main);
      if (!id) return listPage(name, main);
      if (opened !== current().q.id) {
        opened = null;
        stopTimer();
        stopSpeech();
      }
      return questionPage(main);
    },
    leave() {
      opened = null;
      stopTimer();
      stopSpeech();
    },
    click(target) {
      const lang = target.closest('[data-ivlang]');
      const rating = target.closest('[data-rate]');
      const action = target.closest('[data-iv]')?.dataset.iv;
      if (lang) {
        stopSpeech();
        App.store.setText('dbxivlang', lang.dataset.ivlang === App.lang ? null : lang.dataset.ivlang);
        App.render({ keepScroll: true });
        App.$(`[data-ivlang="${lang.dataset.ivlang}"]`)?.focus({ preventScroll: true });
      } else if (rating) setRating(rating.dataset.rate);
      else if (action === 'show') show();
      else if (action === 'timer') startTimer();
      else if (action === 'speak') speak(pick(current().q.short, answerLang()));
    },
    change(target) {
      const id = target.dataset.plan;
      if (!id) return;
      if (target.checked) plan[id] = 1;
      else delete plan[id];
      App.store.set('dbxplan', plan);
      const day = Data.plan.find((d) => String(d.day) === id.split('-')[0]);
      const ready = (d) => d.do.filter((_, i) => plan[`${d.day}-${i}`]).length;
      App.$(`[data-dayscore="${day.day}"]`).textContent = `${ready(day)}/${day.do.length}`;
      App.$('#planscore').textContent = `${Data.plan.reduce((n, d) => n + ready(d), 0)} / ${Data.plan.reduce((n, d) => n + d.do.length, 0)}`;
    },
    key(e) {
      if (!App.route.args[1]) return false;
      const isOpen = opened === current().q?.id;
      if (e.key === 'ArrowRight') App.$('.nextbar .primary')?.click();
      else if (e.key === 'ArrowLeft') App.$('.nextbar button:first-child')?.click();
      else if (!isOpen && (e.key === 'Enter' || e.key === ' ') && !e.target.closest('button,a,summary')) show();
      else if (isOpen && /^[123]$/.test(e.key)) setRating(Object.keys(RATINGS)[e.key - 1]);
      else return false;
      return true;
    },
  };
})();
