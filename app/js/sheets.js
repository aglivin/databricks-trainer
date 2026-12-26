(() => {
  const App = window.App;
  const { esc, rich, t, icons } = App;
  const Data = App.data;
  const HIT = [2, 9, 12, 19, 21, 27, 30, 36, 41, 43, 50, 54, 57, 62];

  const cells = (test) => Array.from({ length: 64 }, (_, i) => `<i class="${test(i) ? 'h' : ''}"></i>`).join('');
  const bars = (values) => values.map((v, i) => `<div class="pb"><span>p${i + 1}</span><i style="width:${v}%"></i></div>`).join('');
  const fill = (id, html) => {
    const node = document.getElementById(id);
    if (node) node.innerHTML = html;
  };

  const conflict = (first, touches, table, isolation) => {
    const rowLevel = table === '1';
    if (first === 'a') return [true, 'Изменение метаданных может уронить любую параллельную запись. Проводите ALTER вне окна записи.'];
    if (touches === 'n') return [false, 'Наборы файлов не пересекаются, сравнивать нечего.'];
    if (first === 'i') {
      if (isolation === 'w') return [false, 'Слепая вставка при WriteSerializable не конфликтует с MERGE.'];
      const clash = rowLevel ? touches === 'r' : true;
      return [clash, clash ? 'Serializable: MERGE обязан учесть новые строки, поэтому падает он, а не INSERT.' : 'Проверка идёт по строкам, а строки разные.'];
    }
    if (first === 'o') {
      const clash = table === '0';
      return [clash, clash ? 'Без deletion vectors OPTIMIZE переписал файл, который читал ваш MERGE.' : 'С deletion vectors обычный OPTIMIZE не конфликтует с MERGE.'];
    }
    if (first === 'z') return [true, 'OPTIMIZE с ZORDER может конфликтовать даже при включённых deletion vectors.'];
    if (touches === 'r') return [true, 'Одна и та же строка: настоящий конфликт. Помогает только повтор.'];
    if (rowLevel) return [false, 'Row-level concurrency: строки разные, оба MERGE проходят.'];
    return [true, table === 'p' ? 'Партиции отключают проверку по строкам, а файл общий.' : 'Без deletion vectors сравниваются файлы, а файл общий.'];
  };
  const simulate = () => {
    const out = document.getElementById('simr');
    if (!out) return;
    const [clash, why] = conflict(...['s1', 's2', 's3', 's4'].map((id) => document.getElementById(id).value));
    out.textContent = `${clash ? 'Возможен конфликт. ' : 'Конфликта нет. '}${why}`;
    out.classList.toggle('clash', clash);
  };
  const decorate = () => {
    fill('pc', bars([92, 28]));
    fill('pr', bars([60, 60]));
    fill('m1', cells((i) => HIT.includes(i)));
    fill('m2', cells((i) => i === 12));
    simulate();
  };

  const groupSheet = (group) =>
    group.lessons
      .map((lesson) => {
        const view = Data.view(lesson);
        const facts = [...new Set(view.steps.flatMap((s) => (s.list ? s.list : s.idea ? [s.idea] : [])))];
        return `<section class="sheet"><h2><a href="#/${lesson.id}/1">${esc(view.t)}</a>${App.badge(view.lang)}</h2><ul class="facts">${facts.map((f) => `<li>${rich(f)}</li>`).join('')}</ul></section>`;
      })
      .join('');

  const menu = (current) => {
    const modules = Data.groups.map((g, i) => `<li><a href="#/cheatsheets/m${i + 1}"${current === `m${i + 1}` ? ' aria-current="page"' : ''}>${esc(Data.groupTitle(g))}</a></li>`).join('');
    const theory = window.THEORY.map((s, i) => `<li><a href="#/cheatsheets/${i + 1}"${current === String(i + 1) ? ' aria-current="page"' : ''}>${esc(s.t)}${App.badge('ru')}</a></li>`).join('');
    return `<h2>${esc(t('sheetFacts'))}</h2><ul>${modules}</ul><h2>${esc(t('sheetTheory'))}</h2><ul>${theory}</ul>`;
  };

  App.sections.cheatsheets = {
    async render([id], main) {
      const token = App.route;
      try {
        await App.loadScript('js/theory.js');
      } catch {
        window.THEORY ||= [];
      }
      if (App.route !== token) return '';
      const group = /^m\d+$/.test(id || '') && Data.groups[+id.slice(1) - 1];
      const section = /^\d+$/.test(id || '') && window.THEORY[+id - 1];
      if (!group && !section) {
        main.innerHTML = `<div class="page"><header class="pagehead"><h1 tabindex="-1">${esc(t('nav_cheatsheets'))}</h1><p>${esc(t('sheetLead'))}</p></header><nav class="panel sheetmenu wide">${menu('')}</nav></div>`;
        return t('nav_cheatsheets');
      }
      const title = group ? Data.groupTitle(group) : section.t;
      const body = group ? groupSheet(group) : section.h;
      main.innerHTML = `<div class="page sheets"><nav class="panel sheetmenu" aria-label="${esc(t('nav_cheatsheets'))}">${menu(id)}</nav><article class="panel theory"><a class="crumblink" href="#/cheatsheets">${icons.back}${esc(t('nav_cheatsheets'))}</a><h1 tabindex="-1">${esc(title)}${section ? App.badge('ru') : ''}</h1><div${section ? ' lang="ru"' : ''}>${body}</div></article></div>`;
      decorate();
      return title;
    },
    change(target) {
      if (/^s[1-4]$/.test(target.id)) simulate();
    },
  };
})();
