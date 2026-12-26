(() => {
  const App = (window.App = {});
  const LANGS = ['ru', 'en', 'de'];
  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const ALLOWED = /&lt;(\/?(?:code|b|ul|ol|li)|br)&gt;/g;

  App.LANGS = LANGS;
  App.sections = {};
  App.$ = (selector, root = document) => root.querySelector(selector);
  App.$$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  App.esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);
  App.rich = (value) => App.esc(value).replace(ALLOWED, '<$1>').replace(/&amp;(lt|gt|amp|quot|nbsp);/g, '&$1;');
  App.block = (value) => {
    if (!value) return '';
    const html = App.rich(value);
    return /<[uo]l>/.test(html) ? `<div class="prose">${html}</div>` : html.split(/\n\s*\n/).map((p) => `<p>${p}</p>`).join('');
  };
  App.pre = (value, cls = '') => (value ? `<pre class="${cls}" tabindex="0">${App.esc(value)}</pre>` : '');
  App.url = (value) => (/^https?:\/\//.test(value || '') ? App.esc(value) : '#');
  App.outLink = (href, label, cls = '') => `<a class="${cls}" href="${App.url(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;

  App.store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    map(key) {
      const value = this.get(key, {});
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        App.toast(App.t('storageFull'));
      }
    },
    text(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    setText(key, value) {
      try {
        value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value);
      } catch {}
    },
  };

  const guessLang = () => {
    const saved = App.store.text('dbxlang');
    if (LANGS.includes(saved)) return saved;
    const own = (navigator.languages || [navigator.language || 'ru']).map((l) => l.slice(0, 2).toLowerCase());
    return own.find((l) => LANGS.includes(l)) || 'en';
  };
  App.lang = guessLang();

  App.t = (key, vars) => {
    const entry = window.I18N?.[key];
    const text = entry ? entry[LANGS.indexOf(App.lang)] : key;
    return vars ? text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '') : text;
  };
  App.dict = (text) => {
    const entry = window.I18N_DICT?.[text];
    return entry && App.lang !== 'ru' ? entry[LANGS.indexOf(App.lang) - 1] : text;
  };
  App.pick = (value, lang = App.lang) => (value && typeof value === 'object' ? value[lang] || value.ru || value.en || '' : value ?? '');
  App.badge = (contentLang, lang = App.lang) =>
    contentLang && contentLang !== lang ? ` <span class="lb" title="${App.esc(App.t('onlyIn', { lang: contentLang.toUpperCase() }))}">${contentLang.toUpperCase()}</span>` : '';
  App.dictBadge = (text) => (App.lang !== 'ru' && /[а-яё]/i.test(App.dict(text)) ? App.badge('ru') : '');

  const scripts = new Map();
  App.loadScript = (src) => {
    if (!scripts.has(src)) {
      scripts.set(
        src,
        new Promise((resolve, reject) => {
          const node = document.createElement('script');
          node.src = src;
          node.onload = resolve;
          node.onerror = () => {
            scripts.delete(src);
            node.remove();
            reject(new Error(src));
          };
          document.head.append(node);
        }),
      );
    }
    return scripts.get(src);
  };
  App.loadLang = (lang) => (lang === 'ru' ? Promise.resolve() : App.loadScript(`i18n/lessons.${lang}.js`).catch(() => {}));

  App.toast = (text, action) => {
    const box = App.$('#toast');
    if (!box) return;
    const kind = action ? 'toastoffer' : 'toastnote';
    const row = document.createElement('div');
    const remove = () => {
      row.remove();
      box.hidden = !box.children.length;
    };
    row.className = kind;
    row.append(text);
    App.$(`.${kind}`, box)?.remove();
    box.append(row);
    box.hidden = false;
    if (action) {
      const button = document.createElement('button');
      button.textContent = action.label;
      button.onclick = action.run;
      const close = document.createElement('button');
      close.className = 'iconbtn';
      close.innerHTML = App.icons.close;
      close.setAttribute('aria-label', App.t('close'));
      close.onclick = remove;
      row.append(button, close);
      return;
    }
    clearTimeout(App.toastTimer);
    App.toastTimer = setTimeout(remove, 4000);
  };

  App.confirmTap = (button, run) => {
    if (button.dataset.armed) {
      delete button.dataset.armed;
      button.textContent = button.dataset.label;
      run();
      return;
    }
    button.dataset.label = button.textContent;
    button.dataset.armed = '1';
    button.textContent = App.t('sure');
    setTimeout(() => {
      if (!button.dataset.armed) return;
      delete button.dataset.armed;
      button.textContent = button.dataset.label;
    }, 4000);
  };

  App.openDialog = (dialog) => {
    if (!dialog.open) dialog.showModal();
  };
  App.wireLightDismiss = (dialog) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressed = false;
    dialog.addEventListener('pointerdown', (e) => (pressed = outside(e)));
    dialog.addEventListener('pointerup', (e) => pressed && outside(e) && dialog.close());
  };

  App.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  App.compact = matchMedia('(max-width: 699px)');
  App.shuffle = (list) => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  App.go = (path, replace) => {
    const hash = `#/${path}`;
    if (location.hash === hash) return App.render();
    if (!replace) {
      location.hash = hash;
      return;
    }
    history.replaceState(null, '', hash);
    App.render();
  };
  App.bar = (value, total) => `<span class="meter" aria-hidden="true"><i style="width:${total ? Math.round((value / total) * 100) : 0}%"></i></span>`;
  App.empty = (title, text) => `<section class="panel empty"><h2>${App.esc(title)}</h2><p>${App.esc(text)}</p></section>`;
  App.clock = (seconds) => {
    const s = Math.max(0, Math.round(seconds));
    const pad = (n) => String(n).padStart(2, '0');
    return s >= 3600 ? `${Math.floor(s / 3600)}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}` : `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  };
  const icon = (d) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  App.icons = {
    menu: icon('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    search: icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>'),
    theme: icon('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>'),
    gear: icon('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>'),
    close: icon('<path d="M5 5l14 14M19 5 5 19"/>'),
    back: icon('<path d="M20 12H5M11 6l-6 6 6 6"/>'),
    next: icon('<path d="M4 12h15M13 6l6 6-6 6"/>'),
    replay: icon('<path d="M5 12a7 7 0 1 0 2.5-5.4M5 4v4h4"/>'),
    pause: icon('<path d="M9 5v14M15 5v14"/>'),
    play: icon('<path d="M8 5l11 7-11 7z"/>'),
    learn: icon('<path d="M3 6c4-2 7-1 9 1 2-2 5-3 9-1v12c-4-2-7-1-9 1-2-2-5-3-9-1zM12 7v12"/>'),
    interview: icon('<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'),
    practice: icon('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>'),
    blueprints: icon('<path d="M12 3l8 4.5-8 4.5-8-4.5zM4 12l8 4.5 8-4.5M4 16.5l8 4.5 8-4.5"/>'),
    certs: icon('<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5"/>'),
    cheatsheets: icon('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
    speak: icon('<path d="M4 10v4h4l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'),
    timer: icon('<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l3 2M9 2.5h6"/>'),
    folder: icon('<path d="M3 6h7l2 2.5h9V19H3z" fill="currentColor" stroke="none"/>'),
    idea: icon('<path d="M9 17h6M10 20h4M8.5 14a6 6 0 1 1 7 0c-.8.7-1 1.5-1 3h-5c0-1.5-.2-2.3-1-3z"/>'),
  };
})();
