(() => {
  const App = window.App;
  const { esc, rich, t, icons, pick } = App;
  const Data = App.data;
  const Q = App.questions;
  const LETTERS = 'ABCD';
  const BATCH = 20;
  const AHEAD = 1200;
  let feed = null;
  let watcher = null;
  let frame = 0;

  const cardNode = (i) => App.$(`#runner [data-i="${i}"]`);
  const restored = (q) => feed.restore?.(q);
  const close = (q, card) => {
    card.done = true;
    card.result = q.options.every((o, i) => o.ok === card.chosen.has(i));
  };
  const cardOf = (q) => {
    if (!feed.cards.has(q)) {
      const natural = q.options.map((_, i) => i);
      const card = { order: q.kind === 'bank' ? natural : App.shuffle(natural), chosen: new Set(), done: false, result: false, past: Q.status(q) };
      const saved = restored(q);
      if (saved !== undefined) {
        card.chosen.add(saved);
        close(q, card);
      }
      feed.cards.set(q, card);
    }
    return feed.cards.get(q);
  };

  const optionHtml = (q, card, index, n) => {
    const o = q.options[index];
    const letter = q.kind === 'base' ? n + 1 : LETTERS[n];
    const body = `<span class="letter">${letter}</span><span class="otext">${Q.optionText(q, o)}`;
    const checked = card.chosen.has(index);
    if (!card.done && !checked) return `<button type="button" class="opt" data-choose="${index}">${body}</span></button>`;
    const many = q.kind === 'multi';
    const cls = o.ok ? (many && !checked ? 'ok miss' : 'ok') : checked ? 'no' : '';
    const verdict = many ? t(o.ok ? (checked ? 'optRightPicked' : 'optRightMissed') : checked ? 'optWrongPicked' : 'optWrongSkipped') : o.ok ? t('optRight') : checked ? t('optWrong') : '';
    const why = o.why ? `<small>${verdict ? `<b>${esc(verdict)}</b> ` : ''}${rich(pick(o.why))}</small>` : verdict ? `<small><b>${esc(verdict)}</b></small>` : '';
    return `<div class="opt done ${cls}" data-option="${index}" tabindex="-1">${body}${why}</span></div>`;
  };
  const bankExplain = (q, card) => {
    const [chosen] = card.chosen;
    const part = card.result ? '' : Q.whyNot(q, chosen);
    const useRu = App.lang === 'ru' && q.ru;
    const main = useRu ? `<p>${Q.inline(q.ru)}</p>` : Q.markdown(q.en || q.ru);
    const other = useRu ? q.en : q.en && q.ru;
    return `${card.result ? '' : `<div class="mine"><b>${esc(t('whyNot', { l: LETTERS[chosen] }))}</b><br>${part ? Q.inline(part) : esc(t('compare'))}</div>`}<div class="right"><b>${esc(t('review'))}${App.badge(useRu ? 'ru' : 'en')}</b>${main}</div>${q.fixed ? `<p>${esc(t('fixedNote'))}</p>` : ''}${other ? `<details><summary>${esc(t(useRu ? 'originalEn' : 'reviewRu'))}</summary>${useRu ? Q.markdown(other) : `<p>${Q.inline(other)}</p>`}</details>` : ''}`;
  };
  const verdictTitle = (q, card) => {
    if (q.kind === 'multi') return `${t(card.result ? 'allRight' : 'hasMistake')} ${t('rightCount', { n: q.options.filter((o) => o.ok).length })}`;
    if (q.kind === 'bank') return `${t(card.result ? 'right' : 'wrong')} ${t('rightAnswer', { l: LETTERS[q.answer] })}`;
    return t(!card.chosen.size ? 'answerReview' : card.result ? 'right' : 'wrong');
  };
  const verdictHtml = (q, card) => {
    const body = q.kind === 'bank' ? bankExplain(q, card) : `${App.block(pick(q.sum))}${App.pre(q.solution)}`;
    const links = q.links.length ? `<p class="srcs">${q.links.map((u, i) => App.outLink(u, esc(t('sourceN', { n: i + 1 })))).join(' ')}</p>` : '';
    const lesson = q.lesson && Data.byId.has(q.lesson) ? `<p><b>${esc(t('lesson'))}:</b> ${App.lessonLink(q.lesson)}</p>` : '';
    return `<div class="verdict ${card.result ? 'good' : 'bad'}"><h2 tabindex="-1">${esc(verdictTitle(q, card))}</h2>${body}${links}${lesson}</div>`;
  };
  const footHtml = (q, card) => {
    if (card.done) return verdictHtml(q, card);
    if (q.kind === 'bank') return '';
    const hint = q.kind === 'multi' ? `<p class="muted">${esc(t(card.chosen.size ? 'moreRight' : 'pickAll'))}</p>` : '';
    return `${hint}<div class="actions"><button type="button" data-feed="stop">${esc(t(q.kind === 'multi' ? 'noMoreRight' : 'showAnswer'))}</button></div>`;
  };
  const cardHtml = (q, i) => {
    const card = cardOf(q);
    const past = feed.past && card.past;
    const text = q.kind === 'bank' ? `<div class="bigq bank" lang="en" tabindex="-1">${Q.markdown(q.q)}</div>` : `<h2 class="bigq" tabindex="-1">${rich(pick(q.q))}</h2>`;
    return `<section class="panel qcard" data-key="${esc(q.key)}" data-i="${i}" aria-label="${esc(t('questionN', { n: i + 1 }))}"${i === feed.pos ? ' aria-current="true"' : ''}><div class="qmeta"><span>${i + 1} / ${feed.list.length}</span><span class="tag lilac">${esc(feed.topicName(q.topic))}</span><span class="tag sand">${esc(Q.levelName(q.level))}</span>${past ? `<span class="tag">${esc(t(past === 'y' ? 'pastRight' : 'pastWrong'))}</span>` : ''}${q.fixed ? `<span class="tag">${esc(t('fixed'))}</span>` : ''}${Q.isUnverified(q) ? `<span class="tag orange">${esc(t('unverified'))}</span>` : ''}${App.badge(q.lang)}</div>
${text}${App.pre(q.code)}<div class="opts" role="group" aria-label="${esc(t('options'))}">${card.order.map((index, n) => optionHtml(q, card, index, n)).join('')}</div>${footHtml(q, card)}</section>`;
  };
  const cardsHtml = (from, to) => feed.list.slice(from, to).map((q, n) => cardHtml(q, from + n)).join('');

  const hold = () => (feed.heldY = scrollY);
  const steady = (find, run) => {
    const before = find()?.getBoundingClientRect().top;
    run();
    const after = find()?.getBoundingClientRect().top;
    if (before !== undefined && after !== undefined) scrollBy(0, after - before);
    hold();
  };
  const paintEdges = () => {
    App.$('.feedtop').hidden = !feed.from;
    App.$('.feedend').hidden = feed.to < feed.list.length;
  };
  const paintBar = () => {
    const bar = App.$('.feedbar');
    if (!bar) return;
    App.$('.feedcount', bar).textContent = `${feed.pos + 1} / ${feed.list.length} · ${feed.status()}`;
    App.$('[data-feed="prev"]', bar).disabled = feed.pos === 0;
    App.$('[data-feed="next"]', bar).disabled = feed.pos === feed.list.length - 1;
  };
  const setPos = (i) => {
    if (i === feed.pos) return;
    cardNode(feed.pos)?.removeAttribute('aria-current');
    feed.pos = i;
    cardNode(i)?.setAttribute('aria-current', 'true');
    paintBar();
    feed.onMove(i);
  };
  const append = () => {
    const to = Math.min(feed.to + BATCH, feed.list.length);
    App.$('.feed').insertAdjacentHTML('beforeend', cardsHtml(feed.to, to));
    feed.to = to;
    paintEdges();
  };
  const prepend = () => {
    const first = feed.from;
    steady(
      () => cardNode(first),
      () => {
        feed.from = Math.max(0, first - BATCH);
        App.$('.feed').insertAdjacentHTML('afterbegin', cardsHtml(feed.from, first));
        paintEdges();
      },
    );
  };
  const resetWindow = () => {
    feed.from = feed.pos - (feed.pos % BATCH);
    feed.to = Math.min(feed.from + BATCH, feed.list.length);
  };
  const watch = () => {
    watcher?.disconnect();
    const sense = App.$('.feedsense');
    watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1).isIntersecting || !feed || feed.to >= feed.list.length) return;
        append();
        watcher.unobserve(sense);
        watcher.observe(sense);
      },
      { rootMargin: `0px 0px ${AHEAD}px 0px` },
    );
    watcher.observe(sense);
  };
  const paint = () => {
    const arrow = (action, label, icon, cls = '') => `<button type="button" class="${cls}" data-feed="${action}" aria-label="${esc(t(label))}" title="${esc(t(label))}">${icon}</button>`;
    App.$('#runner').innerHTML = feed.list.length
      ? `<div class="feedtop actions"><button type="button" data-feed="earlier">${esc(t('feedEarlier'))}</button><button type="button" data-feed="first">${esc(t('feedFirst'))}</button></div><div class="feed">${cardsHtml(feed.from, feed.to)}</div><div class="feedsense"></div><div class="feedend"><p class="muted">${esc(t('feedEnd'))}</p>${feed.end?.() || ''}</div>
<div class="nextbar feedbar">${arrow('prev', 'back', icons.back)}<span class="feedcount"></span>${arrow('next', 'next', icons.next, 'primary')}</div>`
      : `<section class="panel empty"><h2>${esc(feed.emptyText())}</h2></section>`;
    if (!feed.list.length) return;
    paintEdges();
    paintBar();
    watch();
  };
  const show = (i) => {
    cardNode(i)?.scrollIntoView({ block: 'start' });
    hold();
  };
  const jump = (i) => {
    if (i < 0 || i >= feed.list.length) return;
    if (i < feed.from) prepend();
    if (i >= feed.to) append();
    setPos(i);
    show(i);
    App.$('.bigq', cardNode(i))?.focus({ preventScroll: true });
  };
  const toFirst = () => {
    setPos(0);
    resetWindow();
    paint();
    jump(0);
  };
  const track = () => {
    frame = 0;
    if (!feed || !App.$('.feed') || Math.abs(scrollY - feed.heldY) < 2) return;
    feed.heldY = NaN;
    const line = innerHeight * 0.35;
    const cards = App.$$('.feed > .qcard');
    const node = cards.find((c) => c.getBoundingClientRect().bottom > line) || cards.at(-1);
    setPos(+node.dataset.i);
  };

  const answer = (i, index) => {
    const q = feed.list[i];
    const card = cardOf(q);
    if (card.done || card.chosen.has(index)) return;
    setPos(i);
    if (index !== undefined) card.chosen.add(index);
    const incomplete = q.options.some((o, n) => o.ok && !card.chosen.has(n));
    const goesOn = q.kind === 'multi' && index !== undefined && q.options[index].ok && incomplete;
    if (!goesOn) close(q, card);
    const touched = () => (index === undefined ? cardNode(i) : App.$(`[data-choose="${index}"],[data-option="${index}"]`, cardNode(i)));
    steady(touched, () => {
      if (card.done) feed.onAnswer(q, card);
      cardNode(i).outerHTML = cardHtml(q, i);
      paintBar();
    });
    App.$(card.done ? '.verdict h2' : `[data-option="${index}"]`, cardNode(i))?.focus({ preventScroll: true });
  };

  addEventListener('scroll', () => (frame ||= requestAnimationFrame(track)), { passive: true });

  App.feed = {
    create: (options) => ({ cards: new Map(), pos: 0, fresh: true, ...options }),
    open(next) {
      feed = next;
      history.scrollRestoration = 'manual';
      if (feed.fresh) resetWindow();
      paint();
      const node = cardNode(feed.pos);
      if (!feed.fresh && feed.offset !== undefined && node) scrollBy(0, node.getBoundingClientRect().top - feed.offset);
      hold();
    },
    settle() {
      if (!feed?.fresh) return;
      feed.fresh = false;
      if (feed.pos) show(feed.pos);
      else hold();
    },
    close() {
      watcher?.disconnect();
      history.scrollRestoration = 'auto';
      if (feed) feed.offset = cardNode(feed.pos)?.getBoundingClientRect().top;
      feed = null;
    },
    sync() {
      if (!feed) return;
      const current = () => cardNode(feed.pos);
      for (let i = feed.from; i < feed.to; i++) {
        const q = feed.list[i];
        const card = cardOf(q);
        const saved = restored(q);
        if (saved === undefined || !cardNode(i)?.querySelector('[data-choose]')) continue;
        card.chosen = new Set([saved]);
        close(q, card);
        steady(current, () => (cardNode(i).outerHTML = cardHtml(q, i)));
      }
      paintBar();
    },
    click(target) {
      if (!feed) return false;
      const option = target.closest('[data-choose]');
      const button = target.closest('[data-feed]');
      const index = +target.closest('.qcard')?.dataset.i;
      const run = { stop: () => answer(index), prev: () => jump(feed.pos - 1), next: () => jump(feed.pos + 1), earlier: prepend, first: toFirst };
      if (option) answer(index, +option.dataset.choose);
      else if (button) run[button.dataset.feed]();
      else return false;
      return true;
    },
    key(e) {
      if (!feed?.list.length) return false;
      if (e.key === 'ArrowRight') jump(feed.pos + 1);
      else if (e.key === 'ArrowLeft') jump(feed.pos - 1);
      else if (/^[1-4]$/.test(e.key)) {
        const index = cardOf(feed.list[feed.pos]).order[e.key - 1];
        if (index === undefined) return false;
        answer(feed.pos, index);
        App.$(`[data-option="${index}"]`, cardNode(feed.pos))?.scrollIntoView({ block: 'nearest' });
        hold();
      } else return false;
      return true;
    },
  };
})();
