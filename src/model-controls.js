// The native per-session directory owns the catalog and durable selection.
const MODEL_DICTIONARIES = {
  zh: { 'models.title':'模型与思考', 'models.model':'模型选择', 'models.effort':'思考强度', 'models.search':'搜索已配置模型',
    'models.default':'Default', 'models.choose':'选择模型', 'models.loading':'正在加载模型…', 'models.empty':'没有匹配的模型',
    'models.none':'当前模型未提供推理等级。', 'models.unavailable':'当前保存的等级已不可用，请选择一个支持的等级。',
    'models.partial':'部分提供方加载失败，已加载的模型仍可选择。', 'models.close':'关闭模型选择', 'models.retry':'重试',
    'models.saving':'正在保存选择…', 'models.next':'应用于下一条消息', 'models.snap':'拖动会吸附到最近一格 · ←→ 调整', 'models.inUse':'会话正由其他连接使用，请稍后重试。',
    'term.session':'本次会话中', 'term.deployed':'模型已部署', 'term.deploy':'部署', 'term.stow':'收起' },
  en: { 'models.title':'Model & reasoning', 'models.model':'Model', 'models.effort':'Reasoning effort', 'models.search':'Search configured models',
    'models.default':'Default', 'models.choose':'Select model', 'models.loading':'Loading models…', 'models.empty':'No matching models',
    'models.none':'This model provides no reasoning levels.', 'models.unavailable':'The saved level is unavailable. Choose a supported level.',
    'models.partial':'Some providers failed to load. Loaded models remain available.', 'models.close':'Close model selection', 'models.retry':'Retry',
    'models.saving':'Saving selection…', 'models.next':'Applies to the next message', 'models.snap':'Snaps to the nearest level · ←→ to adjust', 'models.inUse':'This session is in use by another connection. Try again later.',
    'term.session':'In this session', 'term.deployed':'Model deployed', 'term.deploy':'Deploy', 'term.stow':'Stow' }
};

// Stable hue per provider: the left stripe groups providers without adding a header row.
function providerHue(value) {
  let hash = 0;
  for (const ch of String(value ?? '')) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return hash;
}
function modelControlSnapshot(state, defaultLabel = 'Default') {
  const current = state.current;
  const group = state.groups.find(item => item.id === current?.provider);
  const model = group?.models.find(item => item.id === current?.model);
  const reasoning = model?.reasoning;
  const effort = current?.reasoningEffort ?? reasoning?.defaultEffort;
  const levels = reasoning ? [
    ...(reasoning.defaultEffort === undefined ? [{ id: undefined, name: defaultLabel }] : []),
    ...reasoning.efforts
  ] : [];
  return { group, model, effort, levels, index: levels.findIndex(level => level.id === effort),
    modelLabel: model?.name ?? (current ? `${current.provider}/${current.model}` : ''),
    effortLabel: levels.find(level => level.id === effort)?.name ?? state.retainedEffort ?? effort,
    max: typeof effort === 'string' && effort.toLowerCase() === 'max' };
}

function effortSelection(current, level) {
  if (!current || !level) return;
  return { provider: current.provider, model: current.model,
    ...(level.id === undefined ? {} : { reasoningEffort: level.id }) };
}

function modelPopoverPlacement(anchor, panel, viewport, inset = 12) {
  const margin = 12, gap = 8;
  const width = Math.min(520, viewport.width - margin * 2);
  const above = Math.max(0, anchor.top - inset - gap);
  const below = Math.max(0, viewport.height - anchor.bottom - margin - gap);
  const useAbove = above >= Math.min(panel.height, 320) || above >= below;
  const maxHeight = Math.max(80, useAbove ? above : below);
  const height = Math.min(panel.height, maxHeight);
  return { width, maxHeight, left: Math.max(margin, Math.min(anchor.right - width, viewport.width - width - margin)),
    top: useAbove ? Math.max(inset, anchor.top - gap - height) : anchor.bottom + gap };
}

function ModelGlyph({ kind = 'model' }) {
  if (kind === 'effort') return h('span', { className: 'acid-reason-bars', 'aria-hidden': true }, ...[0,1,2].map(i => h('i', { key: i })));
  return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, 'aria-hidden': true },
    h('path', { d: kind === 'chevron' ? 'M4 6l4 4 4-4' : 'M8 1l6 3.5v7L8 15l-6-3.5v-7L8 1Zm0 7L2 4.5M8 8l6-3.5M8 8v7' }));
}

/* ───────── Reasoning effort as rampancy ─────────
   More effort = closer to rampancy: Off DORMANT · Low STABLE · High METASTABLE · Max RAMPANT.
   The panel is a dot LED number, a state word and a strip of poster modules (solid, hatch, code,
   label, white, dots) that light up with effort. One accent colour; black, white and grey carry the
   tension. Above Off the panel never settles: every 55 ms frame (held one to four frames, shorter at
   higher tiers) is a fresh break at the tier's strength, and every landing kicks a harder run. A break tears
   modules, the number, the word and whole rows sideways, inverts and scrambles labels, swaps
   segments, drags the temperature bar, runs a crush band and jumps the window. The conversation's
   "+" grid answers: crosses near the panel take the accent, a ring runs out on every landing, Max
   turns them into ✕ from the panel outward, and each break tears grid rows and drops glyphs.
   Everything lives only while the popover is open. Quiet keeps the lit grid and the landing ring
   and drops the breaks and the Max moment; off (or reduced motion) draws nothing that moves. */
const RC_STATES = { off: ['DORMANT', 0], none: ['DORMANT', 0], minimal: ['STABLE', .6], low: ['STABLE', 1], medium: ['STABLE+', 1.5], high: ['METASTABLE', 2], xhigh: ['METASTABLE+', 2.5], max: ['RAMPANT', 3] };
const rcState = level => RC_STATES[String(level?.id ?? '').toLowerCase()] ?? ['ONLINE', 1];
const rcClamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const RC_GLYPHS = 'ABCDEFGHJKLMNPRSTVWXZ';
const RC_SCRAMBLE = 'ABCDEFGHJKLMNPRSTVWXZ0123456789#/';
function rcRampancy(levels, v) {
  if (!levels?.length) return 0;
  const lo = Math.floor(rcClamp(v, 0, levels.length - 1)), hi = Math.min(levels.length - 1, lo + 1), k = v - lo;
  return rcState(levels[lo])[1] * (1 - k) + rcState(levels[hi])[1] * k;
}
// Four tiers drive every visual: 0 dormant, 1 stable, 2 metastable, 3 rampant.
function rcTier(level) { const r = rcState(level)[1]; return r >= 2.75 ? 3 : r >= 1.75 ? 2 : r >= .5 ? 1 : 0; }
const RC_HEX = ['0x0000 · IDLE', '0x2A1F · NOMINAL', '0x7C3E · OVERDRIVE', '0xFFFF · UNBOUND'];
// [width weight, height px, fill, tier that lights it, label]
const RC_MODULES = [[40, 56, 'solid', 1, '01'], [16, 56, 'hatch', 2, ''], [56, 40, 'label', 1, 'A7'], [24, 56, 'code', 3, ''], [8, 24, 'solid', 2, ''],
  [48, 56, 'white', 2, 'RMP'], [32, 48, 'dots', 3, ''], [72, 56, 'solid', 1, 'DSH'], [24, 32, 'label', 3, '7G'], [16, 56, 'hatch', 1, '']];
// How hard each tier breaks: modules hit, tear distance, and the odds of every other effect.
const RC_BREAK = [null,
  { k: [1, 1], dx: [2, 4], inv: .5, scr: .3, swap: 0, smear: 0, crush: 0, jump: 0, rows: [0, 1], rdx: [3, 6], el: .12, gly: .012, blk: .006, grows: [0, 1], gdx: [4, 10] },
  { k: [2, 3], dx: [4, 12], inv: .3, scr: .5, swap: .1, smear: .12, crush: .3, jump: .1, rows: [1, 2], rdx: [4, 14], el: .25, gly: .035, blk: .015, grows: [1, 3], gdx: [8, 28] },
  { k: [4, 7], dx: [6, 24], inv: .4, scr: .8, swap: .2, smear: .25, crush: .7, jump: .35, rows: [2, 4], rdx: [8, 32], el: .45, gly: .07, blk: .03, grows: [2, 5], gdx: [14, 56] }];
const RC_HOLD = [null, [1, 3], [0, 2], [0, 1]], RC_KICK = [3, 3, 6, 10];
const rcInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const rcSign = () => Math.random() < .5 ? -1 : 1;
const rcShuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
function rcScramble(text, ratio) {
  return [...String(text)].map(ch => ch === ' ' || ch === '·' || Math.random() > ratio ? ch : RC_SCRAMBLE[Math.random() * RC_SCRAMBLE.length | 0]).join('');
}

function createReasonCore(surface, initial) {
  let levels = initial.levels, motion = initial.motion, shown = -1, tier = 0, disposed = false;
  let left = 0, hold = 0, breakTier = 1, ticker = 0, gridBreak = null, ringAt = -1e9, spreadAt = -1e9, frame = 0;
  const trigger = initial.trigger, popover = surface.closest('.acid-model-popover'), scope = popover ?? surface;
  const q = selector => surface.querySelector(selector);
  const led = q('.acid-core-led'), word = q('.acid-core-word'), crush = q('.acid-gl-crush'), temp = q('.acid-core-temp i'), segs = q('.acid-core-segs');
  const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const full = () => motion === 'full' && !reduced(), live = () => motion !== 'off' && !reduced();
  // Two getComputedStyle reads per grid frame force a whole-document recalc; the palette only moves
  // when the theme does, so read it once and invalidate on configure/start.
  let paletteCache = null;
  const palette = () => {
    if (!paletteCache) {
      const s = getComputedStyle(document.documentElement);
      paletteCache = { tone: getComputedStyle(surface).getPropertyValue('--acid-accent-display').trim() || '#C6F500',
        light: s.getPropertyValue('--acid-fx-light').trim() || '#ECECE8', grey: s.getPropertyValue('--acid-fx-grey').trim() || '#5A5E5E',
        day: document.documentElement.dataset.industrialMode === 'day' };
    }
    return paletteCache;
  };
  const tone = () => palette().tone;
  // Day mode (PAPER) prints the grid in ink: the theme says which colour stands for "light".
  const ink = () => palette();
  const timers = new Set(), later = (ms, fn) => { const id = setTimeout(() => { timers.delete(id); if (!disposed) fn(); }, ms); timers.add(id); };
  const animations = new Set(), play = (node, frames, options) => { if (!node?.animate) return null; const a = node.animate(frames, options); animations.add(a); a.finished.then(() => animations.delete(a), () => animations.delete(a)); return a; };

  // The number and the word are drawn three times so a break can cut them into slices.
  const copies = el => { if (!el) return []; el.textContent = ''; return [0, 1, 2].map(() => el.appendChild(document.createElement('b'))); };
  const ledCopies = copies(led), wordCopies = copies(word);
  let ledText = '', wordText = '';
  const write = (list, text) => { for (const b of list) b.textContent = text; };

  /* Window layer: the Max moment (flash, tears, hazard frame, stamp), outside the popover. */
  const fx = document.createElement('div'); fx.className = 'acid-rc-window'; fx.setAttribute('aria-hidden', 'true'); fx.dataset.acidMotionOwned = '';
  fx.innerHTML = '<i class="acid-rc-flash"></i><i class="acid-rc-tear"></i><i class="acid-rc-tear"></i><i class="acid-rc-tear"></i><i class="acid-rc-tear" data-accent></i><i class="acid-rc-frame"></i><b class="acid-rc-stamp">RAMPANT</b>';
  document.body.append(fx);
  const flash = fx.querySelector('.acid-rc-flash'), tears = [...fx.querySelectorAll('.acid-rc-tear')], frameEl = fx.querySelector('.acid-rc-frame'), stamp = fx.querySelector('.acid-rc-stamp');

  /* The conversation's "+" grid, redrawn in the same places (56 px cells, centres at 20 + 56n). */
  const root = document.documentElement.dataset.acidChrome === 'marathon' ? document.querySelector('[data-phase]:has([data-composer-card])') : null;
  const grid = document.createElement('canvas'); grid.className = 'acid-rc-grid'; grid.setAttribute('aria-hidden', 'true'); grid.dataset.acidMotionOwned = '';
  const gctx = grid.getContext('2d');
  function mountGrid() { if (!root || !live() || grid.isConnected) return; root.dataset.acidRcGrid = ''; root.prepend(grid); }
  function unmountGrid() { grid.remove(); if (root) delete root.dataset.acidRcGrid; }
  let GW = 0, GH = 0, rootRect = null;
  const rootBox = () => (rootRect ??= root.getBoundingClientRect());
  function size() {
    // The grid is a faint cross-hatch; 1x is visually indistinguishable and halves the fill cost on HiDPI.
    const dpr = 1;
    if (root) { const r = root.getBoundingClientRect(); GW = r.width; GH = r.height; grid.width = Math.max(1, GW * dpr); grid.height = Math.max(1, GH * dpr); gctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    if (segs) { const r = segs.getBoundingClientRect(), n = Math.max(1, levels.length); segs.style.setProperty('--acid-core-thumb', `${Math.max(16, r.width / n)}px`); }
    redraw();
  }
  const resize = new ResizeObserver(size); if (root) resize.observe(root); if (popover) resize.observe(popover); if (segs) resize.observe(segs);
  const onScroll = () => { rootRect = null; redraw(); };
  addEventListener('resize', size); addEventListener('scroll', onScroll, true);
  const panelCentre = () => { const r = popover?.getBoundingClientRect() ?? surface.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  function drawGrid(now) {
    if (!grid.isConnected || !GW) return false;
    gctx.clearRect(0, 0, GW, GH);
    const rb = rootBox(), [px, py] = panelCentre(), cx = px - rb.left - root.clientLeft, cy = py - rb.top - root.clientTop, c = tone(), fx = ink();
    const lit = [0, 360, 520, 820][tier], base = [.06, .09, .1, .16][tier] * (fx.day ? 2 : 1);
    const age = now - ringAt, ringR = age * .95, ring = live() && age < 950;
    const spread = tier === 3 ? (now - spreadAt) * 1.1 : -1, far = Math.hypot(GW, GH);
    gctx.lineWidth = 1; gctx.font = "12px 'Acid Cipher'";
    for (let j = 0, y = 20.5; y < GH + 56; j++, y += 56) {
      const dx = gridBreak?.rows.get(j) ?? 0;
      for (let i = 0, x = 20; x < GW + 56; i++, x += 56) {
        const d = Math.hypot(x - cx, y - cy), key = j * 4096 + i, X = x + dx;
        let col = fx.light, a = base;
        if (lit && d < lit) { col = c; a = .3 + .6 * Math.min(1, (1 - d / lit) * 1.6); }
        if (ring && Math.abs(d - ringR) < 34) { col = tier ? fx.light : fx.grey; a = Math.max(.15, 1 - age / 1100); }
        if (gridBreak?.glyphs.has(key)) { gctx.globalAlpha = Math.max(a, .7); gctx.fillStyle = tier === 3 ? c : fx.light; gctx.fillText(gridBreak.glyphs.get(key), X - 4, y + 4); continue; }
        if (gridBreak?.blocks.has(key)) { gctx.globalAlpha = .9; gctx.fillStyle = gridBreak.blocks.get(key) ? c : fx.light; gctx.fillRect(X - 4, y - 4.5, 8, 8); continue; }
        gctx.globalAlpha = a; gctx.strokeStyle = col; gctx.beginPath();
        if (d < spread) { gctx.moveTo(X - 4.5, y - 4.5); gctx.lineTo(X + 4.5, y + 4.5); gctx.moveTo(X + 4.5, y - 4.5); gctx.lineTo(X - 4.5, y + 4.5); }
        else { gctx.moveTo(X - 6, y); gctx.lineTo(X + 6, y); gctx.moveTo(X, y - 6); gctx.lineTo(X, y + 6); }
        gctx.stroke();
      }
    }
    gctx.globalAlpha = 1;
    return ring || (spread >= 0 && spread < far);
  }
  let lastPaint = 0;
  function paint(stamp) { frame = 0; if (disposed) return; const now = stamp ?? performance.now();
    if (now - lastPaint < 33) { frame = requestAnimationFrame(paint); return; }
    lastPaint = now; if (drawGrid(now)) frame = requestAnimationFrame(paint); }
  function redraw() { if (!disposed && !frame && grid.isConnected) frame = requestAnimationFrame(paint); }

  /* Breaks. Each frame starts from a clean panel and picks fresh damage. */
  const mods = () => [...surface.querySelectorAll('.acid-core-mod')];
  const texts = () => [...scope.querySelectorAll('[data-gl-text]'), ...(trigger?.isConnected ? trigger.querySelectorAll('[data-gl-text]') : [])];
  const VARS = ['--gx', '--mx', '--sx', '--c1', '--c2', '--d2', '--d3', '--ca', '--cb', '--lsx', '--jx', '--jy'];
  function clean() {
    for (const el of [...scope.querySelectorAll('[data-gl-hit],[data-gl-inv],[data-gl-scr],[data-gl-cut],[data-gl-smear],[data-gl-moved]'), trigger, led, word]) {
      if (!el) continue;
      for (const name of ['glHit', 'glInv', 'glScr', 'glCut', 'glSmear', 'glMoved']) delete el.dataset[name];
      el.removeAttribute('data-scr');
      for (const name of VARS) el.style.removeProperty(name);
    }
    for (const el of texts()) { el.removeAttribute('data-scr'); delete el.dataset.glInv; }
    popover?.style.removeProperty('--jx'); popover?.style.removeProperty('--jy');
    if (crush) crush.hidden = true;
    write(ledCopies, ledText); write(wordCopies, wordText);
    if (gridBreak) { gridBreak = null; redraw(); }
  }
  const mark = (el, name, vars = {}) => { el.dataset[name] = ''; for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v); };
  const slice = (el, P) => { const a = rcInt(15, 55), b = Math.min(90, a + rcInt(12, 30)), d = rcSign() * rcInt(P.dx[0], P.dx[1]);
    mark(el, 'glCut', { '--ca': `${a}%`, '--cb': `${b}%`, [Math.random() < .5 ? '--d2' : '--d3']: `${d}px` }); };
  function shatter(T) {
    clean();
    const P = RC_BREAK[T], R = Math.random, list = mods();
    for (const [i, el] of rcShuffle(list.map((el, i) => [i, el])).slice(0, rcInt(P.k[0], P.k[1]))) {
      const h = el.offsetHeight;
      if (h >= 16 && R() < .8) { const a = 4 * rcInt(1, Math.max(1, Math.floor(h / 4) - 3)), b = Math.min(h - 4, a + 4 * rcInt(1, 3)), d = rcSign() * rcInt(P.dx[0], P.dx[1]);
        mark(el, 'glCut', { '--c1': `${a}px`, '--c2': `${b}px`, '--d2': `${d}px`, '--d3': R() < .5 ? '0px' : `${Math.round(d / 2)}px` }); }
      if (R() < P.inv) mark(el, 'glInv');
      if (R() < P.swap) { const nb = list[i + 1] ?? list[i - 1]; if (nb) mark(el, 'glMoved', { '--mx': `${(list[i + 1] ? 1 : -1) * (nb.offsetWidth + 4)}px` }); }
      if (R() < P.smear) mark(el, 'glMoved', { '--sx': (1.4 + R() * .8).toFixed(2) });
      const label = el.querySelector('[data-gl-text]'); if (label && R() < P.scr) label.dataset.scr = rcScramble(label.textContent, 1);
    }
    for (const el of rcShuffle([...scope.querySelectorAll('[data-gl-row]')]).slice(0, rcInt(P.rows[0], P.rows[1]))) mark(el, 'glHit', { '--gx': `${rcSign() * rcInt(P.rdx[0], P.rdx[1])}px` });
    for (const el of texts()) {
      if (el.closest('.acid-core-mod')) continue;
      if (R() < P.el * P.scr * 1.4) el.dataset.scr = rcScramble(el.textContent, T === 3 ? .6 : .45);
      if (R() < P.el * P.inv * 1.2) el.dataset.glInv = '';
    }
    if (led && R() < P.el) slice(led, P);
    if (word && R() < P.el) slice(word, P);
    if (R() < P.el * P.scr * 1.4) write(ledCopies, rcScramble(ledText, .5));
    if (R() < P.el * P.scr * 1.4) write(wordCopies, rcScramble(wordText, T === 3 ? .6 : .45));
    if (led && R() < P.smear) mark(led, 'glSmear', { '--lsx': (1.2 + R() * .4).toFixed(2) });
    if (temp && R() < P.smear * 1.5) mark(temp, 'glSmear');
    const segList = segs ? [...segs.querySelectorAll('.acid-core-seg')] : [];
    if (segList.length > 1 && R() < P.swap) { const i = rcInt(0, segList.length - 2), step = segList[1].offsetLeft - segList[0].offsetLeft;
      mark(segList[i], 'glMoved', { '--mx': `${step}px` }); mark(segList[i + 1], 'glMoved', { '--mx': `${-step}px` }); }
    if (segs && R() < P.inv * .5) segs.querySelector('.acid-core-seg[data-on]')?.setAttribute('data-gl-inv', '');
    if (crush && R() < P.crush) { const h = surface.offsetHeight; crush.hidden = false; crush.style.top = `${4 * rcInt(0, Math.max(1, Math.floor(h / 4) - 3))}px`;
      crush.style.height = `${[4, 8, 12][rcInt(0, 2)]}px`; if (T === 3 && R() < .35) crush.dataset.accent = ''; else delete crush.dataset.accent; }
    if (popover && R() < P.jump) { popover.style.setProperty('--jx', `${rcSign() * 4 * rcInt(1, 2)}px`); popover.style.setProperty('--jy', R() < .5 ? '0px' : `${rcSign() * 4}px`); }
    if (grid.isConnected) {
      const cols = Math.ceil(GW / 56) + 1, rows = Math.ceil(GH / 56) + 1, gb = { rows: new Map(), glyphs: new Map(), blocks: new Map() };
      for (const j of rcShuffle([...Array(rows).keys()]).slice(0, rcInt(P.grows[0], P.grows[1]))) gb.rows.set(j, rcSign() * rcInt(P.gdx[0], P.gdx[1]));
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const r = R(); if (r < P.gly) gb.glyphs.set(j * 4096 + i, RC_GLYPHS[R() * 21 | 0]); else if (r < P.gly + P.blk) gb.blocks.set(j * 4096 + i, R() < .5); }
      gridBreak = gb; redraw();
    }
  }
  function tick() {
    if (disposed) return;
    if (left > 0) { left--; shatter(breakTier); return; }
    if (!full() || !tier) { clearInterval(ticker); ticker = 0; clean(); return; }
    if (hold > 0) { hold--; return; }
    shatter(tier); hold = rcInt(...RC_HOLD[tier]);
  }
  function burst(T, frames) { if (!full() || frames <= 0) return; left = frames; hold = 0; breakTier = Math.max(1, T); if (!ticker) { tick(); ticker = setInterval(tick, 55); } }
  function schedule() { if (!full() || !tier || ticker) return; tick(); ticker = setInterval(tick, 55); }

  /* Readouts. */
  function flip(text) {
    ledText = text;
    if (!live()) { write(ledCopies, text); return; }
    [0, 1, 2].forEach(k => later(k * 45, () => write(ledCopies, [...text].map(() => '0123456789'[Math.random() * 10 | 0]).join(''))));
    later(140, () => write(ledCopies, ledText));
  }
  function decode(text) {
    wordText = text;
    if (!live()) { write(wordCopies, text); return; }
    for (let f = 1; f <= 9; f++) later(f * 40, () => { const k = Math.floor(f / 9 * text.length); write(wordCopies, f === 9 ? wordText : [...text].map((c, n) => n < k ? c : RC_GLYPHS[Math.random() * 21 | 0]).join('')); });
  }
  function rampant(on) {
    for (const el of [popover, surface]) if (el) { if (on) el.dataset.acidRampant = ''; else delete el.dataset.acidRampant; }
  }
  // Entering Max: the window flashes twice, black bands tear across, the hazard frame and the stamp.
  function detonate() {
    if (!full()) return;
    play(flash, [{ opacity: 0 }, { opacity: .9, offset: .04 }, { opacity: 0, offset: .09 }, { opacity: .55, offset: .13 }, { opacity: 0, offset: .18 }, { opacity: 0 }], { duration: 1100 });
    tears.forEach((el, i) => play(el, [{ transform: 'translateX(-105%)' }, { transform: 'translateX(105%)' }], { duration: 320, delay: [60, 140, 100, 200][i], easing: 'steps(6,end)', fill: 'both' }));
    play(frameEl, [{ opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .7 }, { opacity: 0, offset: .74 }, { opacity: 1, offset: .78 }, { opacity: 0 }], { duration: 1100, easing: 'steps(1,end)' });
    play(stamp, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(1.9)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(.94)', offset: .1 }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .16 }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .72 }, { opacity: 0, offset: .76 }, { opacity: 1, offset: .79 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1)' }], { duration: 1100, easing: 'steps(12,end)' });
    if (popover) play(popover, [{ transform: 'none' }, { transform: 'translate(-6px,2px)' }, { transform: 'translate(7px,-3px)' }, { transform: 'translate(-4px,0)' }, { transform: 'translate(5px,3px)' }, { transform: 'none' }], { duration: 450, easing: 'steps(5,end)', composite: 'add' });
  }
  function land(index, { quiet = false } = {}) {
    if (disposed || !levels[index] || index === shown) return;
    const was = tier; shown = index; const level = levels[index], [state] = rcState(level), id = String(level.id ?? '').toLowerCase();
    tier = rcTier(level); surface.dataset.level = id || 'default';
    if (quiet) { ledText = String(index + 1).padStart(2, '0'); wordText = state; write(ledCopies, ledText); write(wordCopies, wordText); }
    else { flip(String(index + 1).padStart(2, '0')); decode(state); }
    rampant(tier === 3);
    if (tier === 3 && (quiet || was === 3)) spreadAt = Math.min(spreadAt, -1e9);
    if (!quiet) { ringAt = performance.now(); if (tier === 3 && was !== 3) { spreadAt = ringAt; detonate(); } burst(tier, RC_KICK[tier]); }
    schedule(); redraw();
  }
  function setValue() {}
  function start() { if (live()) { mountGrid(); size(); } else { unmountGrid(); clean(); } schedule(); }
  function configure(next) {
    const motionChanged = next.motion !== motion; levels = next.levels ?? levels; motion = next.motion ?? motion;
    if (motionChanged) { clearInterval(ticker); ticker = 0; left = 0; clean(); start(); }
  }
  function dispose() {
    disposed = true; cancelAnimationFrame(frame); clearInterval(ticker);
    for (const id of timers) clearTimeout(id); for (const a of animations) a.cancel();
    resize.disconnect(); removeEventListener('resize', size); removeEventListener('scroll', onScroll, true);
    clean(); unmountGrid(); fx.remove(); rampant(false);
  }
  start();
  return { setValue, land, configure, dispose };
}

function ReasonCore({ motion, levels, value, landed, coreRef, triggerRef }) {
  const owner = React.useRef(null);
  const signature = JSON.stringify(levels?.map(level => [level.id, level.name]) ?? []);
  React.useLayoutEffect(() => {
    const surface = owner.current?.parentElement; if (!surface) return;
    const core = createReasonCore(surface, { levels, motion, value, trigger: triggerRef?.current });
    coreRef.current = core; core.land(Math.max(0, landed), { quiet: true });
    return () => { core.dispose(); if (coreRef.current === core) coreRef.current = null; };
  }, [signature]);
  React.useLayoutEffect(() => { coreRef.current?.configure({ levels, motion }); }, [motion, signature]);
  return h('span', { ref: owner, className: 'acid-rc-owner', 'aria-hidden': true });
}

// Scrambled text is drawn over the real label (data-scr), so React keeps owning the text node.
const glText = (text, props = {}) => h('span', { ...props, 'data-gl-text': '' }, h('span', { className: 'acid-gl-t' }, text));

function CoreBlock({ levels, shownIndex, nearest, landed, motion, coreRef, triggerRef, rangeRef, rangeProps, label }) {
  const level = levels[nearest], tier = rcTier(level), n = levels.length;
  return h('div', { className: 'acid-core', 'data-tier': String(tier), style: { '--acid-core-n': n, '--acid-core-step': `${n > 1 ? 30 / (n - 1) : 0}px` } },
    h(ReasonCore, { motion, levels, value: shownIndex, landed, coreRef, triggerRef }),
    h('i', { className: 'acid-core-stripe', 'aria-hidden': true }),
    h('div', { className: 'acid-core-hud', 'data-gl-row': '', 'aria-hidden': true },
      h('span', { className: 'acid-core-led' }),
      h('div', { className: 'acid-core-state' },
        glText('CORE STATE', { className: 'acid-core-caption' }),
        h('span', { className: 'acid-core-word' }),
        h('span', { className: 'acid-core-temp' }, glText('TEMP', { className: 'acid-core-caption' }),
          h('i', null, h('em', { style: { width: `${rcRampancy(levels, shownIndex) / 3 * 100}%` } }))))),
    h('div', { className: 'acid-core-strip', 'data-gl-row': '', 'aria-hidden': true },
      ...RC_MODULES.map(([w, ht, type, on, text], i) => h('span', { key: i, className: 'acid-core-mod', 'data-type': type, 'data-on': tier >= on ? '' : undefined,
        style: { '--w': w, '--h': `${ht}px` } }, h('i'), h('i'), h('i'), text ? glText(text, { className: 'acid-core-mod-label' }) : null))),
    h('div', { className: 'acid-core-hex', 'data-gl-row': '', 'aria-hidden': true }, glText('CORE/LOAD'), glText(RC_HEX[tier])),
    h('div', { className: 'acid-core-segs', 'data-gl-row': '' },
      ...levels.map((item, i) => h('span', { key: item.id ?? 'default', className: 'acid-core-seg', 'aria-hidden': true, style: { '--i': i },
        'data-on': i === nearest ? '' : undefined, 'data-under': i < nearest ? '' : undefined },
        glText(item.name, { className: 'acid-core-seg-name' }), glText(rcState(item)[0], { className: 'acid-core-seg-state' }))),
      h('input', { ref: rangeRef, ...rangeProps })),
    h('output', { className: 'acid-core-sr', htmlFor: rangeProps.id, 'aria-live': 'polite' }, label),
    h('i', { className: 'acid-gl-crush', 'aria-hidden': true, hidden: true }));
}

// The panel is a field terminal held up in front of you: a screen plate over a keypad plate. The screen shows what
// is loaded (the dial fills with the effort, the card names the model); every reasoning level is a key with a shape
// of its own, and the lit key is the one in use. The higher the effort, the less steady the screen.
const TERM_SHAPES = ['pill', 'tilt', 'twin', 'block', 'kite', 'wide'];
// Sounds go out as a window event; the skin's sound bank (client.js) plays them if sound is on.
function termCue(name, variation) { try { window.dispatchEvent?.(new CustomEvent('acid-sound', { detail: { name, variation } })); } catch { /* No events outside a page. */ } }
// The dial: a quarter at the lowest level, a full disc at the highest.
function termPie(amount) {
  const f = .25 + .75 * Math.max(0, Math.min(1, Number(amount) || 0));
  if (f > .999) return 'M50 10A40 40 0 1 1 49.99 10Z';
  const a = -Math.PI / 2 + f * Math.PI * 2, x = (50 + 40 * Math.cos(a)).toFixed(2), y = (50 + 40 * Math.sin(a)).toFixed(2);
  return `M50 50L50 10A40 40 0 ${f > .5 ? 1 : 0} 1 ${x} ${y}Z`;
}
const termStar = className => h('svg', { className, viewBox: '0 0 24 24', 'aria-hidden': true },
  h('path', { d: 'M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4 }));
function TerminalBlock({ levels, nearest, landed, amount, modelName, provider, motion, rangeRef, rangeProps, label, disabled, onPick, t }) {
  const n = levels.length, level = levels[nearest], tier = level ? rcTier(level) : 0, word = level ? rcState(level)[0] : 'IDLE';
  const pick = i => { if (disabled || i === nearest) return; termCue('blip', n > 1 ? i / (n - 1) : 0); onPick(i); };
  const keyDown = event => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const to = event.key === 'Home' ? 0 : event.key === 'End' ? n - 1 : step === undefined ? null : Math.max(0, Math.min(n - 1, nearest + step));
    if (to === null) return;
    event.preventDefault(); event.stopPropagation(); pick(to);
    event.currentTarget.querySelectorAll?.('[role=radio]')[to]?.focus();
  };
  return h('div', { className: 'acid-term', 'data-tier': String(tier), 'data-energy-motion': motion, style: { '--term-n': Math.max(1, n) } },
    h('div', { className: 'acid-term-screen', 'aria-hidden': true },
      h('div', { className: 'acid-term-dial' },
        h('svg', { viewBox: '0 0 100 100' }, h('path', { className: 'acid-term-pie', d: termPie(amount) }), h('line', { className: 'acid-term-slash', x1: 6, y1: 22, x2: 94, y2: 78 })),
        h('span', { className: 'acid-term-dial-code' }, `${String(Math.max(0, nearest) + 1).padStart(2, '0')}/${String(Math.max(1, n)).padStart(2, '0')}`)),
      h('div', { className: 'acid-term-card' },
        h('small', null, 'LOADED'), h('strong', null, modelName), provider ? h('span', null, provider) : null,
        termStar('acid-term-star'), h('em', null, word))),
    h('div', { className: 'acid-term-pad' },
      n ? h('div', { className: 'acid-term-keys', role: 'radiogroup', 'aria-label': t('models.effort'), onKeyDown: keyDown },
        ...levels.map((item, i) => h('button', { key: item.id ?? 'default', type: 'button', role: 'radio', className: 'acid-term-key',
          'aria-checked': i === nearest, tabIndex: i === nearest ? 0 : -1, disabled, 'data-shape': TERM_SHAPES[i % TERM_SHAPES.length],
          'data-on': i === nearest ? '' : undefined, 'data-landed': i === landed ? '' : undefined, style: { '--i': i },
          onClick: () => pick(i) }, i === nearest ? termStar('acid-term-key-star') : h('i', { 'aria-hidden': true }), h('span', null, item.name))))
        : h('p', { className: 'acid-term-empty' }, t('models.none')),
      h('div', { className: 'acid-term-strip' },
        h('svg', { className: 'acid-term-fork', viewBox: '0 0 16 24', 'aria-hidden': true }, h('path', { d: 'M3 2v8q0 5 5 5t5-5V2M8 15v7', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4 })),
        n ? h('input', { ref: rangeRef, ...rangeProps }) : h('span', { className: 'acid-term-track' }),
        h('output', { className: 'acid-term-word', htmlFor: rangeProps.id, 'aria-live': 'polite' }, label))));
}
// A model taken up is announced the way the field announces a deployment: a ruled box in the middle of the screen
// with the name on a tag under it, gone again in under two seconds.
function showTermBanner(title, tag, motion) {
  if (typeof document === 'undefined' || !document.body?.append) return;
  document.querySelector('.acid-term-banner')?.remove();
  const el = document.createElement('div'), box = document.createElement('div'), label = document.createElement('div');
  el.className = 'acid-term-banner'; el.setAttribute('role', 'status'); el.dataset.motion = motion ?? 'full';
  box.className = 'acid-term-banner-box'; box.textContent = title; label.className = 'acid-term-banner-tag'; label.textContent = tag;
  el.append(box, label); document.body.append(el);
  setTimeout(() => { el.dataset.leaving = ''; setTimeout(() => el.remove(), 320); }, motion === 'off' ? 1400 : 1900);
}

// Directory-less fallback: keeps the custom control mounted (disabled) instead of throwing and
// letting the host swap in its native selector.
const EMPTY_MODEL_SNAPSHOT = Object.freeze({ current: undefined, groups: Object.freeze([]), pending: null, retainedEffort: undefined });
const EMPTY_MODEL_STORE = Object.freeze({
  subscribe: () => () => {},
  getSnapshot: () => EMPTY_MODEL_SNAPSHOT
});
function IndustrialModelControls({ locked, available, directory, load, select, t, renderSlot, useAppearance }) {
  const store = directory ?? EMPTY_MODEL_STORE;
  const state = React.useSyncExternalStore(fn => store.subscribe(fn), () => store.getSnapshot());
  const appearance = useAppearance(), motion = appearance.effectiveMotion;
  const accent = (appearance.effectivePalettes ?? appearance.palettes)[appearance.mode].accent;
  const snapshot = modelControlSnapshot(state, t('models.default'));
  const busy = state.pending !== null, disabled = locked || !available || busy;
  const [open, setOpen] = React.useState(false), [query, setQuery] = React.useState('');
  const [position, setPosition] = React.useState(null), [error, setError] = React.useState('');
  const [draft, setDraft] = React.useState(null);
  const coreRef = React.useRef(null);
  const anchor = React.useRef(null), panel = React.useRef(null), search = React.useRef(null), range = React.useRef(null), readout = React.useRef(null);
  const trigger = React.useRef(null), modelButton = React.useRef(null), effortButton = React.useRef(null);
  const dragging = React.useRef(false), pending = React.useRef(false), mounted = React.useRef(true);
  const intent = React.useRef('model'), id = React.useId();
  const visual = effortVisual(snapshot.levels, draft ?? Math.max(0, snapshot.index));
  const shownIndex = visual.index, shownLevel = snapshot.levels[visual.nearest];
  const max = visual.amount > .9995;
  const label = snapshot.index < 0 && draft === null ? snapshot.effortLabel : visual.label;
  const expectedSelection = React.useRef(null), previousSelection = React.useRef(selectionIdentity(state.current));
  const levelsSignature = JSON.stringify(snapshot.levels.map(level => [level.id, level.name]));
  const previousLevels = React.useRef(levelsSignature);
  React.useEffect(() => {
    const identity = selectionIdentity(state.current);
    if (identity !== previousSelection.current || levelsSignature !== previousLevels.current) {
      if (identity !== expectedSelection.current || levelsSignature !== previousLevels.current) setDraft(null);
      previousSelection.current = identity; previousLevels.current = levelsSignature;
      if (identity === expectedSelection.current) expectedSelection.current = null;
    }
  }, [state.current?.provider, state.current?.model, state.current?.reasoningEffort, levelsSignature]);
  React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  React.useEffect(() => { setDraft(null); setOpen(false); setQuery(''); setError(''); }, [directory]);
  React.useEffect(() => { if (disabled) { setOpen(false); dragging.current = false; } }, [locked, available]);
  function close(restore = false) {
    const finish=()=>{if(!mounted.current)return;setOpen(false);setDraft(null);setQuery('');dragging.current=false;if(restore)trigger.current?.focus({preventScroll:true});};
    if(panel.current&&activeAcceptedMotion)activeAcceptedMotion.closeSurface(panel.current,finish,'menu');else finish();
  }
  React.useEffect(() => {
    if (!open) return;
    const outside = event => { if (!anchor.current?.contains(event.target) && !panel.current?.contains(event.target)) close(); };
    document.addEventListener('pointerdown', outside); document.addEventListener('focusin', outside);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('focusin', outside); };
  }, [open]);
  React.useLayoutEffect(() => {
    if (!open || !panel.current || !anchor.current) return;
    function place() {
      const inset = Math.max(12, (document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom ?? 0) + 8);
      const placement = modelPopoverPlacement(anchor.current.getBoundingClientRect(), { height: panel.current.scrollHeight }, { width: innerWidth, height: innerHeight }, inset);
      const list = panel.current.querySelector('.acid-model-list');
      const rest = panel.current.scrollHeight - (list?.offsetHeight ?? 0);
      setPosition({ ...placement, '--acid-model-list-height': `${Math.max(58, Math.min(176, placement.maxHeight - rest - 2))}px` });
    }
    place(); const observer = new ResizeObserver(place); observer.observe(panel.current); observer.observe(anchor.current);
    window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
    const focus = requestAnimationFrame(() => (intent.current === 'effort' ? panel.current?.querySelector('.acid-term-key[aria-checked=true]') ?? range.current : search.current)?.focus());
    return () => { observer.disconnect(); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); cancelAnimationFrame(focus); };
  }, [open]);
  React.useLayoutEffect(() => {
    if (!open || !position || intent.current !== 'effort') return;
    const frame = requestAnimationFrame(() => range.current?.closest('.acid-term')?.scrollIntoView({ block: 'nearest' }));
    return () => cancelAnimationFrame(frame);
  }, [open, position?.maxHeight]);
  function toggle(which, element) {
    trigger.current = element; intent.current = which;
    if(panel.current?.dataset.acidClosing){activeAcceptedMotion?.reopenSurface(panel.current);return;}
    if (open && element === document.activeElement && panel.current) { close(); return; }
    if (disabled) return;
    setPosition(null); setOpen(true); setError(''); load(); termCue('tick');
  }
  async function submit(selection, closeModel = false, keepPosition = false, deployed = null) {
    if (!selection || disabled || pending.current) return;
    pending.current = true; setError('');
    expectedSelection.current = selectionIdentity(selection);
    let accepted = false;
    try {
      const result = await select(selection);
      if (!mounted.current) return;
      if (result && !result.ok) setError(result.error.code === 'session/writer-held' ? t('models.inUse') : result.error.code + ': ' + result.error.message);
      else { accepted = true; if (closeModel) close(true); if (deployed) { showTermBanner(t('term.deployed'), deployed, motion); termCue('lock'); } }
    } catch (failure) { if (mounted.current) setError(String(failure.message ?? failure)); }
    finally {
      pending.current = false;
      if (!accepted) expectedSelection.current = null;
      if (mounted.current && (!accepted || !keepPosition)) setDraft(null);
    }
  }
  function commitEffort(value) {
    const visual = effortVisual(snapshot.levels, value), level = snapshot.levels[visual.nearest];
    if (pending.current) return;
    if (!level || disabled) { setDraft(null); return; }
    // Releasing snaps to the nearest level (#28); the core plays the landing on its own.
    setDraft(visual.nearest);
    coreRef.current?.land(visual.nearest);
    if (visual.nearest === snapshot.index) return;
    submit(effortSelection(state.current, level), false, true);
  }
  const modelLabel = snapshot.modelLabel || t(state.status === 'loading' ? 'models.loading' : 'models.choose');
  const currentKey = [state.current?.provider, state.current?.model].join('\u0000');
  const modelRows = state.groups.flatMap(group => group.models.map(model => ({ group, model })))
    .filter(({ group, model }) => `${group.name} ${model.name} ${model.id}`.toLowerCase().includes(query.trim().toLowerCase()));
  // Ordering: the current model stays first, then the current provider, then provider and model
  // names, so the same model under two providers stays adjacent instead of scattered. Flat mode
  // keeps the host order.
  const listMode = globalThis.document?.documentElement?.dataset?.acidModelList === 'flat' ? 'flat' : 'clustered';
  const stripeMode = globalThis.document?.documentElement?.dataset?.acidProviderStripe ?? 'auto';
  const providerColors = (() => { try { return JSON.parse(globalThis.document?.documentElement?.dataset?.acidProviderColors || '{}') || {}; } catch { return {}; } })();
  const currentProvider = state.current?.provider;
  // Remember the provider list so the settings panel can offer a colour per provider.
  React.useEffect(() => {
    try {
      const list = state.groups.map(group => ({ id: group.id, name: group.name ?? group.id }));
      localStorage.setItem('dsh-industrial-acid-skin:providers', JSON.stringify(list));
    } catch {}
  }, [state.groups.map(group => group.id + ':' + (group.name ?? '')).join('|')]);
  const providerLabel = group => String(group.name ?? group.id).toLowerCase();
  modelRows.sort((a, b) => {
    const aPin = [a.group.id, a.model.id].join('\u0000') === currentKey;
    const bPin = [b.group.id, b.model.id].join('\u0000') === currentKey;
    if (aPin !== bPin) return aPin ? -1 : 1;
    if (listMode === 'flat') return 0;
    const aOwn = a.group.id === currentProvider, bOwn = b.group.id === currentProvider;
    if (aOwn !== bOwn) return aOwn ? -1 : 1;
    return providerLabel(a.group).localeCompare(providerLabel(b.group)) || a.model.name.localeCompare(b.model.name);
  });
  const stripeColor = group => {
    if (stripeMode === 'off') return undefined;
    const custom = providerColors[group.id];
    if (custom) return custom;
    return `hsl(${providerHue(group.id)} 65% 52%)`;
  };
  function onKey(event) {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(true); }
    else if (event.key === 'ArrowDown' && event.target === search.current) { event.preventDefault(); panel.current.querySelector('[role=option]')?.focus(); }
    else if (event.target.getAttribute('role') === 'option' && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault(); const options = [...panel.current.querySelectorAll('[role=option]')], at = options.indexOf(event.target);
      options[event.key === 'Home' ? 0 : event.key === 'End' ? options.length-1 : (at + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length]?.focus();
    } else if (event.key === 'Tab') {
      const controls = [...panel.current.querySelectorAll('button:not(:disabled),input:not(:disabled)')];
      if (event.shiftKey && event.target === controls[0] || !event.shiftKey && event.target === controls.at(-1)) { event.preventDefault(); close(true); }
    }
  }
  // Plugins such as agent-team register rows into this slot. The host only hands a component its
  // renderSlot when the registration declares that child slot, so the popover forwards the row
  // itself — otherwise those plugins register successfully and never appear.
  const optionsRow = () => typeof renderSlot !== 'function' ? null
    : h('div', { className:'acid-model-team' }, renderSlot('conversation.input.model.options',
      { locked:disabled, dismiss:()=>close(true), reportFailure:message=>setError(String(message)) }));
  // The effort chip opens the core on its own (#28); the model chip keeps the catalogue with the core under it.
  const effortOnly = intent.current === 'effort';
  const rangeProps = { id:`${id}-range`, type:'range', min:0, max:Math.max(0,snapshot.levels.length-1), step:1,
    value:Math.max(0,shownIndex), disabled:disabled || snapshot.levels.length < 2,
    'aria-label':t('models.effort'), 'aria-valuetext':label ?? '',
    onPointerDown:event=>{dragging.current=true;event.currentTarget.setPointerCapture(event.pointerId);},
    onChange:event=>{const value=Number(event.target.value);setDraft(value);if(!dragging.current)commitEffort(value);},
    onPointerUp:event=>{dragging.current=false;commitEffort(event.currentTarget.value);},
    onKeyUp:event=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key))commitEffort(event.currentTarget.value);},
    onPointerCancel:()=>{dragging.current=false;setDraft(null);},
    onBlur:event=>{if(dragging.current){dragging.current=false;commitEffort(event.currentTarget.value);}} };
  const providerName = state.groups.find(group => group.id === state.current?.provider)?.name ?? state.current?.provider;
  const terminal = TerminalBlock({ levels: snapshot.levels, nearest: visual.nearest, landed: snapshot.index,
    amount: snapshot.levels.length > 1 ? Math.max(0, shownIndex) / (snapshot.levels.length - 1) : 0, modelName: modelLabel, provider: providerName,
    motion, rangeRef: range, rangeProps, label: label ?? t('models.none'), disabled: disabled || snapshot.levels.length < 2, onPick: commitEffort, t });
  const modal = open ? h('section', { ref: panel, id, role: 'dialog', 'aria-label': effortOnly ? t('models.effort') : t('models.title'), 'aria-modal': false,
    className: 'acid-model-popover', 'data-panel': effortOnly ? 'core' : 'loadout', 'data-device': 'terminal', onKeyDown: onKey,
    style: position ? { ...position, visibility: 'visible' } : { visibility: 'hidden', top: 0, left: 0 } },
    h('header', { className: 'acid-model-popover-head acid-term-head' },
      h('span', { className: 'acid-term-head-icon', 'aria-hidden': true }),
      h('div', null, h('span', { className: 'acid-model-eyebrow' }, effortOnly ? 'FIELD TERMINAL · CORE' : 'FIELD TERMINAL · LOADOUT'), h('h2', null, effortOnly ? t('models.effort') : t('models.title'))),
      h('button', { type:'button', className:'acid-model-close', onClick:()=>close(true), 'aria-label': t('models.close') }, '×')),
    terminal,
    snapshot.index < 0 && snapshot.levels.length ? h('p',{className:'acid-model-notice'},t('models.unavailable')) : null,
    effortOnly ? null : h('div', { className: 'acid-term-log' },
      h('div', { className: 'acid-term-log-head' }, h('label', { htmlFor: `${id}-search` }, t('term.session')),
        h('input', { ref: search, id: `${id}-search`, type: 'search', className: 'acid-model-search', value: query, 'aria-label': t('models.model'),
          placeholder: t('models.search'), autoComplete: 'off', onChange: event => setQuery(event.target.value) })),
      h('div', { role: 'listbox', 'aria-label': t('models.model'), className: 'acid-model-list' },
        ...modelRows.map(({group,model}) => {
          const selected = group.id === state.current?.provider && model.id === state.current?.model;
          return h('button', { key: JSON.stringify([group.id,model.id]), type: 'button', role: 'option', 'aria-selected': selected,
            style: { '--acid-model-provider-color': stripeColor(group) },
            disabled: busy || locked, className: 'acid-model-option', onClick: () => selected ? close(true) : submit({ provider: group.id, model: model.id,
              ...(model.reasoning?.defaultEffort === undefined ? {} : { reasoningEffort: model.reasoning.defaultEffort }) }, true, false, model.name) },
            h('span', { className:'acid-term-row-icon', 'aria-hidden':true }),
            h('span', { className:'acid-term-row-count', 'aria-hidden':true }, selected ? '1/1' : '0/1'),
            h('span', { className:'acid-model-option-copy' }, h('strong', null, model.name), h('small', null, group.name ?? group.id)));
        }), modelRows.length === 0 ? h('p', null, t(state.status === 'loading' ? 'models.loading' : 'models.empty')) : null),
      state.failures.length ? h('p', { className:'acid-term-lock', role:'status' }, h('i', { 'aria-hidden':true }), t('models.partial')) : null),
    (error || state.error) ? h('div', { className:'acid-model-error', role:'alert' }, error || state.error,
      h('button',{type:'button',disabled:busy,onClick:()=>{setError('');load();}},t('models.retry'))) : null,
    optionsRow(),
    h('footer', { className:'acid-model-note acid-term-foot', role:'status' },
      h('span', { className:'acid-term-hint' }, h('kbd', null, 'Enter'), t('term.deploy')),
      h('span', { className:'acid-term-hint' }, h('kbd', null, 'Esc'), t('term.stow')),
      h('span', { className:'acid-term-status' }, busy ? t('models.saving') : t('models.next')))) : null;
  return h('div', { ref: anchor, className:'acid-model-controls', 'data-model-provider':state.current?.provider,
    'data-model-id':state.current?.model, 'data-model-effort':snapshot.effort, 'data-model-status':state.status, 'data-energy-motion':motion },
    h('button', { ref:modelButton, type:'button', className:'acid-model-trigger', disabled,
      'aria-label':`${t('models.model')}：${modelLabel}`, title:modelLabel, 'aria-expanded':open, 'aria-controls':open?id:undefined,
      onClick:event=>toggle('model',event.currentTarget) }, h(ModelGlyph), h('span',{className:'acid-model-name'},modelLabel), h(ModelGlyph,{kind:'chevron'})),
    snapshot.effortLabel !== undefined ? h('button', { ref:effortButton, type:'button', className:'acid-effort-trigger', disabled,
      'data-max':snapshot.max?'':undefined, 'data-rc':snapshot.index>=0?String(Math.round(rcState(snapshot.levels[snapshot.index])[1])):undefined, 'aria-label':`${t('models.effort')}：${snapshot.effortLabel}`, 'aria-expanded':open, 'aria-controls':open?id:undefined,
      onClick:event=>toggle('effort',event.currentTarget) }, null,
      h(ModelGlyph,{kind:'effort'}),glText(snapshot.effortLabel),h(ModelGlyph,{kind:'chevron'})) : null,
    modal ? createPortal(modal, document.body) : null);
}

function installModelControls(ctx, useAppearance) {
  if (typeof ctx.inject !== 'function') return;
  // The directory owns the transport. Do not wait on remote services the panel never reads.
  ctx.inject(['modelDirectories','sessions'], scope => {
    const slots = scope.slots, model = 'conversation.input.model', options = model + '.options';
    const registration = {
      id:'industrial.model-controls', locale:'industrial.acid',
      inject:sessionId => {
        // A fresh reload can render this slot before the directory registry knows the session.
        // Resolve defensively and hand the component a store it can subscribe to regardless.
        let directory;
        try { directory = scope.modelDirectories.directoryFor(sessionId); } catch { directory = undefined; }
        const available = !!directory && scope.sessions.subagentAddress?.(sessionId) === undefined;
        return { available, directory:directory?.store, useAppearance,
          load:()=>{ if(available) directory.load().catch(()=>{}); },
          select:selection => available ? directory.select(selection) : Promise.resolve(undefined) };
      }
    };
    slots.inject(model, () => {
      // Priority shadows a single seat, NOT its child declarations. When the native selector
      // already owns options, leave its team rows and detail panes reachable and mount beside it.
      const besideNative = () => slots.inject('conversation.input.right', () => slots.register({
        ...registration, name:'conversation.input.right', order:100
      }, props => {
        const removed = props.useSession(session => session.removed);
        return removed || !props.available ? null : h(IndustrialModelControls, props);
      }));
      if (slots.spec?.(options)) return besideNative();
      try {
        return slots.register({ ...registration, name:model, priority:-100,
          children:{[options]:{kind:'list',scope:'session'}}
        }, IndustrialModelControls);
      } catch (error) {
        // Older registries may expose register/inject only. Never swallow other setup failures.
        if (!error?.message?.includes(`slot "${options}" is already declared`)) throw error;
        return besideNative();
      }
    });
  });
}
