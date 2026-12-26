(() => {
  const App = window.App;
  const own = (read) => {
    try {
      return read() || [];
    } catch {
      return [];
    }
  };
  const Data = (App.data = {
    lessonsOld: own(() => LESSONS),
    lessonsNew: own(() => NEWL),
    lessonsMore: own(() => window.MORE_LESSONS),
    inputs: own(() => INP),
    exam: own(() => EXAM),
    pro: own(() => PRO),
    genai: own(() => GENAI),
    ex3: own(() => EX3),
    hard: own(() => HARD),
    base: own(() => window.BASE_QUESTIONS),
    proTopics: own(() => PROT),
    genaiTopics: own(() => GENT),
    map: own(() => MAP),
    arch: own(() => ARCH),
    sites: own(() => SITES),
    interview: own(() => window.INTERVIEW),
    blocks: own(() => window.INTERVIEW_BLOCKS),
    stages: own(() => window.INTERVIEW_STAGES),
    plan: own(() => window.INTERVIEW_PLAN),
    certs: [...own(() => window.CERTS)].sort((a, b) => a.order - b.order),
    blueprints: own(() => window.BLUEPRINTS),
    videos: own(() => window.VIDEOS),
  });
  window.BANK = window.BANK || {};

  const GROUP_ORDER = [
    'Delta изнутри',
    'Раскладка и уборка',
    'Загрузка',
    'Пайплайны',
    'Потоки',
    'Потоки и трансформации',
    'Spark внутри',
    'Скорость и наблюдение',
    'Доступ и регионы',
    'Защита данных',
    'Архитектура',
  ];
  const TYPES = [
    [/Проблема/, 'problem'],
    [/Механизм/, 'mechanism'],
    [/Пример 1/, 'easy'],
    [/Пример 2/, 'medium'],
    [/Пример 3/, 'hard'],
    [/Ловушка/, 'traps'],
  ];
  const typeOf = (kind) => TYPES.find(([re]) => re.test(kind))?.[1] || 'mechanism';
  const EXAMPLES = ['easy', 'medium', 'hard'];

  const oldView = (source, pack, lang) => {
    const translated = lang === 'ru' ? null : window.L10N_INP?.[lang]?.[source.id];
    const inputs = translated || Data.inputs[source.id] || [];
    let example = 0;
    const steps = source.x.map((origin, i) => {
      const x = pack.x?.[i] || origin;
      const type = typeOf(origin.k);
      return {
        type,
        short: x.n,
        title: x.h,
        text: x.p,
        input: EXAMPLES.includes(type) ? inputs[example++] : '',
        inputLang: translated ? lang : 'ru',
        code: x.c,
        out: x.r,
        idea: x.i,
        scene: x.s || origin.s,
        wires: origin.w,
      };
    });
    return { g: pack.g || source.g, t: pack.t || source.t, d: pack.d || source.d || '', steps };
  };
  const shortView = (pack, wires) => {
    const base = { scene: pack.s, wires };
    const steps = [{ ...base, type: 'facts', title: App.t('factsTitle'), list: pack.f || [] }];
    (pack.e || []).forEach((e, i) => steps.push({ ...base, type: EXAMPLES[i] || 'hard', title: e[0], input: e[1], code: e[2], out: e[3], recap: pack.f || [] }));
    if (pack.z?.length) steps.push({ ...base, type: 'traps', title: App.t('trapsTitle'), list: pack.z });
    return { g: pack.g, t: pack.t, d: '', steps };
  };
  const l10n = (id, lang) => window.L10N_LESSONS?.[lang]?.[id];
  const translated = (source, shape) => (lang) => {
    const pack = lang === 'ru' ? source : l10n(source.id, lang);
    return { ...shape(pack || source, pack ? lang : 'ru'), lang: pack ? lang : 'ru' };
  };
  const makeLesson = (id, group, build, quiz = [], sources = []) => ({ id, group, build, quiz, sources });
  const all = [
    ...Data.lessonsOld.map((l) => makeLesson(l.id, l.g, translated(l, (pack, lang) => oldView(l, pack, lang)))),
    ...Data.lessonsNew.map((l) => makeLesson(l.id, l.g, translated(l, (pack) => shortView({ ...l, ...pack }, l.w)))),
    ...Data.lessonsMore
      .filter((l) => l?.id && l.ru)
      .map((l) => makeLesson(l.id, l.ru.g, (lang) => ({ ...shortView(l[lang] || l.ru, l.w), lang: l[lang] ? lang : 'ru' }), l.quiz, l.sources)),
  ];
  const known = new Set();
  const unique = all.filter((l) => !known.has(l.id) && known.add(l.id));
  const names = [...new Set(unique.map((l) => l.group))];
  const found = [...names];
  const rank = (name) => (GROUP_ORDER.includes(name) ? GROUP_ORDER.indexOf(name) : GROUP_ORDER.length + found.indexOf(name));
  names.sort((a, b) => rank(a) - rank(b));
  Data.groups = names.map((name, index) => ({ name, index, lessons: unique.filter((l) => l.group === name) }));
  Data.lessons = Data.groups.flatMap((g) => g.lessons);
  Data.byId = new Map(Data.lessons.map((l) => [l.id, l]));

  const views = new Map();
  const build = (lesson) => {
    try {
      return lesson.build(App.lang);
    } catch {
      return lesson.build('ru');
    }
  };
  Data.view = (lesson) => {
    const key = `${App.lang}:${lesson.id}`;
    if (!views.has(key)) {
      const view = build(lesson);
      const last = view.steps[view.steps.length - 1];
      view.steps.push({ type: 'check', title: App.t('checkTitle'), scene: last?.scene, wires: last?.wires });
      views.set(key, view);
    }
    return views.get(key);
  };
  Data.resetViews = () => views.clear();
  Data.groupTitle = (group) => group.lessons.map(Data.view).find((v) => v.lang === App.lang)?.g || group.name;

  let seen = App.store.map('dbxseen');
  const Progress = (App.progress = {
    reload() {
      seen = App.store.map('dbxseen');
    },
    visit(id, step, isLast) {
      if (seen[id + step] && (!isLast || seen[`${id}c`])) return;
      if (step < 10) seen[id + step] = 1;
      if (isLast) seen[`${id}c`] = 1;
      App.store.set('dbxseen', seen);
    },
    step: (id, step) => !!seen[id + step],
    done: (id) => !!seen[`${id}c`],
    started: (id) => Progress.done(id) || Array.from({ length: 10 }, (_, i) => i).some((i) => seen[id + i]),
    count: (lessons) => lessons.filter((l) => Progress.done(l.id)).length,
  });

  App.lessonLink = (id, label, cls = 'chip') => {
    const lesson = Data.byId.get(id);
    if (!lesson) return '';
    return `<a class="${cls}${Progress.done(id) ? ' done' : ''}" href="#/${id}/1">${label || App.esc(Data.view(lesson).t)}</a>`;
  };
})();
