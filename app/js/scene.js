(() => {
  const App = window.App;
  const KINDS = {};
  let serial = 0;

  const parse = (text) =>
    (text || '')
      .split(';')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const [kind, col, row, state, ...rest] = part.split(/\s+/);
        const bits = kind === 'bits' ? rest.shift() || '' : '';
        return { kind, col: +col || 0, row: +row || 0, state: /^[nhgd]$/.test(state) ? state : 'n', bits, label: rest.join(' ') };
      });

  const parseWires = (text, count) =>
    (text || '')
      .trim()
      .split(/\s+/)
      .map((part) => part.match(/^(\d+)-(\d+)([a-z]?)$/))
      .filter((m) => m && +m[1] < count && +m[2] < count && m[1] !== m[2])
      .map((m) => ({ from: +m[1], to: +m[2], tone: m[3] === 'h' ? 'h' : m[3] === 'g' ? 'g' : 'n' }));

  const prism = (x, y, w, h, tone = '') => {
    const d = w / 2;
    return (
      `<g class="solid ${tone}"><path class="top" d="M${x} ${y - h - d}L${x + w} ${y - h}L${x} ${y - h + d}L${x - w} ${y - h}Z"/>` +
      `<path class="left" d="M${x - w} ${y - h}L${x} ${y - h + d}V${y + d}L${x - w} ${y}Z"/>` +
      `<path class="right" d="M${x + w} ${y - h}L${x} ${y - h + d}V${y + d}L${x + w} ${y}Z"/></g>`
    );
  };
  const figure = (x, y, tone) => `<g class="person ${tone}"><path d="M${x - 7} ${y}v-15a7 7 0 0 1 14 0v15a7 3 0 0 1-14 0z"/><circle cx="${x}" cy="${y - 28}" r="6.5"/></g>`;

  KINDS.srv = (x, y) =>
    prism(x, y + 8, 46, 42) +
    `<path class="line" d="M${x - 37} ${y - 18}l27 13.500M${x - 37} ${y - 6}l27 13.500"/><circle class="lamp" cx="${x + 34}" cy="${y - 14}" r="3"/><circle class="lamp" cx="${x + 25}" cy="${y - 9}" r="3"/>` +
    `<path class="line" d="M${x - 16} ${y - 34}l16-8 16 8-16 8z"/>`;
  KINDS.file = (x, y) =>
    prism(x, y + 10, 46, 8) +
    `<g class="solid sheet"><path class="top" d="M${x - 20} ${y - 38}h28l14 14v36h-42z"/><path class="fold" d="M${x + 8} ${y - 38}v14h14z"/></g><path class="line" d="M${x - 12} ${y - 14}h25M${x - 12} ${y - 6}h25M${x - 12} ${y + 2}h16"/>`;
  KINDS.log = (x, y) => prism(x, y + 14, 44, 10) + prism(x, y - 3, 44, 10) + prism(x, y - 20, 44, 10) + `<path class="line" d="M${x - 14} ${y - 30}l14 7 14-7"/>`;
  KINDS.db = (x, y) =>
    `<g class="solid"><path class="left" d="M${x - 38} ${y - 28}v40a38 16 0 0 0 76 0v-40z"/><path class="ring" d="M${x - 38} ${y - 14}a38 16 0 0 0 76 0M${x - 38} ${y}a38 16 0 0 0 76 0"/><ellipse class="top" cx="${x}" cy="${y - 28}" rx="38" ry="16"/></g>`;
  KINDS.user = (x, y) => prism(x, y + 12, 52, 7) + figure(x - 20, y + 4, 'a') + figure(x + 20, y + 4, 'c') + figure(x, y + 14, 'b');
  KINDS.gate = (x, y) =>
    prism(x, y + 10, 46, 9) + `<path class="shackle" d="M${x - 12} ${y - 18}v-10a12 12 0 0 1 24 0v10"/><g class="solid"><rect class="top" x="${x - 20}" y="${y - 20}" width="40" height="29" rx="6"/></g><path class="line" d="M${x} ${y - 9}v8"/>`;
  KINDS.tag = (x, y) =>
    prism(x, y + 10, 46, 7) + `<g class="solid sheet"><path class="top" d="M${x - 30} ${y - 26}h40l18 15-18 15h-40z"/></g><circle class="lamp" cx="${x + 13}" cy="${y - 11}" r="4"/><path class="line" d="M${x - 21} ${y - 15}h22M${x - 21} ${y - 7}h15"/>`;
  KINDS.bits = (x, y, node) => {
    const size = node.bits.length > 4 ? 17 : 23;
    const start = x - (node.bits.length * size) / 2;
    const cells = [...node.bits]
      .map((bit, i) => `<rect class="bit${bit === '1' ? ' on' : ''}" x="${start + i * size}" y="${y - 18}" width="${size}" height="32"/><text class="bitt${bit === '1' ? ' on' : ''}" x="${start + i * size + size / 2}" y="${y + 4}">${App.esc(bit)}</text>`)
      .join('');
    return `<rect class="bitbase" x="${start}" y="${y - 12}" width="${node.bits.length * size}" height="33" rx="3"/>${cells}`;
  };

  const wrap = (label, limit) => {
    if (label.includes('|')) return label.split('|');
    const lines = [];
    for (const word of label.split(' ').filter(Boolean)) {
      const last = lines[lines.length - 1];
      if (last !== undefined && (last + ' ' + word).length <= limit) lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    return lines;
  };

  const trim = (from, to, rx, ry) => {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    const ux = dx / length;
    const uy = dy / length;
    const reach = Math.min(length * 0.42, 1 / Math.hypot(ux / rx, uy / ry));
    return { x1: from.x + ux * reach, y1: from.y + uy * reach, x2: to.x - ux * reach, y2: to.y - uy * reach };
  };
  const blocked = (points, wire) => {
    const a = points[wire.from];
    const b = points[wire.to];
    const len2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1;
    return points.some((p, i) => {
      if (i === wire.from || i === wire.to) return false;
      const t = ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / len2;
      if (t < 0.1 || t > 0.9) return false;
      return Math.hypot(a.x + t * (b.x - a.x) - p.x, a.y + t * (b.y - a.y) - p.y) < 34;
    });
  };

  App.scene = (source, wireText, { compact = App.compact.matches } = {}) => {
    const nodes = parse(source);
    if (!nodes.length) return '';
    const uid = `sc${++serial}`;
    const place = compact ? (n) => ({ x: n.col * 152, y: n.row * 168 + n.col * 30 }) : (n) => ({ x: (n.col - n.row) * 172, y: (n.col + n.row) * 92 });
    const points = nodes.map(place);
    const font = compact ? 15 : 14;
    const charWidth = font * 0.6;
    const labels = nodes.map((n) => wrap(n.label, compact ? 14 : 22));
    const widths = labels.map((lines) => Math.max(0, ...lines.map((l) => l.length)) * charWidth + 20);
    const half = nodes.map((n, i) => Math.max(56, widths[i] / 2, n.bits.length * 9));
    const minX = Math.min(...points.map((p, i) => p.x - half[i])) - 14;
    const maxX = Math.max(...points.map((p, i) => p.x + half[i])) + 14;
    const minY = Math.min(...points.map((p) => p.y)) - 74;
    const maxY = Math.max(...points.map((p, i) => p.y + 38 + labels[i].length * (font + 4))) + 14;
    const width = maxX - minX;
    const height = maxY - minY;
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const animate = !App.reducedMotion.matches;

    const wires = parseWires(wireText, nodes.length)
      .map((wire, i) => {
        const line = trim(points[wire.from], points[wire.to], 62, 46);
        const length = Math.hypot(line.x2 - line.x1, line.y2 - line.y1) || 1;
        const nx = -(line.y2 - line.y1) / length;
        const ny = (line.x2 - line.x1) / length;
        const bend = blocked(points, wire) ? (ny > 0 ? -86 : 86) : 0;
        const mx = (line.x1 + line.x2) / 2 + nx * bend;
        const my = (line.y1 + line.y2) / 2 + ny * bend;
        const angle = (Math.atan2(line.y2 - my, line.x2 - mx) * 180) / Math.PI;
        const path = `M${line.x1.toFixed(1)} ${line.y1.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${line.x2.toFixed(1)} ${line.y2.toFixed(1)}`;
        const packet = animate
          ? `<circle class="packet" r="6"><animateMotion dur="2.4s" begin="${(i * 0.35).toFixed(2)}s" repeatCount="indefinite" path="${path}" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .6 1"/></circle>`
          : '';
        return `<g class="wire w-${wire.tone}"><path class="cable" d="${path}"/><path class="arrow" transform="translate(${line.x2.toFixed(1)} ${line.y2.toFixed(1)}) rotate(${angle.toFixed(1)})" d="M2 0L-10-5.500V5.500Z"/>${packet}</g>`;
      })
      .join('');

    const order = nodes.map((_, i) => i).sort((a, b) => points[a].y - points[b].y);
    const bodies = order
      .map((i) => {
        const n = nodes[i];
        const { x, y } = points[i];
        const shape = (KINDS[n.kind] || KINDS.srv)(x, y, n);
        return `<g class="node k-${/^\w+$/.test(n.kind) ? n.kind : 'srv'} s-${n.state}" style="animation-delay:${i * 70}ms"><ellipse class="shade" cx="${x}" cy="${y + 26}" rx="54" ry="20"/>${shape}</g>`;
      })
      .join('');
    const tags = nodes
      .map((n, i) => {
        if (!n.label) return '';
        const { x, y } = points[i];
        const lines = labels[i];
        const step = font + 4;
        const top = y + 38;
        return `<g class="label s-${n.state}"><rect class="under" x="${x - widths[i] / 2}" y="${top + 3}" width="${widths[i]}" height="${lines.length * step + 8}" rx="12"/><rect x="${x - widths[i] / 2}" y="${top}" width="${widths[i]}" height="${lines.length * step + 8}" rx="12"/>${lines
          .map((line, j) => `<text x="${x}" y="${top + font + 2 + j * step}" font-size="${font}">${App.esc(line)}</text>`)
          .join('')}</g>`;
      })
      .join('');
    const alt = nodes.map((n) => n.label).filter(Boolean).join(', ');
    return `<svg class="scene" viewBox="${minX} ${minY} ${width} ${height}" role="img" aria-label="${App.esc(App.t('sceneAlt', { nodes: alt }))}" preserveAspectRatio="xMidYMid meet">
<defs><pattern id="${uid}g" width="48" height="24" patternUnits="userSpaceOnUse"><path class="floor" d="M0 0L48 24M48 0L0 24"/></pattern>
<radialGradient id="${uid}f"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<mask id="${uid}m"><ellipse cx="${cx}" cy="${cy}" rx="${width * 0.72}" ry="${height * 0.62}" fill="url(#${uid}f)"/></mask></defs>
<rect x="${minX - width}" y="${minY - height}" width="${width * 3}" height="${height * 3}" fill="url(#${uid}g)" mask="url(#${uid}m)"/>${wires}${bodies}${tags}</svg>`;
  };

  let paused = false;
  App.stage = {
    html(source, wires, chips = '') {
      paused = false;
      const svg = App.scene(source, wires);
      const controls = App.reducedMotion.matches
        ? ''
        : `<div class="stagebtns"><button data-stage="replay">${App.icons.replay}<span>${App.t('replay')}</span></button><button data-stage="pause" aria-pressed="false">${App.icons.pause}<span>${App.t('pause')}</span></button></div>`;
      const legend = `<div class="legend"><span><i class="d-h"></i>${App.t('legendHot')}</span><span><i class="d-g"></i>${App.t('legendGood')}</span><span><i class="d-n"></i>${App.t('legendPlain')}</span><span><i class="d-d"></i>${App.t('legendGone')}</span></div>`;
      return `<section class="panel stage" data-scene="${App.esc(source || '')}" data-wires="${App.esc(wires || '')}"><div class="hud">${chips}</div>${controls}<div class="canvas">${svg}</div>${legend}</section>`;
    },
    replay() {
      const stage = App.$('.stage');
      if (!stage) return;
      App.$('.canvas', stage).innerHTML = App.scene(stage.dataset.scene, stage.dataset.wires);
      paused = false;
      this.sync();
    },
    toggle() {
      const svg = App.$('.stage svg.scene');
      if (!svg) return;
      paused = !paused;
      paused ? svg.pauseAnimations() : svg.unpauseAnimations();
      this.sync();
    },
    sync() {
      const button = App.$('[data-stage="pause"]');
      if (!button) return;
      button.setAttribute('aria-pressed', paused);
      button.innerHTML = `${paused ? App.icons.play : App.icons.pause}<span>${App.t(paused ? 'resume' : 'pause')}</span>`;
    },
  };
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-stage]');
    if (button) button.dataset.stage === 'replay' ? App.stage.replay() : App.stage.toggle();
  });
  const redraw = () => App.$('.stage') && App.stage.replay();
  App.compact.addEventListener('change', redraw);
  App.reducedMotion.addEventListener('change', () => App.render?.());
  App.hud = (label, value, tone = '') => `<div class="hudchip ${tone}"><small>${App.esc(label)}</small><b>${App.esc(value)}</b></div>`;
})();
