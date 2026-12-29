(() => {
  const App = window.App;
  const { $, $$, esc, t, icons, store } = App;
  const Data = App.data;
  const NAV = ['learn', 'interview', 'practice', 'blueprints', 'certs', 'cheatsheets'];
  const main = $('#main');
  const drawer = $('#drawer');
  const searchBox = $('#search');
  const settings = $('#settings');
  const LEGACY = {
    lessons: '',
    exam: 'practice/exam',
    exam2: 'practice/exam2',
    exam3: 'practice/exam3',
    genai: 'practice/genai',
    base: 'practice/base',
    hard: 'practice/hard',
    oss: 'practice/oss',
    topic: 'practice',
    map: 'certs/map',
    'theory-page': 'cheatsheets',
  };
  let installPrompt = null;

  const legacyPath = (hash) => {
    if (hash.startsWith('l-')) return Data.byId.has(hash.slice(2)) ? `${hash.slice(2)}/1` : '';
    if (/^t\d+$/.test(hash)) return `cheatsheets/${hash.slice(1)}`;
    return Object.hasOwn(LEGACY, hash) ? LEGACY[hash] : null;
  };
  const homePath = () => {
    const last = store.text('dbxlast') || '';
    return Data.byId.has(last.split('/')[0]) ? last : `${Data.lessons[0]?.id || 'learn'}/1`;
  };
  const parse = () => {
    const raw = location.hash.slice(1);
    if (raw && !raw.startsWith('/')) {
      const path = legacyPath(raw);
      if (path !== null) history.replaceState(null, '', `#/${path}`);
    }
    let parts;
    try {
      parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent).filter(Boolean);
    } catch {
      parts = [];
    }
    if (NAV.includes(parts[0]) && parts[0] !== 'learn') return { section: parts[0], args: parts.slice(1) };
    if (Data.byId.has(parts[0])) return { section: 'learn', args: parts };
    const home = homePath();
    history.replaceState(null, '', `#/${home}`);
    return { section: 'learn', args: home.split('/') };
  };

  const navLinks = (current) =>
    NAV.map((id) => `<a href="#/${id === 'learn' ? homePath() : id}"${id === current ? ' aria-current="page"' : ''}>${icons[id]}<span>${esc(t(`nav_${id}`))}</span></a>`).join('');
  const langButtons = () => App.LANGS.map((l) => `<button data-lang="${l}" aria-pressed="${l === App.lang}" lang="${l}">${l.toUpperCase()}</button>`).join('');
  const chrome = () => {
    document.documentElement.lang = App.lang;
    const section = App.route.section;
    $('#nav').innerHTML = navLinks(section);
    $('#nav').setAttribute('aria-label', t('sections'));
    $('#langs').innerHTML = langButtons();
    $('#langs').setAttribute('aria-label', t('language'));
    $('#opensearch').innerHTML = `${icons.search}<span>${esc(t('searchHint'))}</span><kbd>${/Mac|iP/.test(navigator.platform) ? '⌘K' : 'Ctrl K'}</kbd>`;
    for (const [id, icon, label] of [['#menu', 'menu', 'menu'], ['#theme', 'theme', 'theme'], ['#opensettings', 'gear', 'settings']]) {
      $(id).innerHTML = icons[icon];
      $(id).setAttribute('aria-label', t(label));
      $(id).title = t(label);
    }
    $('#opensearch').setAttribute('aria-label', t('searchHint'));
    $('#skip').textContent = t('skip');
  };

  let lastSection = '';
  let lastPath = '';
  App.render = async ({ keepScroll = false } = {}) => {
    App.route = parse();
    const token = App.route;
    const path = [token.section, ...token.args].join('/');
    if (lastSection && lastSection !== token.section) App.sections[lastSection].leave?.();
    document.body.dataset.section = token.section;
    chrome();
    const title = await App.sections[token.section].render(token.args, main);
    if (App.route !== token) return;
    document.title = `${title ? `${title} · ` : ''}Databricks Trainer`;
    if (!keepScroll && lastPath !== path) {
      const stepped = ['learn', 'blueprints'].includes(token.section);
      const itemOf = (p) => p.split('/').slice(0, 2).join('/');
      const sameItem = stepped && itemOf(lastPath) === itemOf(path);
      if (!sameItem || token.section === 'blueprints') scrollTo(0, 0);
      else if (scrollY > 0) $('.stage')?.scrollIntoView({ block: 'start' });
      if (lastPath) $(sameItem ? '#steptitle' : 'h1', main)?.focus({ preventScroll: true });
    }
    App.sections[token.section].settle?.();
    lastSection = token.section;
    lastPath = path;
  };

  let wantedLang = App.lang;
  const setLang = async (lang) => {
    wantedLang = lang;
    await App.loadLang(lang);
    if (wantedLang !== lang) return;
    App.lang = lang;
    store.setText('dbxlang', lang);
    Data.resetViews();
    if (settings.open) paintSettings();
    if (drawer.open) paintDrawer();
    App.render({ keepScroll: true });
  };
  const toggleTheme = () => {
    const meta = $('meta[name="color-scheme"]');
    const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const shown = ['light', 'dark'].includes(meta.content) ? meta.content : system;
    const target = shown === 'dark' ? 'light' : 'dark';
    store.setText('dbxtheme', target === system ? null : target);
    meta.content = target === system ? 'light dark' : target;
  };

  const closeButton = () => `<button class="iconbtn" data-close aria-label="${esc(t('close'))}">${icons.close}</button>`;
  const paintDrawer = () => {
    const current = App.route.section === 'learn' ? App.route.args[0] : '';
    drawer.setAttribute('aria-label', t('menu'));
    drawer.innerHTML = `<div class="dhead"><b>Databricks Trainer</b>${closeButton()}</div><nav class="dnav">${navLinks(App.route.section)}</nav><div class="seg" role="group" aria-label="${esc(t('language'))}">${langButtons()}</div><nav class="tree">${App.treeHtml(current)}</nav>`;
  };

  let results = [];
  let picked = 0;
  const plain = (s) => String(s || '').replace(/<[^>]+>/g, '').toLowerCase();
  const find = (query) => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    const match = (text) => words.every((w) => text.includes(w));
    const lessons = Data.lessons.flatMap((lesson) => {
      const view = Data.view(lesson);
      if (!words.length || match(plain(`${view.t} ${lesson.id}`))) return [{ type: 'lesson', rank: 0, title: view.t, note: view.g, path: `${lesson.id}/1` }];
      const index = view.steps.findIndex((s) => match(plain([view.t, s.title, s.text, s.idea, ...(s.list || []), s.code].join(' '))));
      return index < 0 ? [] : [{ type: 'lesson', rank: 1, title: view.t, note: view.steps[index].title, path: `${lesson.id}/${index + 1}` }];
    });
    const interview = words.length
      ? Data.interview.flatMap((q) => {
          const inQuestion = match(plain(App.pick(q.q)));
          if (!inQuestion && !match(plain([App.pick(q.q), App.pick(q.short), App.pick(q.deep)].join(' ')))) return [];
          return [{ type: 'question', rank: inQuestion ? 0 : 1, title: App.pick(q.q).replace(/<[^>]+>/g, ''), note: App.pick(Data.blocks.find((b) => b.id === q.block)?.t), path: `interview/${q.block}/${q.id}` }];
        })
      : [];
    return [...lessons, ...interview].sort((a, b) => a.rank - b.rank).slice(0, 40);
  };
  const paintResults = () => {
    const input = $('#searchinput');
    results = find(input.value);
    picked = 0;
    $('#searchlist').innerHTML = results.length
      ? results.map((r, i) => `<li role="option" id="sr${i}" data-result="${i}" aria-selected="${i === 0}">${icons[r.type === 'lesson' ? 'learn' : 'interview']}<div><b>${esc(r.title)}</b><small>${esc(r.note)}</small></div></li>`).join('')
      : `<li class="none">${esc(t('nothingFound'))}</li>`;
    input.setAttribute('aria-activedescendant', results.length ? 'sr0' : '');
  };
  const pickResult = (index) => {
    if (!results.length) return;
    picked = (index + results.length) % results.length;
    $$('#searchlist [role="option"]').forEach((li, i) => li.setAttribute('aria-selected', i === picked));
    $(`#sr${picked}`).scrollIntoView({ block: 'nearest' });
    $('#searchinput').setAttribute('aria-activedescendant', `sr${picked}`);
  };
  const openResult = (index) => {
    if (!results[index]) return;
    searchBox.close();
    App.go(results[index].path);
  };
  const openSearch = () => {
    searchBox.setAttribute('aria-label', t('searchHint'));
    searchBox.innerHTML = `<div class="searchrow">${icons.search}<input id="searchinput" type="search" role="combobox" aria-expanded="true" aria-controls="searchlist" aria-label="${esc(t('searchHint'))}" placeholder="${esc(t('searchHint'))}" autocomplete="off" autofocus>${closeButton()}</div><ul id="searchlist" role="listbox" aria-label="${esc(t('results'))}"></ul>`;
    $('#searchinput').oninput = paintResults;
    $('#searchinput').onkeydown = (e) => {
      if (e.key === 'ArrowDown') pickResult(picked + 1);
      else if (e.key === 'ArrowUp') pickResult(picked - 1);
      else if (e.key === 'Enter') openResult(picked);
      else return;
      e.preventDefault();
    };
    paintResults();
    App.openDialog(searchBox);
  };

  const paintSettings = () => {
    const lessons = App.progress.count(Data.lessons);
    const interview = App.interview.counts();
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    settings.innerHTML = `<div class="dhead"><h1 id="settingstitle">${esc(t('settings'))}</h1>${closeButton()}</div>
<ul class="scores"><li><span>${esc(t('nav_learn'))}</span>${App.bar(lessons, Data.lessons.length)}<b>${lessons} / ${Data.lessons.length}</b></li>${interview.total ? `<li><span>${esc(t('nav_interview'))}</span>${App.bar(interview.known, interview.total)}<b>${interview.known} / ${interview.total}</b></li>` : ''}</ul>
<h2>${esc(t('language'))}</h2><div class="seg" role="group" aria-label="${esc(t('language'))}">${langButtons()}</div>
<h2>${esc(t('moveTitle'))}</h2><p>${esc(t('moveText'))}</p><div class="actions">${canShare() ? `<button class="btn primary" id="share">${esc(t('share'))}</button>` : ''}<button class="btn${canShare() ? '' : ' primary'}" id="export">${esc(t('export'))}</button><button class="btn" id="import">${esc(t('import'))}</button><input type="file" id="importfile" accept="application/json,.json" hidden></div><p id="importresult" role="status"></p>
${standalone ? '' : `<h2>${esc(t('installTitle'))}</h2><p>${esc(t('installText'))}</p><p>${esc(t('installStorage'))}</p>${installPrompt ? `<button class="btn" id="install">${esc(t('install'))}</button>` : ''}`}`;
  };
  const openSettings = () => {
    paintSettings();
    App.openDialog(settings);
  };

  const isProgressKey = (key) => /^dbx[a-z0-9]+$/.test(key);
  const progressFile = () => {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (isProgressKey(key)) data[key] = localStorage.getItem(key);
    }
    const saved = new Date().toISOString();
    return new File([JSON.stringify({ app: 'databricks-trainer', version: 1, saved, data }, null, 1)], `databricks-trainer-${saved.slice(0, 10)}.json`, { type: 'application/json' });
  };
  const canShare = () => {
    try {
      return !!navigator.share && !!navigator.canShare?.({ files: [new File(['{}'], 'progress.json', { type: 'application/json' })] });
    } catch {
      return false;
    }
  };
  const shareProgress = () =>
    navigator.share({ files: [progressFile()] }).catch((e) => {
      if (e.name !== 'AbortError') exportProgress();
    });
  const exportProgress = () => {
    const file = progressFile();
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  };
  const isMap = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const TEXT_KEYS = { dbxlang: /^(ru|en|de)$/, dbxtheme: /^(light|dark)$/, dbxivlang: /^(ru|en|de)$/, dbxlast: /^[a-z]+\/\d+$/ };
  const MAP_KEYS = ['dbxquiz1', 'dbxseen', 'dbxexam1', 'dbxoss1', 'dbxoss1f', 'dbxiv', 'dbxplan', 'dbxmock', 'dbxfeed'];
  const mergeValue = (key, incoming) => {
    const current = store.map(key);
    if (key === 'dbxmock') return App.mock.merge(current, incoming);
    if (key === 'dbxoss1f') return App.questions.cleanBankFilter(incoming);
    if (key === 'dbxquiz1') return { ...current, ...incoming, a: { ...current.a, ...incoming.a } };
    if (key !== 'dbxiv') return { ...current, ...incoming };
    const merged = { ...current };
    for (const [id, value] of Object.entries(incoming)) if (isMap(value) && (value.ts || 0) >= (merged[id]?.ts || 0)) merged[id] = value;
    return merged;
  };
  const writeAll = (updates) => {
    const previous = updates.map(([key]) => [key, localStorage.getItem(key)]);
    try {
      updates.forEach(([key, value]) => localStorage.setItem(key, value));
    } catch (error) {
      previous.forEach(([key]) => localStorage.removeItem(key));
      previous.forEach(([key, value]) => value !== null && localStorage.setItem(key, value));
      throw error;
    }
  };
  const importProgress = async (file) => {
    const parsed = JSON.parse(await file.text());
    if (parsed?.app !== 'databricks-trainer' || !isMap(parsed.data)) throw new Error('format');
    const updates = [];
    for (const [key, raw] of Object.entries(parsed.data)) {
      if (typeof raw !== 'string') throw new Error('format');
      if (TEXT_KEYS[key]) {
        if (TEXT_KEYS[key].test(raw) && store.text(key) === null) updates.push([key, raw]);
      } else if (MAP_KEYS.includes(key)) {
        const value = JSON.parse(raw);
        if (!isMap(value)) throw new Error('format');
        const merged = mergeValue(key, value);
        if (merged) updates.push([key, JSON.stringify(merged)]);
      } else if (key === 'dbxmockh') {
        const value = JSON.parse(raw);
        if (!Array.isArray(value) || !value.every(App.mock.validResult)) throw new Error('format');
        const merged = new Map([...App.mock.history(), ...value].map((h) => [h.d, h]));
        updates.push([key, JSON.stringify([...merged.values()].sort((a, b) => a.d - b.d).slice(-50))]);
      }
    }
    writeAll(updates);
    reloadProgress();
  };
  const reloadProgress = () => {
    App.progress.reload();
    App.practice.reload();
    App.practice.restart();
    App.interview.reload();
    App.render({ keepScroll: true });
  };

  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    const lang = e.target.closest('[data-lang]');
    const result = e.target.closest('[data-result]');
    const replace = e.target.closest('a[data-replace]');
    if (go) App.go(go.dataset.go, !!go.dataset.replace);
    else if (lang) setLang(lang.dataset.lang);
    else if (result) openResult(+result.dataset.result);
    else if (replace && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      App.go(replace.getAttribute('href').slice(2), true);
    } else if (e.target.closest('[data-close]')) e.target.closest('dialog').close();
    else if (e.target.closest('[data-open="settings"]')) {
      if (drawer.open) drawer.close();
      openSettings();
    } else if (e.target.closest('#share')) shareProgress();
    else if (e.target.closest('#export')) exportProgress();
    else if (e.target.closest('#import')) $('#importfile').click();
    else if (e.target.closest('#install')) installPrompt?.prompt();
    else if (main.contains(e.target)) App.sections[App.route.section].click?.(e.target, e);
    if (drawer.open && e.target.closest('#drawer a')) drawer.close();
  });
  document.addEventListener('change', (e) => {
    if (e.target.id === 'importfile') {
      const [file] = e.target.files;
      e.target.value = '';
      if (file)
        importProgress(file)
          .then(() => {
            paintSettings();
            return 'imported';
          })
          .catch(() => 'importFailed')
          .then((key) => {
            const box = $('#importresult');
            box.textContent = t(key);
            box.classList.toggle('bad', key === 'importFailed');
            box.scrollIntoView({ block: 'nearest' });
          });
      return;
    }
    if (main.contains(e.target)) App.sections[App.route.section].change?.(e.target);
  });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (!document.querySelector('dialog[open]')) openSearch();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest('select,textarea,input:not([type="checkbox"]):not([type="radio"])')) return;
    if (e.key === '/') {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key.startsWith('Arrow') && e.target.matches('input[type="radio"],pre')) return;
    if (App.sections[App.route.section].key?.(e)) e.preventDefault();
  });
  $('#menu').onclick = () => {
    paintDrawer();
    App.openDialog(drawer);
  };
  $('#skip').onclick = () => main.focus();
  $('#theme').onclick = toggleTheme;
  $('#opensearch').onclick = openSearch;
  $('#opensettings').onclick = openSettings;
  [drawer, searchBox, settings].forEach(App.wireLightDismiss);
  addEventListener('hashchange', () => App.render());
  addEventListener('storage', (e) => {
    if (e.key === 'dbxtheme') $('meta[name="color-scheme"]').content = e.newValue || 'light dark';
    else if (e.key && MAP_KEYS.includes(e.key)) {
      App.progress.reload();
      App.practice.reload();
      App.interview.reload();
      if (e.key === 'dbxmock') App.mock.sync();
    }
  });
  document.addEventListener('click', () => navigator.storage?.persist?.().catch(() => {}), { once: true });
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e;
  });

  const registerWorker = async () => {
    const registration = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
    const offer = (worker) => {
      if (!navigator.serviceWorker.controller) return;
      App.toast(t('updateReady'), {
        label: t('update'),
        run: () => worker.postMessage('activate'),
      });
    };
    if (registration.waiting) offer(registration.waiting);
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange', () => worker.state === 'installed' && offer(worker));
    });
    document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && registration.update().catch(() => {}));
  };
  const reloadOnNewWorker = () => {
    let controlled = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (controlled) location.reload();
      controlled = true;
    });
  };
  const removeWorker = async () => {
    const registration = await navigator.serviceWorker.getRegistration('./');
    if (!registration) return;
    await registration.unregister();
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith('dbx-trainer-')).map((name) => caches.delete(name)));
    if (navigator.serviceWorker.controller) location.reload();
  };
  const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const wantsWorker = !isLocal || new URLSearchParams(location.search).get('sw') === '1';
  App.loadLang(App.lang).then(() => App.render());
  if ('serviceWorker' in navigator) {
    if (wantsWorker) reloadOnNewWorker();
    addEventListener('load', () => (wantsWorker ? registerWorker() : removeWorker()).catch(() => {}));
  }
})();
