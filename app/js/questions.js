(() => {
  const App = window.App;
  const Data = App.data;
  const BASE_TOPICS = ['Spark', 'Delta и ACID', 'Streaming', 'Архитектура', 'Платформа и доступ', 'Скорость и цена', 'ИИ-агенты', 'SQL и PySpark', 'Разговор с клиентом'];
  const EXAM_TOPICS = BASE_TOPICS;
  const examKey = (q) => q.slice(0, 70);
  const baseKey = (q) => q.slice(0, 60);
  const isAnswer = (v) => v === 'y' || v === 'n';

  let examAnswers = App.store.map('dbxexam1');
  let bankAnswers = App.store.map('dbxoss1');
  const baseDefault = () => ({ a: {}, t: '-1', m: 'all', p: 0, b: 0, o: { t: '-1', m: 'all', p: 0 } });
  let baseState = { ...baseDefault(), ...App.store.map('dbxquiz1') };
  const bankDefault = () => ({ c: 0, k: 0, s: '', m: 'all', p: 0 });
  const cleanBankFilter = (value) => ({ ...bankDefault(), ...value, c: Number.isInteger(value.c) && value.c >= 0 && value.c <= 5 ? value.c : 0 });
  let bankFilter = cleanBankFilter(App.store.map('dbxoss1f'));

  const fromExam = (set, topics) => (q) => ({
    kind: 'multi', set, key: examKey(q[3]), topic: topics[q[0]] ?? '', level: q[1], lesson: q[2], lang: 'ru', q: q[3], code: q[4],
    options: q[5].map(([t, ok, why]) => ({ t, ok: !!ok, why })), sum: q[6], links: q[7] || [],
  });
  const fromBase = (set, topics) => (q) => ({
    kind: 'base', set, key: baseKey(q.q), topic: topics[q.t] ?? '', level: q.l, lang: 'ru', q: q.q, code: q.c,
    options: q.o.map(([t, why], i) => ({ t, ok: i === 0, why })), sum: q.w, solution: q.s, links: [],
  });
  const fromQuiz = (lesson) => (q) => ({
    kind: 'multi', set: 'lessons', key: examKey(App.pick(q.q, 'ru')), topic: lesson.group, level: q.level || 2, lesson: lesson.id, lang: null, q: q.q, code: q.code,
    options: q.options.map((o) => ({ t: o.t, ok: !!o.ok, why: o.why })), sum: q.sum, links: [],
  });
  const fromBank = (q) => ({
    kind: 'bank', set: 'oss', key: q[0], part: q[1], topic: q[2], level: q[3], lang: 'en', q: q[4],
    options: q[5].map((t, i) => ({ t, ok: i === q[6] })), answer: q[6], ru: q[7], en: q[8], fixed: q[9], links: [],
  });

  const safe = (list, build) =>
    list.flatMap((q) => {
      try {
        return [build(q)];
      } catch {
        return [];
      }
    });
  const hard = Data.hard.map(([t, l, q, c, o, w, s]) => ({ t, l, q, c, o, w, s }));
  const byLevel = (a, b) => a.level - b.level || BASE_TOPICS.indexOf(a.topic) - BASE_TOPICS.indexOf(b.topic);
  const Q = (App.questions = {
    exam: safe(Data.exam, fromExam('exam', EXAM_TOPICS)),
    exam2: safe(Data.pro, fromExam('exam2', Data.proTopics)),
    exam3: safe(Data.ex3, fromExam('exam3', [...Data.proTopics, 'GenAI'])),
    genai: safe(Data.genai, fromExam('genai', Data.genaiTopics)),
    base: safe(Data.base, fromBase('base', BASE_TOPICS)).sort(byLevel),
    hard: safe(hard, fromBase('hard', BASE_TOPICS)).sort(byLevel),
    lessons: Data.lessons.flatMap((l) => safe(l.quiz || [], fromQuiz(l))),
  });
  Q.forLesson = (id) => [...Q.lessons, ...Q.exam2, ...Q.exam, ...Q.exam3, ...Q.genai].filter((q) => q.lesson === id);

  const banks = new Map();
  Q.BANKS = [
    ['Data Engineer Professional', 276],
    ['Data Engineer Associate', 233],
    ['Generative AI Engineer', 173],
    ['Data Analyst', 246],
    ['Machine Learning Associate', 203],
    ['Machine Learning Professional', 186],
  ];
  Q.UNVERIFIED = [1, 3, 4, 5];
  Q.isUnverified = (q) => q.kind === 'bank' && Q.UNVERIFIED.includes(+q.key[0]);
  Q.bank = async (index) => {
    if (!banks.has(index)) {
      if (!window.BANK[index]) await App.loadScript(`q${index}.js`);
      banks.set(index, safe(window.BANK[index] || [], fromBank));
    }
    return banks.get(index);
  };
  Q.bankAnswered = (index) => Object.keys(bankAnswers).filter((id) => index === undefined || +id[0] === index).length;
  Q.banksWithAnswers = () => [...new Set(Object.keys(bankAnswers).map((id) => +id[0]))].filter((i) => Q.BANKS[i]);

  Q.status = (q) => {
    if (q.kind === 'multi') return isAnswer(examAnswers[q.key]) ? examAnswers[q.key] : undefined;
    if (q.kind === 'base') return isAnswer(baseState.a[q.key]) ? baseState.a[q.key] : undefined;
    return q.key in bankAnswers ? (bankAnswers[q.key] === q.answer ? 'y' : 'n') : undefined;
  };
  Q.record = (q, value) => {
    if (q.kind === 'multi') {
      examAnswers[q.key] = value ? 'y' : 'n';
      App.store.set('dbxexam1', examAnswers);
    } else if (q.kind === 'base') {
      baseState.a[q.key] = value ? 'y' : 'n';
      App.store.set('dbxquiz1', baseState);
    } else {
      bankAnswers[q.key] = value;
      App.store.set('dbxoss1', bankAnswers);
    }
  };
  Q.clear = (list) => {
    for (const q of list) {
      if (q.kind === 'multi') delete examAnswers[q.key];
      else if (q.kind === 'base') delete baseState.a[q.key];
      else delete bankAnswers[q.key];
    }
    App.store.set('dbxexam1', examAnswers);
    App.store.set('dbxquiz1', baseState);
    App.store.set('dbxoss1', bankAnswers);
  };
  Q.score = (list) => {
    const values = list.map(Q.status);
    return { total: list.length, right: values.filter((v) => v === 'y').length, wrong: values.filter((v) => v === 'n').length };
  };
  Q.baseView = (which) => {
    if (which !== baseState.b) {
      const other = { t: '-1', m: 'all', p: 0, ...baseState.o };
      baseState.o = { t: baseState.t, m: baseState.m, p: baseState.p };
      Object.assign(baseState, other, { b: which });
    }
    return baseState;
  };
  Q.saveBase = () => App.store.set('dbxquiz1', baseState);
  Q.cleanBankFilter = cleanBankFilter;
  Q.bankView = () => bankFilter;
  Q.saveBank = () => App.store.set('dbxoss1f', bankFilter);
  Q.baseTopics = BASE_TOPICS;
  Q.reload = () => {
    examAnswers = App.store.map('dbxexam1');
    bankAnswers = App.store.map('dbxoss1');
    baseState = { ...baseDefault(), ...App.store.map('dbxquiz1') };
    bankFilter = cleanBankFilter(App.store.map('dbxoss1f'));
  };

  const inline = (text) =>
    App.esc(text)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/(^|\s)\*([^*\s][^*]*)\*/g, '$1<i>$2</i>')
      .replace(/\n/g, '<br>');
  Q.inline = inline;
  Q.markdown = (text) =>
    (text || '')
      .split(/```\w*\n?/)
      .map((part, i) => {
        if (i % 2) return App.pre(part.trim());
        return part.trim() ? part.trim().split(/\n\s*\n/).map((p) => `<p>${inline(p)}</p>`).join('') : '';
      })
      .join('');
  Q.optionText = (q, option) => {
    const text = App.pick(option.t);
    if (q.kind !== 'bank') return App.rich(text);
    return /```/.test(text) ? Q.markdown(text) : inline(text);
  };
  Q.whyNot = (q, index) => {
    const letter = 'ABCD'[index];
    if (App.lang === 'ru' && q.ru) {
      const parts = q.ru.split(/(?<=[.!?])\s+(?=[ABCD](?:[ ,:]))/);
      return parts.slice(1).find((s) => new RegExp(`^(?:[ABCD](?:, | и ))*${letter}(?=[ ,:])`).test(s)) || '';
    }
    const sentences = (q.en || '').split(/(?<=[.!?`])\s+(?=[A-Z`])/);
    const re = new RegExp(`\\b[Oo]ptions? [^.]{0,12}\\b${letter}\\b|^${letter} (?:is|was|does|would|can|has|only|uses|describes|keeps|gives)\\b|\\(${letter}\\)`);
    return sentences.filter((s) => re.test(s)).join(' ');
  };
  Q.levelName = (level) => App.t(['', 'lvl1', 'lvl2', 'lvl3'][level] || 'lvl2');
})();
