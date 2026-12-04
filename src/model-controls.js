// The native per-session directory owns the catalog and durable selection.
const MODEL_DICTIONARIES = {
  zh: { 'models.title':'模型与思考', 'models.model':'模型选择', 'models.effort':'思考强度', 'models.search':'搜索已配置模型',
    'models.default':'Default', 'models.choose':'选择模型', 'models.loading':'正在加载模型…', 'models.empty':'没有匹配的模型',
    'models.none':'当前模型未提供推理等级。', 'models.unavailable':'当前保存的等级已不可用，请选择一个支持的等级。',
    'models.partial':'部分提供方加载失败，已加载的模型仍可选择。', 'models.close':'关闭模型选择', 'models.retry':'重试',
    'models.saving':'正在保存选择…', 'models.next':'应用于下一条消息', 'models.inUse':'会话正由其他连接使用，请稍后重试。' },
  en: { 'models.title':'Model & reasoning', 'models.model':'Model', 'models.effort':'Reasoning effort', 'models.search':'Search configured models',
    'models.default':'Default', 'models.choose':'Select model', 'models.loading':'Loading models…', 'models.empty':'No matching models',
    'models.none':'This model provides no reasoning levels.', 'models.unavailable':'The saved level is unavailable. Choose a supported level.',
    'models.partial':'Some providers failed to load. Loaded models remain available.', 'models.close':'Close model selection', 'models.retry':'Retry',
    'models.saving':'Saving selection…', 'models.next':'Applies to the next message', 'models.inUse':'This session is in use by another connection. Try again later.' }
};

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
   The meter is an AI core (rings of dots) over a dot waveform; the conversation's "+" grid is
   redrawn under it so the whole room reacts. Dragging leaves a trail, throws sparks above High and
   clicks at every level; each level lands with its own moment (Off powers down, Low boots, High
   warns, Max detonates across the window and stays rampant until it is left).
   Everything here lives only while the popover is open and is removed on close. Flashes are single
   events; anything that repeats changes at most every 400 ms. Quiet keeps the meter and drops the
   shakes, tears, overflow and window-wide moments; off draws one still frame and leaves the grid. */
const RC_STATES = { off: ['DORMANT', 0], none: ['DORMANT', 0], minimal: ['STABLE', .6], low: ['STABLE', 1], medium: ['STABLE+', 1.5], high: ['METASTABLE', 2], xhigh: ['METASTABLE+', 2.5], max: ['RAMPANT', 3] };
const rcState = level => RC_STATES[String(level?.id ?? '').toLowerCase()] ?? ['ONLINE', 1];
const rcClamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rcSmooth = v => { v = rcClamp(v); return v * v * (3 - 2 * v); };
const rcHash = (a, b) => { let x = Math.imul(a ^ Math.imul(b, 0x9E3779B1), 0x85EBCA6B) >>> 0; x ^= x >>> 13; x = Math.imul(x, 0xC2B2AE35) >>> 0; return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };
const RC_GLYPHS = 'ABCDEFGHJKLMNPRSTVWXZ';
function rcRampancy(levels, v) {
  if (!levels?.length) return 0;
  const lo = Math.floor(rcClamp(v, 0, levels.length - 1)), hi = Math.min(levels.length - 1, lo + 1), k = v - lo;
  return rcState(levels[lo])[1] * (1 - k) + rcState(levels[hi])[1] * k;
}

function createReasonCore(surface, initial) {
  let levels = initial.levels, motion = initial.motion, value = initial.value ?? 0, shown = -1, disposed = false;
  let pulses = [], sparks = [], trail = [], drops = [], rings = [], waves = [], lastInput = null, dragAt = -1e9;
  let bootAt = -1e9, powerAt = -1e9, offAt = -1e9, spreadAt = -1e9, unspreadAt = -1e9, lastBeat = -1e9, rampant = false, tremor = 0, frame = 0;
  const q = selector => surface.querySelector(selector);
  const field = q('.acid-rc-field'), ctx = field?.getContext('2d'), range = q('input[type=range]');
  const led = q('.acid-rc-num'), word = q('.acid-rc-word'), bar = q('.acid-rc-bar em'), ghost = q('.acid-rc-ghost'), warn = q('.acid-rc-warn'), crt = q('.acid-rc-crt');
  const hazards = [...surface.querySelectorAll('.acid-rc-hazard')], popover = surface.closest('.acid-model-popover');
  const full = () => motion === 'full', live = () => motion !== 'off';
  const tone = () => getComputedStyle(surface).getPropertyValue('--acid-accent-display').trim() || '#C6F500';
  const timers = new Set(), later = (ms, fn) => { const id = setTimeout(() => { timers.delete(id); if (!disposed) fn(); }, ms); timers.add(id); };
  const animations = new Set(), play = (node, frames, options) => { if (!node?.animate) return null; const a = node.animate(frames, options); animations.add(a); a.finished.then(() => animations.delete(a), () => animations.delete(a)); return a; };
  const shake = (node, px = 4, ms = 200) => { if (full()) play(node, [{ transform: 'none' }, { transform: `translate(${px}px,${-px / 2}px)` }, { transform: `translate(${-px * .75}px,${px / 2}px)` }, { transform: 'none' }], { duration: ms, easing: 'steps(3,end)' }); };

  /* Window layer: the Max detonation (rings, stamp, frame), outside the popover. */
  const fx = document.createElement('div'); fx.className = 'acid-rc-window'; fx.setAttribute('aria-hidden', 'true'); fx.dataset.acidMotionOwned = '';
  fx.innerHTML = '<canvas class="acid-rc-fx"></canvas><b class="acid-rc-stamp">RAMPANT</b><i class="acid-rc-frame"></i>';
  document.body.append(fx);
  const fxCanvas = fx.querySelector('canvas'), fctx = fxCanvas.getContext('2d'), stamp = fx.querySelector('b'), frameEl = fx.querySelector('i');

  /* The conversation's "+" grid, redrawn in the same places (56 px cells, centres at 20 + 56n). */
  const root = document.documentElement.dataset.acidChrome === 'marathon' ? document.querySelector('[data-phase]:has([data-composer-card])') : null;
  const grid = document.createElement('canvas'); grid.className = 'acid-rc-grid'; grid.setAttribute('aria-hidden', 'true'); grid.dataset.acidMotionOwned = '';
  const gctx = grid.getContext('2d');
  function mountGrid() { if (!root || !live() || grid.isConnected) return; root.dataset.acidRcGrid = ''; root.prepend(grid); }
  function unmountGrid() { grid.remove(); if (root) delete root.dataset.acidRcGrid; }

  let W = 0, H = 0, GW = 0, GH = 0;
  const M = 18, P = 8, L = 4;
  function size() {
    const dpr = devicePixelRatio || 1;
    if (field) { const r = field.getBoundingClientRect(); W = r.width; H = r.height; field.width = Math.max(1, W * dpr); field.height = Math.max(1, H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    fxCanvas.width = innerWidth * dpr; fxCanvas.height = innerHeight * dpr; fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (root) { const r = root.getBoundingClientRect(); GW = r.width; GH = r.height; grid.width = Math.max(1, GW * dpr); grid.height = Math.max(1, GH * dpr); gctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  }
  const resize = new ResizeObserver(size); if (field) resize.observe(field); if (root) resize.observe(root);
  addEventListener('resize', size);

  const inner = () => ({ ix: M, iy: M, iw: W - M * 2, ih: H - M * 2 });
  // Screen position of the range thumb for a value (thumb is 18 px wide).
  function thumbScreen(v = value) { const r = range?.getBoundingClientRect(); if (!r) return [0, 0]; return [r.left + 9 + (r.width - 18) * (v / Math.max(1, levels.length - 1)), r.top + r.height / 2]; }
  function thumbLocal(v = value) { const f = field.getBoundingClientRect(), [x, y] = thumbScreen(v); return [x - f.left, y - f.top]; }
  const wave = (x, y, opts = {}) => waves.push({ t: performance.now(), x, y, s: .5, v: .9, w: 60, push: 0, warm: false, ...opts });
  const panelCentre = () => { const r = popover?.getBoundingClientRect() ?? surface.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  function drawMeter(tick) {
    if (!ctx || !W) return;
    const r = rcRampancy(levels, value), g = rcSmooth((r - 1) / 1.2), gl = full() ? rcSmooth((r - 1.8) / 1.2) : 0, ov = full() ? rcSmooth((r - 2.5) / .5) : 0;
    const { ix, iy, iw, ih } = inner(), y0 = iy + 132, half = 24, [tx, ty] = thumbLocal();
    const amp = .08 + .9 * rcSmooth(r / 2.4), speed = .0016 + .0042 * r;
    const pk = rcClamp((tick - powerAt) / 520), squeeze = pk < 1 ? 1 - rcSmooth(pk) * .92 : 1;
    const bk = rcClamp((tick - bootAt) / 480), scanX = bk < 1 ? ix + iw * bk : Infinity;
    ctx.clearRect(0, 0, W, H);
    const ps = Array.from({ length: L * 2 }, () => new Path2D());
    const dot = (x, y, a, hot, s = 1) => { if (a < .04) return; const lv = Math.min(L - 1, a * L | 0), rad = (1 + 2 * (lv + 1) / L) * s, p = ps[lv + (hot ? L : 0)]; p.moveTo(x + rad, y); p.arc(x, y, rad, 0, 7); };
    for (let y = P / 2; y < H; y += P) {
      const row = Math.round(y / P), inside = y > iy && y < iy + ih, slot = Math.floor(tick / 110);
      const shift = gl && rcHash(row, slot) > 1 - .32 * gl ? (rcHash(row + 5, slot) - .5) * 90 * gl : 0;
      for (let x = P / 2; x < W; x += P) {
        if (!(inside && x > ix && x < ix + iw)) { if (ov && y > iy && rcHash(x * 31 + y, Math.floor(tick / 130)) > 1 - .12 * ov) dot(x, y, .5 + .5 * ov, true); continue; }
        if (x > scanX) continue;
        const sx = x + shift, col = Math.round(sx / P), hud = y < iy + 96 && x > ix + 140;
        const phase = (((col - tick * speed * 8) % 26) + 26) % 26, pulse = phase < 1.5 ? 1 : phase < 3 ? .55 : .18 + .12 * Math.sin(col * .4 - tick * speed);
        const h = amp * (pulse * (1 - g) + rcHash(col, Math.floor(tick / (150 - 90 * g))) * g) * squeeze, d = Math.abs(y - y0) / half;
        let a = d < h ? .3 + .7 * (1 - d / Math.max(h, .001)) : .05;
        if (r < .7 && Math.abs(y - y0) < P / 2) a = Math.max(a, (.18 + .22 * (.5 + .5 * Math.sin(tick / 800))) * (1 - r / .7) + .1);
        if (ov && !hud) a = Math.min(1, a + .25 * ov * rcHash(col * 7 + row, Math.floor(tick / 90)));
        if (hud) a *= .3;
        dot(x, y, a, sx <= tx);
      }
      if (bk < 1 && inside) dot(scanX, y, 1, true, 1.3);
    }
    // The core: more rings, faster, less stable with effort; flung apart when rampant.
    const cx = ix + 70, cy = iy + 70, count = rcClamp(1 + r, 1, 4);
    for (let k = 0; k < 4; k++) {
      const vis = rcClamp(count - k); if (vis <= 0) continue;
      const n = 10 + k * 7, R = 15 + k * 14, rot = tick * .0005 * (.3 + r * .9) * (k % 2 ? -1 : 1);
      for (let i = 0; i < n; i++) {
        if (i % (4 + k) === 0) continue;
        const jit = (rcHash(i + k * 97, Math.floor(tick / 120)) - .5) * 10 * g, fling = ov * rcHash(i * 3 + k, Math.floor(tick / 200)) * 30, ang = i / n * Math.PI * 2 + rot, rr = (R + jit + fling) * squeeze;
        dot(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, vis * (.45 + .55 * (k / 3)), k <= r);
      }
    }
    // The heart beats; when rampant it alternates at 2.5 Hz, under the three-per-second limit.
    const heart = r < .5 ? .25 + .15 * Math.sin(tick / 800) : r > 2.6 && full() ? (Math.floor(tick / 400) % 2 ? 1 : .55) : .6 + .4 * Math.sin(tick / (500 - 120 * r));
    for (let yy = -8; yy <= 8; yy += 4) for (let xx = -8; xx <= 8; xx += 4) if (xx * xx + yy * yy <= 72) dot(cx + xx, cy + yy, heart * squeeze, r >= 1);
    if (full() && r > 2.6 && rcHash(Math.floor(tick), 3) < .25) { const a = rcHash(Math.floor(tick), 7) * Math.PI * 2; sparks.push({ x: cx + Math.cos(a) * 58, y: cy + Math.sin(a) * 58, vx: Math.cos(a) * .25, vy: Math.sin(a) * .25 - .05, t: tick }); }
    pulses = pulses.filter(p => tick - p.t < 320);
    for (const p of pulses) { const k = (tick - p.t) / 320; for (let y = iy + 6; y < iy + ih; y += P) dot(p.x, y, 1 - k, true, 1.2); }
    trail = trail.filter(t2 => tick - t2.t < 260); sparks = sparks.filter(s => tick - s.t < 900).slice(-160);
    const c = tone();
    ps.forEach((p, i) => { ctx.globalAlpha = .3 + .7 * ((i % L) + 1) / L; ctx.fillStyle = i >= L ? c : '#8C908E'; ctx.fill(p); });
    ctx.strokeStyle = c; ctx.lineWidth = 2;
    for (const t2 of trail) { ctx.globalAlpha = (1 - (tick - t2.t) / 260) * .6; ctx.strokeRect(t2.x - 9, ty - 9, 18, 18); }
    ctx.fillStyle = c;
    for (const s of sparks) { const age = tick - s.t; ctx.globalAlpha = 1 - age / 900; ctx.fillRect(s.x + s.vx * age, s.y + s.vy * age + .0004 * age * age, 3, 3); }
    // Their script pours out of the band once the core is past metastable.
    if (gl > .25) {
      const want = Math.round(24 * gl);
      while (drops.length < want) drops.push({ x: ix + 140 + Math.random() * (iw - 150), y: iy + 100 + Math.random() * (ih - 130), v: 40 + Math.random() * 90, ch: RC_GLYPHS[Math.random() * 21 | 0], t: tick });
      drops = drops.slice(0, want); ctx.font = "13px 'Acid Cipher'";
      for (const d of drops) { const yy = d.y - (tick - d.t) * d.v / 1000; if (yy < iy + 98) { d.y = iy + ih - 44 - Math.random() * 20; d.t = tick; d.x = ix + 140 + Math.random() * (iw - 150); } ctx.globalAlpha = .35 + .5 * gl; ctx.fillText(d.ch, d.x, yy); }
    } else drops = [];
    ctx.globalAlpha = 1;
  }

  function drawWindow(tick) {
    if (!rings.length) return;
    fctx.clearRect(0, 0, innerWidth, innerHeight);
    rings = rings.filter(ring => tick - ring.t < 1000); if (!rings.length) return;
    const c = tone(), G = 12, D = Math.hypot(innerWidth, innerHeight);
    for (const ring of rings) {
      const k = (tick - ring.t) / 1000, R1 = (1 - (1 - Math.min(1, k * 1.4)) ** 3) * D, R2 = (1 - (1 - rcClamp(k * 1.4 - .2)) ** 3) * D * .9, p1 = new Path2D(), p2 = new Path2D();
      for (let y = G / 2; y < innerHeight; y += G) for (let x = G / 2; x < innerWidth; x += G) {
        const d = Math.hypot(x - ring.x, y - ring.y);
        if (Math.abs(d - R1) < 24) { const s = 1.2 + 3 * (1 - Math.abs(d - R1) / 24); p1.moveTo(x + s, y); p1.arc(x, y, s, 0, 7); }
        else if (R2 > 0 && Math.abs(d - R2) < 8) { p2.moveTo(x + 1.6, y); p2.arc(x, y, 1.6, 0, 7); }
      }
      fctx.globalAlpha = 1 - k; fctx.fillStyle = c; fctx.fill(p1); fctx.globalAlpha = (1 - k) * .7; fctx.fillStyle = '#ECECE8'; fctx.fill(p2);
    }
    fctx.globalAlpha = 1;
  }

  function drawGrid(tick) {
    if (!grid.isConnected || !GW) return;
    gctx.clearRect(0, 0, GW, GH);
    const rb = root.getBoundingClientRect(), r = rcRampancy(levels, value), id = String(levels[shown]?.id ?? '').toLowerCase();
    const left = rb.left + root.clientLeft, top = rb.top + root.clientTop;
    const [panelX, panelY] = panelCentre(), [thumbX, thumbY] = thumbScreen();
    const pcx = panelX - left, pcy = panelY - top, thx = thumbX - left, thy = thumbY - top;
    if (r >= .5 && tick - lastBeat > 2600 - 600 * r) { lastBeat = tick; waves.push({ t: tick, x: pcx, y: pcy, s: .25 + .2 * r, v: .45 + .15 * r, w: 70, push: 0, warm: false, local: true }); }
    waves = waves.filter(w => tick - w.t < 2600);
    const g = full() ? rcSmooth((r - 1.2) / 1.5) : 0, drag = rcClamp(1 - (tick - dragAt) / 500), spread = rampant ? (tick - spreadAt) * 1.5 : -1;
    const unturn = rampant ? 1 : unspreadAt > 0 ? rcClamp(1 - (tick - unspreadAt) / 450) : 0, offR = id === 'off' || id === 'none' ? (tick - offAt) * 1.3 : -1, c = tone();
    const localWaves = waves.map(w => ({ ...w, x: w.local ? w.x : w.x - left, y: w.local ? w.y : w.y - top, age: tick - w.t }));
    gctx.lineWidth = 1;
    for (let j = 0, y = 20.5; y < GH + 56; j++, y += 56) for (let i = 0, x = 20; x < GW + 56; i++, x += 56) {
      const d = Math.hypot(x - pcx, y - pcy);
      let glow = 0, warm = 0, push = 0;
      for (const w of localWaves) { const k = (Math.hypot(x - w.x, y - w.y) - w.age * w.v) / w.w, e = Math.exp(-k * k) * (1 - w.age / 2600); if (w.warm) warm = Math.max(warm, w.s * e); else glow += w.s * e; push += w.push * e; }
      const base = offR >= 0 && d < offR ? .035 : .09, turn = rampant ? rcSmooth((spread - d) / 240) : unturn;
      let rot = turn * Math.PI / 4;
      const pull = drag ? drag * Math.exp(-Math.hypot(thx - x, thy - y) / 260) : 0;
      if (pull > .01) { const a = Math.atan2(thy - y, thx - x), m = ((a % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2); rot += (m > Math.PI / 4 ? m - Math.PI / 2 : m) * pull; glow += pull * .5; }
      if (g) rot += (rcHash(i * 131 + j, Math.floor(tick / 160)) - .5) * .35 * g * Math.exp(-d / 500);
      const ox = push ? (x - pcx) / (d || 1) * 18 * push : 0, oy = push ? (y - pcy) / (d || 1) * 18 * push : 0;
      const alpha = Math.min(1, base + glow * .9 + warm * .9 + turn * .5), arm = 5.5 * (1 + Math.min(1.2, glow + warm) * .9 + turn * .45);
      gctx.globalAlpha = alpha; gctx.strokeStyle = warm > glow && warm > .05 ? '#FFB000' : glow > .06 || turn > .05 ? c : '#ffffff';
      if (g > .2 && full() && rcHash(i * 7 + j * 911, Math.floor(tick / 150)) > 1 - .012 * g) { gctx.fillStyle = c; gctx.font = "12px 'Acid Cipher'"; gctx.fillText(RC_GLYPHS[(i + j * 3) % 21], x - 4 + ox, y + 4 + oy); continue; }
      const cs = Math.cos(rot) * arm, sn = Math.sin(rot) * arm, px = x + ox, py = y + oy;
      gctx.beginPath(); gctx.moveTo(px - cs, py - sn); gctx.lineTo(px + cs, py + sn); gctx.moveTo(px + sn, py - cs); gctx.lineTo(px - sn, py + cs); gctx.stroke();
    }
    gctx.globalAlpha = 1;
  }

  const loop = now => { if (disposed) return; drawMeter(now); drawWindow(now); drawGrid(now); frame = requestAnimationFrame(loop); };
  function start() { cancelAnimationFrame(frame); if (live()) { mountGrid(); frame = requestAnimationFrame(loop); } else { unmountGrid(); fctx.clearRect(0, 0, innerWidth, innerHeight); drawMeter(0); } }

  /* Readouts on the meter. */
  function decode(text) {
    if (!word) return; word.textContent = '';
    const cells = [...text].map(ch => { const cell = document.createElement('i'); cell.textContent = ch; if (live()) cell.dataset.cipher = ''; word.append(cell); return cell; });
    cells.forEach((cell, i) => later(40 + i * 45, () => { delete cell.dataset.cipher; }));
  }
  function flip(text) {
    if (!led) return;
    if (!live()) { led.textContent = text; return; }
    [0, 1, 2].forEach(k => later(k * 45, () => { led.textContent = [...text].map(() => '0123456789'[Math.random() * 10 | 0]).join(''); }));
    later(140, () => { led.textContent = text; });
  }
  function stopRampant() {
    if (rampant) { rampant = false; unspreadAt = performance.now(); }
    clearInterval(tremor); tremor = 0; delete popover?.dataset.acidRampant; delete surface.dataset.rampant;
    for (const a of animations) if (a.effect?.target?.classList?.contains('acid-rc-hazard')) a.cancel();
  }
  // The moment a level lands.
  function release(id) {
    if (!live()) return;
    const now = performance.now(), [pcx, pcy] = panelCentre();
    if (id === 'off' || id === 'none') {
      powerAt = offAt = now; wave(pcx, pcy, { s: .6, v: 1.3, w: 50 });
      play(crt, [{ opacity: 0, transform: 'scaleY(1)' }, { opacity: .8, transform: 'scaleY(.02)', offset: .45 }, { opacity: .8, transform: 'scaleY(.02) scaleX(.03)', offset: .85 }, { opacity: 0, transform: 'scaleY(.02) scaleX(0)' }], { duration: 560, easing: 'steps(8,end)' });
    } else if (id === 'high' || id === 'xhigh') {
      wave(pcx, pcy, { s: 1, v: 1, w: 70, warm: true });
      play(warn, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)', offset: .12 }, { clipPath: 'inset(0 0 0 0)', offset: .86 }, { clipPath: 'inset(0 0 0 100%)' }], { duration: 1900, easing: 'steps(20,end)' });
      shake(surface, 3);
    } else if (id === 'max') {
      const [sx, sy] = thumbScreen();
      rampant = true; spreadAt = now; wave(sx, sy, { s: 1.2, v: 1.6, w: 90, push: full() ? 1 : 0 });
      if (popover) popover.dataset.acidRampant = ''; surface.dataset.rampant = '';
      hazards.forEach((h, i) => play(h, [{ backgroundPosition: '0 0' }, { backgroundPosition: `${i ? -28 : 28}px 0` }], { duration: 700, iterations: Infinity }));
      if (full()) {
        rings.push({ t: now, x: sx, y: sy }); later(180, () => rings.push({ t: performance.now(), x: sx, y: sy }));
        if (popover) play(popover, [{ transform: 'none', filter: 'none' }, { transform: 'translate(7px,-3px) skewX(-5deg)', filter: 'drop-shadow(5px 0 #FF2D3A) drop-shadow(-5px 0 #00D1E0)' }, { transform: 'translate(-6px,3px) skewX(3deg)', filter: 'drop-shadow(-4px 0 #FF2D3A) drop-shadow(4px 0 #00D1E0)' }, { transform: 'none', filter: 'none' }], { duration: 300, easing: 'steps(4,end)', composite: 'add' });
        play(frameEl, [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 900, easing: 'steps(6,end)' });
        play(stamp, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(2.6) rotate(-4deg)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1) rotate(-2deg)', offset: .18 }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1.04) rotate(-2deg)', offset: .7 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(.5) rotate(0)' }], { duration: 1100, easing: 'steps(10,end)' });
        tremor = setInterval(() => popover && shake(popover, 2, 160), 1700);
      }
    } else { bootAt = now; wave(pcx, pcy, { s: .9, v: 1.1, w: 80 }); }
  }
  function land(index, { quiet = false } = {}) {
    if (disposed || !levels[index] || index === shown) return;
    shown = index; const level = levels[index], [state] = rcState(level), id = String(level.id ?? '').toLowerCase();
    surface.dataset.level = id || 'default';
    flip(String(index).padStart(2, '0')); decode(state); if (ghost) ghost.textContent = state;
    stopRampant(); if (!quiet) release(id); else if (id === 'max') { rampant = true; spreadAt = performance.now() - 2000; if (popover) popover.dataset.acidRampant = ''; surface.dataset.rampant = ''; }
    if (!live()) drawMeter(0);
  }
  function setValue(next) {
    const prev = value, now = performance.now(); value = next;
    if (bar) bar.style.width = rcRampancy(levels, value) / 3 * 100 + '%';
    if (prev === next || !live()) { if (!live()) drawMeter(0); return; }
    const [fx0] = thumbLocal(prev), [fx1, fy1] = thumbLocal(next);
    // Crossing a level clicks: a column of light in the meter and a ripple through the grid.
    for (let k = Math.ceil(Math.min(prev, next)); k <= Math.floor(Math.max(prev, next)); k++) if (k !== prev) { pulses.push({ x: thumbLocal(k)[0], t: now }); shake(surface, 2, 120); const [wx, wy] = thumbScreen(k); wave(wx, wy, { s: .6, v: .9, w: 40 }); }
    const speed = Math.abs(fx1 - fx0) / Math.max(1, now - (lastInput ?? now - 16));
    if (speed > .25) trail.push({ x: fx1, t: now });
    if (full() && rcRampancy(levels, next) > 1.6) for (let k = 0; k < Math.min(6, speed * 4); k++) sparks.push({ x: fx1, y: fy1, vx: (Math.random() - .5) * .3, vy: -Math.random() * .35, t: now });
    lastInput = now; dragAt = now;
  }
  function configure(next) {
    const motionChanged = next.motion !== motion; levels = next.levels ?? levels; motion = next.motion ?? motion;
    if (motionChanged) { stopRampant(); start(); }
  }
  function dispose() {
    disposed = true; cancelAnimationFrame(frame); clearInterval(tremor);
    for (const id of timers) clearTimeout(id); for (const a of animations) a.cancel();
    resize.disconnect(); removeEventListener('resize', size); unmountGrid(); fx.remove();
    delete popover?.dataset.acidRampant;
  }
  size(); start(); setValue(value);
  return { setValue, land, configure, dispose };
}

function ReasonCore({ motion, levels, value, landed, coreRef }) {
  const owner = React.useRef(null);
  const signature = JSON.stringify(levels?.map(level => [level.id, level.name]) ?? []);
  React.useLayoutEffect(() => {
    const surface = owner.current?.parentElement; if (!surface) return;
    const core = createReasonCore(surface, { levels, motion, value });
    coreRef.current = core; core.land(Math.max(0, landed), { quiet: true });
    return () => { core.dispose(); if (coreRef.current === core) coreRef.current = null; };
  }, [signature]);
  React.useLayoutEffect(() => { coreRef.current?.configure({ levels, motion }); }, [motion, signature]);
  React.useLayoutEffect(() => { coreRef.current?.setValue(value); }, [value]);
  return h('span', { ref: owner, className: 'acid-rc-owner', 'aria-hidden': true });
}

function IndustrialModelControls({ locked, available, directory, load, select, t, renderSlot, useAppearance }) {
  const state = React.useSyncExternalStore(fn => directory.subscribe(fn), () => directory.getSnapshot());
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
    const focus = requestAnimationFrame(() => (intent.current === 'effort' ? range.current : search.current)?.focus());
    return () => { observer.disconnect(); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); cancelAnimationFrame(focus); };
  }, [open]);
  React.useLayoutEffect(() => {
    if (!open || !position || intent.current !== 'effort') return;
    const frame = requestAnimationFrame(() => range.current?.closest('.acid-reason-slider')?.scrollIntoView({ block: 'nearest' }));
    return () => cancelAnimationFrame(frame);
  }, [open, position?.maxHeight]);
  function toggle(which, element) {
    trigger.current = element; intent.current = which;
    if(panel.current?.dataset.acidClosing){activeAcceptedMotion?.reopenSurface(panel.current);return;}
    if (open && element === document.activeElement && panel.current) { close(); return; }
    if (disabled) return;
    setPosition(null); setOpen(true); setError(''); load();
  }
  async function submit(selection, closeModel = false, keepPosition = false) {
    if (!selection || disabled || pending.current) return;
    pending.current = true; setError('');
    expectedSelection.current = selectionIdentity(selection);
    let accepted = false;
    try {
      const result = await select(selection);
      if (!mounted.current) return;
      if (result && !result.ok) setError(result.error.code === 'session/writer-held' ? t('models.inUse') : result.error.code + ': ' + result.error.message);
      else { accepted = true; if (closeModel) close(true); }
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
    setDraft(visual.index);
    // The meter plays the landing on its own; the selection below is unchanged.
    coreRef.current?.land(visual.nearest);
    if (visual.nearest === snapshot.index) return;
    submit(effortSelection(state.current, level), false, true);
  }
  const modelLabel = snapshot.modelLabel || t(state.status === 'loading' ? 'models.loading' : 'models.choose');
  const modelRows = state.groups.flatMap(group => group.models.map(model => ({ group, model })))
    .filter(({ group, model }) => `${group.name} ${model.name} ${model.id}`.toLowerCase().includes(query.trim().toLowerCase()));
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
  const modal = open ? h('section', { ref: panel, id, role: 'dialog', 'aria-label': t('models.title'), 'aria-modal': false,
    className: 'acid-model-popover', onKeyDown: onKey,
    style: position ? { ...position, visibility: 'visible' } : { visibility: 'hidden', top: 0, left: 0 } },
    h('header', { className: 'acid-model-popover-head' }, h('span', null, 'MODEL / REASONING'), h('h2', null, t('models.title')),
      h('button', { type:'button', className:'acid-model-close', onClick:()=>close(true), 'aria-label': t('models.close') }, '×')),
    h('label', { className: 'acid-model-section', htmlFor: `${id}-search` }, h('span', null, '01'), t('models.model')),
    h('input', { ref: search, id: `${id}-search`, type: 'search', className: 'acid-model-search', value: query,
      placeholder: t('models.search'), autoComplete: 'off', onChange: event => setQuery(event.target.value) }),
    h('div', { role: 'listbox', 'aria-label': t('models.model'), className: 'acid-model-list' },
      ...modelRows.map(({group,model}) => {
        const selected = group.id === state.current?.provider && model.id === state.current?.model;
        return h('button', { key: JSON.stringify([group.id,model.id]), type: 'button', role: 'option', 'aria-selected': selected,
          disabled: busy || locked, className: 'acid-model-option', onClick: () => selected ? close(true) : submit({ provider: group.id, model: model.id,
            ...(model.reasoning?.defaultEffort === undefined ? {} : { reasoningEffort: model.reasoning.defaultEffort }) }, true) },
          h('span', {className:'acid-model-option-copy'}, h('strong', null, model.name), h('small', null, group.name ?? group.id)), selected ? h('span', {className:'acid-model-check','aria-hidden':true}, '✓') : null);
      }), modelRows.length === 0 ? h('p', null, t(state.status === 'loading' ? 'models.loading' : 'models.empty')) : null),
    state.failures.length ? h('p', { className:'acid-model-notice', role:'status' }, t('models.partial')) : null,
    h('div', { className: 'acid-model-section' }, h('span', null, '02'), t('models.effort'), h('output', { ref:readout, className:'acid-max-value', htmlFor:`${id}-range`, 'aria-live':'polite' }, label ?? t('models.none'))),
    snapshot.levels.length ? h('div', { className: 'acid-reason-slider acid-reason-core',
      style: { '--reason-fill': `${Math.max(0,shownIndex) / Math.max(1,snapshot.levels.length-1) * 100}%` } },
      h(ReasonCore, { motion, levels:snapshot.levels, value:Math.max(0,shownIndex), landed:snapshot.index, coreRef }),
      h('canvas', { className:'acid-rc-field', 'aria-hidden':true }), h('b', { className:'acid-rc-ghost', 'aria-hidden':true }),
      h('div', { className:'acid-rc-warn', 'aria-hidden':true }, h('b', null, '⚠ METASTABLE · CORE TEMPERATURE RISING')), h('i', { className:'acid-rc-crt', 'aria-hidden':true }),
      h('div', { className:'acid-rc-hud', 'aria-hidden':true },
        h('div', { className:'acid-rc-led' }, h('b', { className:'acid-rc-num' }), h('small', null, 'EFFORT')),
        h('div', { className:'acid-rc-state' }, h('small', null, 'CORE STATE'), h('b', { className:'acid-rc-word' }), h('i', { className:'acid-rc-bar' }, h('em')))),
      h('div', { className:'acid-reason-rail' }, h('div', { className:'acid-reason-track','aria-hidden':true }),
        h('input', { ref: range, id:`${id}-range`, type:'range', min:0, max:Math.max(0,snapshot.levels.length-1), step:0.01,
          value:Math.max(0,shownIndex), disabled:disabled || snapshot.levels.length < 2,
          'aria-label':t('models.effort'), 'aria-valuetext':label ?? '',
          onPointerDown:event=>{dragging.current=true;event.currentTarget.setPointerCapture(event.pointerId);},
          onChange:event=>{const value=Number(event.target.value);setDraft(value);if(!dragging.current)commitEffort(value);},
          onPointerUp:event=>{dragging.current=false;commitEffort(event.currentTarget.value);},
          onKeyUp:event=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key))commitEffort(event.currentTarget.value);},
          onPointerCancel:()=>{dragging.current=false;setDraft(null);},
          onBlur:event=>{if(dragging.current){dragging.current=false;commitEffort(event.currentTarget.value);}} })),
      h('div', { className:'acid-reason-levels', 'aria-hidden':true }, ...snapshot.levels.map((level,i)=>h('span',{key:level.id??'default','data-current':i===visual.nearest?'':undefined},level.name))),
      h('i', { className:'acid-rc-hazard top', 'aria-hidden':true }), h('i', { className:'acid-rc-hazard bottom', 'aria-hidden':true }))
      : h('p', { className:'acid-model-notice' }, t('models.none')),
    snapshot.index < 0 && snapshot.levels.length ? h('p',{className:'acid-model-notice'},t('models.unavailable')) : null,
    (error || state.error) ? h('div', { className:'acid-model-error', role:'alert' }, error || state.error,
      h('button',{type:'button',disabled:busy,onClick:()=>{setError('');load();}},t('models.retry'))) : null,
    optionsRow(),
    h('footer', { className:'acid-model-note', role:'status' }, busy ? t('models.saving') : t('models.next'))) : null;
  return h('div', { ref: anchor, className:'acid-model-controls', 'data-model-provider':state.current?.provider,
    'data-model-id':state.current?.model, 'data-model-effort':snapshot.effort, 'data-model-status':state.status, 'data-energy-motion':motion },
    h('button', { ref:modelButton, type:'button', className:'acid-model-trigger', disabled,
      'aria-label':`${t('models.model')}：${modelLabel}`, title:modelLabel, 'aria-expanded':open, 'aria-controls':open?id:undefined,
      onClick:event=>toggle('model',event.currentTarget) }, h(ModelGlyph), h('span',{className:'acid-model-name'},modelLabel), h(ModelGlyph,{kind:'chevron'})),
    snapshot.effortLabel !== undefined ? h('button', { ref:effortButton, type:'button', className:'acid-effort-trigger', disabled,
      'data-max':snapshot.max?'':undefined, 'data-rc':snapshot.index>=0?String(Math.round(rcState(snapshot.levels[snapshot.index])[1])):undefined, 'aria-label':`${t('models.effort')}：${snapshot.effortLabel}`, 'aria-expanded':open, 'aria-controls':open?id:undefined,
      onClick:event=>toggle('effort',event.currentTarget) }, null,
      h(ModelGlyph,{kind:'effort'}),h('span',null,snapshot.effortLabel),h(ModelGlyph,{kind:'chevron'})) : null,
    modal ? createPortal(modal, document.body) : null);
}

function installModelControls(ctx, useAppearance) {
  if (typeof ctx.inject !== 'function') return;
  ctx.inject(['modelDirectories','sessions','remote','remote.session'], scope => {
    scope.slots.inject('conversation.input.model', () => scope.slots.register({
      name:'conversation.input.model', id:'industrial.model-controls', locale:'industrial.acid', priority:-100,
      // Declaring the child slot is what makes the host hand renderSlot to this component; without
      // it, plugins bound to conversation.input.model.options never render.
      children:{'conversation.input.model.options':{kind:'list',scope:'session'}},
      inject:sessionId => {
        const directory = scope.modelDirectories.directoryFor(sessionId);
        const available = scope.sessions.subagentAddress(sessionId) === undefined;
        return { available, directory:directory.store, useAppearance,
          load:()=>{if(available)directory.load().catch(()=>{});},
          select:selection=>available?directory.select(selection):Promise.resolve(undefined) };
      }
    }, IndustrialModelControls));
  });
}
