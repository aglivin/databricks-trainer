(() => {
  const App = window.App;
  const { esc, rich, t, icons, pick } = App;
  const Data = App.data;

  const list = (main) => {
    const cards = Data.blueprints
      .map((b) => `<a class="panel card bp" href="#/blueprints/${esc(b.id)}/1"><div class="mini">${App.scene(b.stages[b.stages.length - 1]?.s, b.stages[b.stages.length - 1]?.w)}</div><h2>${esc(pick(b.t))}</h2><p>${rich(pick(b.d))}</p><p class="cardfoot"><span>${esc(t('stagesN', { n: b.stages.length }))}</span>${icons.next}</p></a>`)
      .join('');
    main.innerHTML = `<div class="page"><header class="pagehead"><h1 tabindex="-1">${esc(t('bpTitle'))}</h1><p>${esc(t('bpLead'))}</p><p class="note">${esc(t('bpNote'))}</p></header>${cards ? `<div class="cards">${cards}</div>` : App.empty(t('soon'), t('soonText'))}</div>`;
    return t('nav_blueprints');
  };

  App.sections.blueprints = {
    render([id, stageText], main) {
      const b = Data.blueprints.find((x) => x.id === id);
      if (!b?.stages?.length) return list(main);
      const current = Math.min(Math.max((parseInt(stageText, 10) || 1) - 1, 0), b.stages.length - 1);
      const s = b.stages[current];
      const link = (i) => `blueprints/${b.id}/${i + 1}`;
      const chips = (s.chips || []).map(([label, value]) => App.hud(pick(label), pick(value))).join('');
      const run = (s.run || [])
        .map((r) => `<li><div class="runhead"><b>${esc(pick(r.n))}</b>${r.lesson ? App.lessonLink(r.lesson, '', 'chip tiny') : ''}</div><p>${rich(pick(r.why))}</p></li>`)
        .join('');
      const bullets = (items) => (items || []).map((x) => `<li>${rich(pick(x))}</li>`).join('');
      const dots = b.stages.map((x, i) => `<li><a href="#/${link(i)}" data-replace class="${i < current ? 'seen' : ''}"${i === current ? ' aria-current="step"' : ''}><b></b><span>${esc(pick(x.label))}</span></a></li>`).join('');
      const isLast = current === b.stages.length - 1;
      main.innerHTML = `<div class="blueprint"><header class="lessonhead"><a class="crumblink" href="#/blueprints">${icons.back}${esc(t('nav_blueprints'))}</a><h1 tabindex="-1">${esc(pick(b.t))}</h1><p>${rich(pick(b.d))}</p><p class="note">${esc(t('bpNote'))}</p></header>
${App.stage.html(s.s, s.w, chips)}
<section class="panel timeline scale"><div class="tlhead"><b>${esc(pick(b.axis))}</b><small>${esc(t('stageOf', { n: current + 1, total: b.stages.length }))}</small></div><ol>${dots}</ol></section>
<aside class="rail"><section class="panel step"><div class="stephead"><small>${esc(t('stageOf', { n: current + 1, total: b.stages.length }))} · ${esc(pick(s.label))}</small></div><h2 id="steptitle" tabindex="-1">${esc(pick(s.h))}</h2><div class="stepbody">${App.block(pick(s.p))}
${run ? `<h3>${esc(t('youRun'))}</h3><ul class="runlist">${run}</ul>` : ''}${s.notyet?.length ? `<h3>${esc(t('notYet'))}</h3><ul class="notyet">${bullets(s.notyet)}</ul>` : ''}${s.grow?.length ? `<aside class="idea growbox"><div><b>${esc(t('growWhen'))}</b><ul>${bullets(s.grow)}</ul></div></aside>` : ''}
${isLast && b.sources?.length ? `<p class="srcs"><b>${esc(t('sources'))}:</b> ${b.sources.map((u) => App.outLink(u, esc(u.replace(/^https?:\/\/(www\.)?/, '')))).join(' ')}</p>` : ''}</div>
<div class="nextbar"><button data-go="${link(current - 1)}" data-replace="1"${current ? '' : ' disabled'}>${icons.back}<span>${esc(t('smaller'))}</span></button><button class="primary" data-go="${isLast ? 'blueprints' : link(current + 1)}" data-replace="${isLast ? '' : 1}"><span>${esc(isLast ? t('allBlueprints') : t('growTo', { x: pick(b.stages[current + 1].label) }))}</span>${icons.next}</button></div></section></aside></div>`;
      return `${pick(s.h)} · ${pick(b.t)}`;
    },
    key(e) {
      if (!App.route.args[0]) return false;
      return App.sections.learn.key(e);
    },
  };
})();
