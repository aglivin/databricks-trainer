(() => {
  const App = window.App;
  const { esc, rich, t, icons } = App;
  const Data = App.data;
  const COLORS = ['#c9a06a', '#7d6bd0', '#d9793f', '#3f86c4', '#c95374', '#4d9a96', '#b58a1f', '#5d6b8c', '#a2608f', '#8a5a3c', '#6d7f3a'];
  let hideOutput = false;

  const position = (id) => {
    const index = Data.lessons.findIndex((l) => l.id === id);
    const lesson = Data.lessons[index];
    const group = Data.groups.find((g) => g.lessons.includes(lesson));
    return { index, lesson, group };
  };
  const number = (n) => String(n).padStart(2, '0');

  App.treeHtml = (currentId) => {
    const done = App.progress.count(Data.lessons);
    const groups = Data.groups
      .map((group) => {
        const open = group.lessons.some((l) => l.id === currentId);
        const links = group.lessons
          .map((l) => {
            const view = Data.view(l);
            const state = App.progress.done(l.id) ? 'done' : App.progress.started(l.id) ? 'part' : '';
            return `<li><a href="#/${l.id}/1" class="${state}"${l.id === currentId ? ' aria-current="page"' : ''}><span>${esc(view.t)}</span>${state === 'done' ? `<i class="tick" title="${esc(t('lessonDone'))}">✓</i>` : ''}</a></li>`;
          })
          .join('');
        return `<details class="module"${open ? ' open' : ''} style="--mod:${COLORS[group.index % COLORS.length]}"><summary>${icons.folder}<span>${number(group.index + 1)}. ${esc(Data.groupTitle(group))}</span><small>${App.progress.count(group.lessons)}/${group.lessons.length}</small></summary><ul>${links}</ul></details>`;
      })
      .join('');
    return `<div class="treehead"><b>${esc(t('course'))}</b><small>${esc(t('lessonsN', { n: Data.lessons.length }))}</small></div><div class="modules">${groups}</div>
<button class="treeprogress" data-open="settings"><span>${esc(t('progress'))}</span><b>${done} / ${Data.lessons.length}</b>${App.bar(done, Data.lessons.length)}</button>`;
  };

  const questionList = (lesson) => {
    const list = App.questions.forLesson(lesson.id);
    if (!list.length) return `<p>${esc(t('noQuestions'))}</p>`;
    const rows = list
      .map((q, i) => {
        const status = App.questions.status(q);
        const mark = status === 'y' ? `<i class="st ok">✓</i>` : status === 'n' ? '<i class="st no">✕</i>' : `<i class="st">${i + 1}</i>`;
        return `<li><a href="#/practice/topic/${lesson.id}/${i + 1}">${mark}<span>${rich(App.pick(q.q))}${App.badge(q.lang)}</span></a></li>`;
      })
      .join('');
    return `<p>${esc(t('checkText', { n: list.length }))}</p><ul class="qlist">${rows}</ul>`;
  };

  const interviewList = (lesson) => {
    const list = Data.interview.filter((q) => q.lesson === lesson.id);
    if (!list.length) return '';
    return `<h3>${esc(t('interviewAbout'))}</h3><ul class="qlist">${list.map((q) => `<li><a href="#/interview/${esc(q.block)}/${esc(q.id)}"><i class="st">${icons.interview}</i><span>${rich(App.pick(q.q))}</span></a></li>`).join('')}</ul>`;
  };

  const railBody = (lesson, view, step) => {
    const list = step.list ? `<ul class="facts">${step.list.map((f) => `<li>${rich(f)}</li>`).join('')}</ul>` : '';
    const idea = step.idea ? `<aside class="idea">${icons.idea}<div><b>${esc(t('keyIdea'))}</b><p>${rich(step.idea)}</p></div></aside>` : '';
    const recap = step.recap?.length ? `<aside class="idea">${icons.idea}<div><b>${esc(t('remember'))}</b><ul>${step.recap.map((f) => `<li>${rich(f)}</li>`).join('')}</ul></div></aside>` : '';
    if (step.type !== 'check') return App.block(step.text) + list + idea + recap;
    const sources = lesson.sources?.length ? `<h3>${esc(t('sources'))}</h3><ul class="sources">${lesson.sources.map((u) => `<li>${App.outLink(u, esc(u.replace(/^https?:\/\/(www\.)?/, '')))}</li>`).join('')}</ul>` : '';
    return questionList(lesson) + interviewList(lesson) + sources;
  };

  const codeDock = (step) => {
    if (!step.input && !step.code && !step.out) return '';
    const pane = (cls, label, body) => (body ? `<div class="pane ${cls}"><h3>${label}</h3>${body}</div>` : '');
    const output = step.out ? `<button class="reveal" data-learn="reveal">${esc(t('showOutput'))}</button>${App.pre(step.out)}` : '';
    const toggle = step.out ? `<button class="small" data-learn="hide" aria-pressed="${hideOutput}">${esc(t(hideOutput ? 'outputsHidden' : 'hideOutputs'))}</button>` : '';
    return `<section class="panel dock${hideOutput ? ' hidden-out' : ''}">${toggle}<div class="panes${step.input && step.code ? '' : ' two'}">${pane('in', esc(t('input')) + App.badge(step.inputLang), App.pre(step.input))}${pane('code', esc(t('code')), App.pre(step.code))}${pane('out', esc(t('output')), output)}</div></section>`;
  };

  const timeline = (lesson, view, current) => {
    const items = view.steps
      .map((s, i) => {
        const label = s.short || t(`step_${s.type}`);
        return `<li><a href="#/${lesson.id}/${i + 1}" data-replace class="${App.progress.step(lesson.id, i) ? 'seen' : ''}"${i === current ? ' aria-current="step"' : ''}><b>${i + 1}</b><span>${esc(label)}</span></a></li>`;
      })
      .join('');
    return `<section class="panel timeline"><div class="tlhead"><b>${esc(t('inLesson'))}</b><small>${esc(t('stepOf', { n: current + 1, total: view.steps.length }))}</small></div><ol>${items}</ol></section>`;
  };

  App.sections.learn = {
    render([id, stepText], main) {
      if (!Data.lessons.length) {
        main.innerHTML = App.empty(t('noLessons'), t('noLessonsText'));
        return;
      }
      const { index, lesson, group } = position(id);
      const view = Data.view(lesson);
      const current = Math.min(Math.max((parseInt(stepText, 10) || 1) - 1, 0), view.steps.length - 1);
      const step = view.steps[current];
      const isLast = current === view.steps.length - 1;
      App.progress.visit(lesson.id, current, isLast);
      App.store.setText('dbxlast', `${lesson.id}/${current + 1}`);
      const following = Data.lessons[index + 1];
      const previous = Data.lessons[index - 1];
      const questions = App.questions.forLesson(lesson.id);
      const score = App.questions.score(questions);
      const back = current ? `${lesson.id}/${current}` : previous ? `${previous.id}/1` : '';
      const forward = !isLast ? `${lesson.id}/${current + 2}` : following ? `${following.id}/1` : 'interview';
      const nextLabel = !isLast ? view.steps[current + 1].title : following ? Data.view(following).t : t('nav_interview');
      const chips =
        App.hud(t('hudStep'), t(`step_${step.type}`), step.type === 'traps' || step.type === 'problem' ? 'hot' : step.type === 'check' ? 'good' : '') +
        App.hud(t('hudQuestions'), questions.length ? `${score.right} / ${questions.length}` : '0', score.right ? 'good' : '') +
        App.hud(t('hudModule'), `${App.progress.count(group.lessons)} / ${group.lessons.length}`);
      const steps = view.steps.map((s, i) => `<li class="${App.progress.step(lesson.id, i) ? 'seen' : ''}">${esc(s.title)}</li>`).join('');
      const scroll = App.$('#tree .modules')?.scrollTop || 0;

      main.innerHTML = `<div class="learn">
<nav id="tree" class="tree" aria-label="${esc(t('course'))}">${App.treeHtml(lesson.id)}</nav>
<header class="lessonhead"><div class="crumbs">${number(group.index + 1)}. ${esc(Data.groupTitle(group))} / ${esc(t('lessonOf', { n: group.lessons.indexOf(lesson) + 1, total: group.lessons.length }))}</div>
<h1 tabindex="-1">${esc(view.t)}${App.badge(view.lang)}</h1><div class="tags"><span class="tag sand">${esc(t('stepsN', { n: view.steps.length }))}</span><span class="tag lilac">${esc(t('questionsN', { n: questions.length }))}</span></div>${view.d ? `<p>${rich(view.d)}</p>` : ''}</header>
${App.stage.html(step.scene, step.wires, chips)}
${timeline(lesson, view, current)}
<aside class="rail"><section class="panel step"><div class="stephead"><small>${esc(t('stepOf', { n: current + 1, total: view.steps.length }))}</small><span class="tag t-${step.type}">${esc(t(`step_${step.type}`))}</span></div>
<h2 id="steptitle" tabindex="-1">${esc(step.title)}</h2><div class="stepbody">${railBody(lesson, view, step)}</div>
<div class="nextbar"><button data-go="${back}" data-replace="${current ? 1 : ''}"${back ? '' : ' disabled'}>${icons.back}<span>${esc(t('back'))}</span></button><button class="primary" data-go="${forward}" data-replace="${isLast ? '' : 1}"><span>${esc(t(isLast && following ? 'nextLesson' : 'next'))}: ${esc(nextLabel)}</span>${icons.next}</button></div>
<p class="keys"><kbd>←</kbd><kbd>→</kbd> ${esc(t('keyStep'))} · <kbd>R</kbd> ${esc(t('keyReplay'))} · <kbd>Space</kbd> ${esc(t('keyPause'))}</p></section>
<section class="panel plan"><h3>${esc(t('youLearn'))}</h3><ul>${steps}</ul></section></aside>
${codeDock(step)}</div>`;
      const modules = App.$('#tree .modules');
      if (modules) {
        modules.scrollTop = scroll;
        const active = App.$('[aria-current="page"]', modules);
        if (active && (active.offsetTop < modules.scrollTop || active.offsetTop > modules.scrollTop + modules.clientHeight - 40)) modules.scrollTop = active.offsetTop - 120;
      }
      const strip = App.$('.timeline ol');
      const activeStep = App.$('.timeline [aria-current]');
      if (strip && activeStep) strip.scrollLeft = activeStep.offsetLeft - strip.clientWidth / 2 + 30;
      return `${step.title} · ${view.t}`;
    },
    key(e) {
      if (e.key === 'ArrowRight') App.$('.nextbar .primary')?.click();
      else if (e.key === 'ArrowLeft') App.$('.nextbar button:first-child')?.click();
      else if (/^[rRкК]$/.test(e.key)) App.stage.replay();
      else if (e.key === ' ' && !e.target.closest('button,a,summary,pre')) App.stage.toggle();
      else return false;
      return true;
    },
    click(target) {
      const button = target.closest('[data-learn]');
      if (!button) return;
      const dock = App.$('.dock');
      if (button.dataset.learn === 'reveal') {
        dock.classList.remove('hidden-out');
        return;
      }
      hideOutput = !hideOutput;
      dock.classList.toggle('hidden-out', hideOutput);
      button.setAttribute('aria-pressed', hideOutput);
      button.textContent = t(hideOutput ? 'outputsHidden' : 'hideOutputs');
    },
  };
})();
