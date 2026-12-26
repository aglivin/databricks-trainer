(() => {
  const App = window.App;
  const { esc, rich, t, icons, pick } = App;
  const Data = App.data;
  const Progress = App.progress;

  const topics = (c) => (c.sections || []).flatMap((s) => s.topics || []);
  const summary = (c) => {
    const list = topics(c);
    const linked = list.filter((x) => Data.byId.has(x.lesson));
    return { total: list.length, linked: linked.length, done: linked.filter((x) => Progress.done(x.lesson)).length, gaps: list.length - linked.length };
  };
  const seconds = (mark) => (typeof mark === 'number' ? mark : String(mark).split(':').reduce((n, part) => n * 60 + (parseInt(part, 10) || 0), 0));
  const words = (s) => String(s || '').toLowerCase().replace(/databricks|certified|exam/g, '').replace(/[^a-z]+/g, ' ').trim();
  const videosFor = (c) => Data.videos.filter((v) => [].concat(v.exam || []).some((e) => e === c.id || (words(e) && words(e) === words(c.name))));
  const videoAt = (url, time) => `${url}${url.includes('?') ? '&' : '?'}t=${seconds(time)}s`;
  const videoCard = (v) => `<li class="panel"><h3>${App.outLink(v.url, esc(v.title))}</h3><p class="muted">${esc([v.channel, v.date].filter(Boolean).join(' · '))}</p><p>${rich(pick(v.note))}</p>${
    v.marks?.length ? `<details><summary>${esc(t('marksN', { n: v.marks.length }))}</summary><ul class="marks">${v.marks.map((m) => `<li>${App.outLink(videoAt(v.url, m.time), esc(typeof m.time === 'number' ? App.clock(m.time) : m.time))} ${esc(pick(m.t))}</li>`).join('')}</ul></details>` : ''
  }</li>`;
  const videoList = (list) => (list.length ? `<section id="videos"><div class="sechead"><h2>${esc(t('videos'))}</h2></div><ul class="videos">${list.map(videoCard).join('')}</ul></section>` : '');

  const facts = (c) =>
    [
      c.questions && t('questionsN', { n: c.questions }),
      c.minutes && t('minutesN', { n: c.minutes }),
      c.examVersion && t('versionOf', { d: c.examVersion }),
      c.status && c.status !== 'active' && c.status,
    ]
      .filter(Boolean)
      .map((x) => `<span class="tag sand">${esc(x)}</span>`)
      .join('');

  const mapHtml = () => {
    if (!Data.map.length) return '';
    const label = (text) => esc(App.dict(text)) + App.dictBadge(text);
    const rows = Data.map.map(([name, weight, list]) => `<div class="maprow"><h3><b>${weight}%</b> ${label(name)}</h3><div class="chips">${list.map(([text, id]) => App.lessonLink(id, label(text))).join('')}</div></div>`).join('');
    const arch = Data.arch.map(([text, id]) => App.lessonLink(id, label(text))).join('');
    const sites = Data.sites.map(([name, url, note]) => `<li>${App.outLink(url, esc(App.dict(name)))}<br>${label(note)}</li>`).join('');
    return `<section id="map" class="panel"><h2>${esc(t('mapTitle'))}</h2><p>${esc(t('mapLead'))}</p>${rows}</section>
<section class="panel"><h2>${esc(t('archTitle'))}</h2><div class="chips">${arch}</div></section>
<section class="panel"><h2>${esc(t('sitesTitle'))}</h2><ul class="facts">${sites}</ul><p>${esc(t('sitesNote'))}</p></section>`;
  };

  const overview = (main) => {
    const cards = Data.certs
      .map((c, i) => {
        const s = summary(c);
        return `<li><a class="panel card" href="#/certs/${esc(c.id)}"><div class="certline"><b class="num">${i + 1}</b><div><h3>${esc(c.name)}</h3><div class="tags">${facts(c)}</div></div></div>${App.bar(s.done, s.total)}<p class="cardfoot"><span>${esc(t('certProgress', s))}</span>${icons.next}</p></a></li>`;
      })
      .join('');
    main.innerHTML = `<div class="page"><header class="pagehead"><h1 tabindex="-1">${esc(t('certsTitle'))}</h1><p>${esc(t('certsLead'))}</p></header>${cards ? `<ol class="roadmap">${cards}</ol>` : App.empty(t('soon'), t('soonText'))}${mapHtml()}${videoList(Data.videos)}</div>`;
    return t('nav_certs');
  };

  const detail = (c, main) => {
    const s = summary(c);
    const sections = (c.sections || [])
      .map((section) => {
        const rows = (section.topics || [])
          .map((x) => {
            const linked = Data.byId.has(x.lesson);
            const done = linked && Progress.done(x.lesson);
            const mark = done ? '<i class="st ok">✓</i>' : linked ? '<i class="st"></i>' : '<i class="st no">!</i>';
            return `<li>${mark}<div><span lang="en">${esc(pick(x.t))}</span>${linked ? App.lessonLink(x.lesson, '', 'chip tiny') : `<span class="tag orange">${esc(t('gap'))}</span>`}</div></li>`;
          })
          .join('');
        const own = summary({ sections: [section] });
        return `<details class="panel section" open><summary><b class="weight">${section.weight == null ? '–' : `${section.weight}%`}</b><span lang="en">${esc(section.name)}</span><small>${own.done}/${own.total}</small></summary><ul class="topics">${rows}</ul></details>`;
      })
      .join('');
    const position = Data.certs.indexOf(c);
    const following = Data.certs[position + 1];
    main.innerHTML = `<div class="page narrow"><a class="crumblink" href="#/certs">${icons.back}${esc(t('nav_certs'))}</a><header class="pagehead"><h1 tabindex="-1">${esc(c.name)}</h1><div class="tags">${facts(c)}</div></header>
<section class="panel"><div class="prose">${App.block(pick(c.notes))}</div>${App.bar(s.done, s.total)}<p>${esc(t('certProgress', s))}</p><div class="actions">${c.guideUrl ? App.outLink(c.guideUrl, esc(t('examGuide')), 'btn') : ''}${c.url ? App.outLink(c.url, esc(t('officialPage')), 'btn') : ''}${c.id === 'de-pro' ? `<a class="btn primary" href="#/practice/mock">${esc(t('mockTitle'))}</a>` : ''}</div></section>${sections}${videoList(videosFor(c))}
${following ? `<div class="actions"><a class="btn" href="#/certs/${esc(following.id)}">${esc(t('nextCert'))}: ${esc(following.name)}${icons.next}</a></div>` : ''}</div>`;
    return c.name;
  };

  App.sections.certs = {
    render([id], main) {
      const cert = Data.certs.find((c) => c.id === id);
      if (cert) return detail(cert, main);
      const title = overview(main);
      if (id === 'map') requestAnimationFrame(() => App.$('#map')?.scrollIntoView());
      return title;
    },
  };
})();
