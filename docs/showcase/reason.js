/* Reasoning effort as rampancy — concept study, v2.
   The meter is an AI core. More effort = more rings, faster, less stable; at Max the core tears
   itself apart. Dragging leaves a trail and throws sparks; crossing a level "clicks" with a pulse.
   Each level lands with its own moment: Off powers down like a CRT, Low boots with a scan, High
   raises an overheat warning, Max detonates across the whole window and stays rampant. */
(() => {
  const $ = s => document.querySelector(s), html = document.documentElement;
  const STATES = { off: ['DORMANT', 0], low: ['STABLE', 1], medium: ['STABLE+', 1.5], high: ['METASTABLE', 2], max: ['RAMPANT', 3] };
  const SETS = {
    4: [{ id: 'off', name: 'Off' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }, { id: 'max', name: 'Max' }],
    3: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Med' }, { id: 'high', name: 'High' }]
  };
  let levels = SETS[4], value = 2, shown = -1, motion = 'full', settle = null, flicker = 0, tremor = 0, marching = [];
  let pulses = [], sparks = [], trail = [], drops = [], rings = [], bootAt = -1e9, powerAt = -1e9, lastInput = null;
  const meter = $('.rs-meter'), popover = $('.rs-popover'), range = $('.rs-range'), field = $('.rs-field'), ctx = field.getContext('2d');
  const fx = $('.rs-fx'), fctx = fx.getContext('2d'), stamp = $('.rs-stamp'), frameEl = $('.rs-frame'), warn = $('.rs-warn'), crt = $('.rs-crt'), ghostWord = $('.rs-ghost-word');
  const led = $('.rs-led-num'), word = $('.rs-word'), bar = $('.rs-bar em'), readout = $('.rs-readout'), ticks = $('.rs-ticks');
  const chipBars = [...document.querySelectorAll('.rs-chip-bars i')], chipLabel = $('.rs-chip-label');
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const hash = (a, b) => { let h = Math.imul(a ^ Math.imul(b, 0x9E3779B1), 0x85EBCA6B) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xC2B2AE35) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const stateOf = level => STATES[level.id] ?? ['ONLINE', 1];
  function rampancy(v) {
    const lo = Math.floor(clamp(v, 0, levels.length - 1)), hi = Math.min(levels.length - 1, lo + 1), k = v - lo;
    return stateOf(levels[lo])[1] * (1 - k) + stateOf(levels[hi])[1] * k;
  }
  const tone = () => getComputedStyle(html).getPropertyValue('--rs-c').trim() || '#FF4FD8';
  const full = () => motion === 'full';

  /* ── geometry ── */
  let W = 0, H = 0, FW = 0, FH = 0;
  const M = 40, P = 8, L = 4;
  function size() {
    const r = field.getBoundingClientRect(), dpr = devicePixelRatio || 1; W = r.width; H = r.height;
    field.width = W * dpr; field.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    FW = innerWidth; FH = innerHeight; fx.width = FW * dpr; fx.height = FH * dpr; fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const inner = () => ({ ix: M, iy: M, iw: W - M * 2, ih: H - M * 2 });
  const thumbX = v => { const { ix, iw } = inner(); return ix + 28 + (iw - 56) * (v / Math.max(1, levels.length - 1)); };
  const trackY = () => { const { iy, ih } = inner(); return iy + ih - 46; };

  /* ── the meter ── */
  function draw(t) {
    const r = rampancy(value), live = motion !== 'off', tick = live ? t : 0;
    const g = smooth((r - 1) / 1.2), gl = full() ? smooth((r - 1.8) / 1.2) : 0, ov = full() ? smooth((r - 2.5) / .5) : 0;
    const { ix, iy, iw, ih } = inner(), y0 = iy + 146, half = 26, tx = thumbX(value), ty = trackY();
    const amp = .08 + .9 * smooth(r / 2.4), speed = .0016 + .0042 * r;
    // Power-down squeezes the field into a line; boot reveals it behind a scan.
    const pk = clamp((tick - powerAt) / 520), squeeze = pk < 1 ? 1 - smooth(pk) * .92 : 1;
    const bk = clamp((tick - bootAt) / 480), scanX = bk < 1 ? ix + iw * bk : Infinity;
    ctx.clearRect(0, 0, W, H);
    const ps = Array.from({ length: L * 2 }, () => new Path2D());
    const dot = (x, y, a, hot, s = 1) => { if (a < .04) return; const lv = Math.min(L - 1, a * L | 0), rad = (1 + 2 * (lv + 1) / L) * s, p = ps[lv + (hot ? L : 0)]; p.moveTo(x + rad, y); p.arc(x, y, rad, 0, 7); };
    for (let y = P / 2; y < H; y += P) {
      const row = Math.round(y / P), inside = y > iy && y < iy + ih;
      const slot = Math.floor(tick / 110), shift = gl && hash(row, slot) > 1 - .32 * gl ? (hash(row + 5, slot) - .5) * 90 * gl : 0;
      for (let x = P / 2; x < W; x += P) {
        const inX = x > ix && x < ix + iw;
        if (!(inside && inX)) { if (ov && y > iy && hash(x * 31 + y, Math.floor(tick / 130)) > 1 - .12 * ov) dot(x, y, .5 + .5 * ov, true); continue; }
        if (x > scanX) continue;
        const sx = x + shift, col = Math.round(sx / P), hud = y < iy + 100 && x > ix + 150;
        let a = .05;
        const phase = (((col - tick * speed * 8) % 26) + 26) % 26, pulse = phase < 1.5 ? 1 : phase < 3 ? .55 : .18 + .12 * Math.sin(col * .4 - tick * speed);
        const noise = hash(col, Math.floor(tick / (150 - 90 * g)));
        const h = amp * (pulse * (1 - g) + noise * g) * squeeze, d = Math.abs(y - y0) / half;
        if (d < h) a = .3 + .7 * (1 - d / Math.max(h, .001));
        if (r < .7 && Math.abs(y - y0) < P / 2) a = Math.max(a, (.18 + .22 * (.5 + .5 * Math.sin(tick / 800))) * (1 - r / .7) + .1);
        if (ov && !hud) a = Math.min(1, a + .25 * ov * hash(col * 7 + row, Math.floor(tick / 90)));
        if (hud) a *= .3;
        dot(x, y, a, sx <= tx);
      }
      if (bk < 1 && inside) dot(scanX, y, 1, true, 1.3);
    }
    // The core: rings of dots, more and faster with effort, flung apart when rampant.
    const cx = ix + 76, cy = iy + 76, ringCount = clamp(1 + r, 1, 4);
    for (let k = 0; k < 4; k++) {
      const vis = clamp(ringCount - k), R = 16 + k * 15; if (vis <= 0) continue;
      const n = 10 + k * 7, rot = tick * .0005 * (.3 + r * .9) * (k % 2 ? -1 : 1);
      for (let i = 0; i < n; i++) {
        if (i % (4 + k) === 0) continue;
        const slot = Math.floor(tick / 120), jit = (hash(i + k * 97, slot) - .5) * 10 * g, fling = ov * hash(i * 3 + k, Math.floor(tick / 200)) * 36;
        const ang = i / n * Math.PI * 2 + rot, rr = (R + jit + fling) * squeeze;
        dot(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, vis * (.45 + .55 * (k / 3)), k <= r);
      }
    }
    const heart = r < .5 ? .25 + .15 * Math.sin(tick / 800) : r > 2.6 && full() ? (Math.floor(tick / 400) % 2 ? 1 : .55) : .6 + .4 * Math.sin(tick / (500 - 120 * r));
    for (let yy = -8; yy <= 8; yy += 4) for (let xx = -8; xx <= 8; xx += 4) if (xx * xx + yy * yy <= 72) dot(cx + xx, cy + yy, heart * squeeze, r >= 1);
    if (full() && r > 2.6 && Math.random() < .25) { const a = Math.random() * Math.PI * 2; sparks.push({ x: cx + Math.cos(a) * 62, y: cy + Math.sin(a) * 62, vx: Math.cos(a) * .25, vy: Math.sin(a) * .25 - .05, t: tick }); }
    // Detent pulses: crossing a level clicks a column of light through the meter.
    pulses = pulses.filter(p => tick - p.t < 320);
    for (const p of pulses) { const k = (tick - p.t) / 320; for (let y = iy + 6; y < iy + ih; y += P) dot(p.x, y, 1 - k, true, 1.2); }
    trail = trail.filter(g2 => tick - g2.t < 260);
    sparks = sparks.filter(s => tick - s.t < 900);
    const c = tone();
    ps.forEach((p, i) => { ctx.globalAlpha = .3 + .7 * ((i % L) + 1) / L; ctx.fillStyle = i >= L ? c : '#8C908E'; ctx.fill(p); });
    // Drag trail: ghost thumbs fading behind a fast drag. Sparks: thrown from the thumb and the core.
    ctx.strokeStyle = c; ctx.lineWidth = 2;
    for (const g2 of trail) { const k = (tick - g2.t) / 260; ctx.globalAlpha = (1 - k) * .6; ctx.strokeRect(g2.x - 9, ty - 9, 18, 18); }
    ctx.fillStyle = c;
    for (const s of sparks) { const age = tick - s.t, x = s.x + s.vx * age, y = s.y + s.vy * age + .0004 * age * age; ctx.globalAlpha = 1 - age / 900; ctx.fillRect(x, y, 3, 3); }
    // Cipher rain: their script pours out of the band once the core is past metastable.
    if (gl > .25) {
      const want = Math.round(28 * gl);
      while (drops.length < want) drops.push({ x: ix + 150 + Math.random() * (iw - 160), y: iy + 110 + Math.random() * (ih - 150), v: 40 + Math.random() * 90, ch: 'ABCDEFGHJKLMNPRSTVWXZ'[Math.random() * 21 | 0], t: tick });
      drops = drops.slice(0, want);
      ctx.font = '13px "Acid Cipher"';
      for (const drop of drops) { const yy = drop.y - (tick - drop.t) * drop.v / 1000; if (yy < iy + 104) { drop.y = iy + ih - 50 - Math.random() * 20; drop.t = tick; drop.x = ix + 150 + Math.random() * (iw - 160); } ctx.globalAlpha = .35 + .5 * gl; ctx.fillText(drop.ch, drop.x, yy); }
    } else drops = [];
    ctx.globalAlpha = 1;
    drawFx(tick);
  }
  // Window-wide layer: the Max detonation's rings.
  function drawFx(tick) {
    fctx.clearRect(0, 0, FW, FH);
    rings = rings.filter(ring => tick - ring.t < 1000); if (!rings.length) return;
    const c = tone(), G = 12;
    for (const ring of rings) {
      const k = (tick - ring.t) / 1000, D = Math.hypot(FW, FH), R1 = (1 - (1 - Math.min(1, k * 1.4)) ** 3) * D, R2 = (1 - (1 - clamp(k * 1.4 - .2)) ** 3) * D * .9;
      const p1 = new Path2D(), p2 = new Path2D();
      for (let y = G / 2; y < FH; y += G) for (let x = G / 2; x < FW; x += G) {
        const d = Math.hypot(x - ring.x, y - ring.y);
        if (Math.abs(d - R1) < 24) { const s = 1.2 + 3 * (1 - Math.abs(d - R1) / 24); p1.moveTo(x + s, y); p1.arc(x, y, s, 0, 7); }
        else if (R2 > 0 && Math.abs(d - R2) < 8) { p2.moveTo(x + 1.6, y); p2.arc(x, y, 1.6, 0, 7); }
      }
      fctx.globalAlpha = 1 - k; fctx.fillStyle = c; fctx.fill(p1); fctx.globalAlpha = (1 - k) * .7; fctx.fillStyle = '#ECECE8'; fctx.fill(p2);
    }
    fctx.globalAlpha = 1;
  }
  /* ── the "+" grid behind everything ──
     Same cells as the chrome's background (56 px, centres at 20 + 56n), redrawn so they can react:
     a heartbeat ripples out from the panel, crosses near the thumb turn toward it while you drag,
     every detent and every release sends a wave through the field, and Max turns them into ×. */
  const gridCv = $('.rs-grid'), gctx = gridCv.getContext('2d'), CELL = 56;
  let waves = [], lastBeat = -1e9, dragAt = -1e9, offAt = -1e9, spreadAt = -1e9, unspreadAt = -1e9, rampant = false;
  function sizeGrid() { const dpr = devicePixelRatio || 1; gridCv.width = innerWidth * dpr; gridCv.height = innerHeight * dpr; gctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  const wave = (x, y, { s = .5, v = .9, w = 60, push = 0, color = null } = {}) => waves.push({ t: performance.now(), x, y, s, v, w, push, color });
  const panelCentre = () => { const r = popover.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const thumbPoint = (v = value) => { const r = range.getBoundingClientRect(); return [r.left + 9 + (r.width - 18) * (v / Math.max(1, levels.length - 1)), r.top + r.height / 2]; };
  function drawGrid(tick) {
    gctx.clearRect(0, 0, innerWidth, innerHeight);
    const r = rampancy(value), id = levels[shown]?.id, [pcx, pcy] = panelCentre(), [thx, thy] = thumbPoint(), c = tone();
    // Heartbeat: none when dormant, faster and stronger toward rampancy.
    if (r >= .5 && tick - lastBeat > 2600 - 600 * r) { lastBeat = tick; wave(pcx, pcy, { s: .25 + .2 * r, v: .45 + .15 * r, w: 70 }); }
    waves = waves.filter(w => tick - w.t < 2600);
    const g = full() ? smooth((r - 1.2) / 1.5) : 0, drag = clamp(1 - (tick - dragAt) / 500);
    const spread = rampant ? (tick - spreadAt) * 1.5 : -1, unspread = rampant ? 1 : clamp(1 - (tick - unspreadAt) / 450);
    const offR = id === 'off' ? (tick - offAt) * 1.3 : -1;
    gctx.lineWidth = 1;
    for (let j = 0, y = 20.5; y < innerHeight + CELL; j++, y += CELL) for (let i = 0, x = 20; x < innerWidth + CELL; i++, x += CELL) {
      const d = Math.hypot(x - pcx, y - pcy);
      let glow = 0, push = 0, warm = 0;
      for (const w of waves) {
        const age = tick - w.t, k = (Math.hypot(x - w.x, y - w.y) - age * w.v) / w.w, e = Math.exp(-k * k) * (1 - age / 2600);
        if (w.color) warm = Math.max(warm, w.s * e); else glow += w.s * e;
        push += w.push * e;
      }
      // Lights out behind the Off wave.
      const base = offR >= 0 && d < offR ? .035 : .09;
      // Max: crosses turn to × outward from the panel and stay that way while rampant.
      const turn = rampant ? smooth((spread - d) / 240) : unspreadAt > 0 ? unspread : 0;
      let rot = turn * Math.PI / 4;
      // Dragging: crosses near the thumb swing an arm toward it, like filings round a magnet.
      const td = Math.hypot(thx - x, thy - y), pull = drag * Math.exp(-td / 260);
      if (pull > .01) { const a = Math.atan2(thy - y, thx - x), m = ((a % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2); rot += (m > Math.PI / 4 ? m - Math.PI / 2 : m) * pull; glow += pull * .5; }
      // Metastable and up: crosses near the panel twitch.
      if (g) rot += (hash(i * 131 + j, Math.floor(tick / 160)) - .5) * .35 * g * Math.exp(-d / 500);
      const ox = push ? (x - pcx) / (d || 1) * 18 * push : 0, oy = push ? (y - pcy) / (d || 1) * 18 * push : 0;
      const a = Math.min(1, base + glow * .9 + warm * .9 + turn * .5), arm = 5.5 * (1 + Math.min(1.2, glow + warm) * .9 + turn * .45);
      gctx.globalAlpha = a;
      gctx.strokeStyle = warm > glow && warm > .05 ? '#FFB000' : glow > .06 || turn > .05 ? c : '#ffffff';
      // High and up: now and then a cross is their glyph for a moment.
      if (g > .2 && full() && hash(i * 7 + j * 911, Math.floor(tick / 150)) > 1 - .012 * g) { gctx.fillStyle = c; gctx.font = '12px "Acid Cipher"'; gctx.fillText('ABCDEFGHJKLMNPRSTVWXZ'[(i + j * 3) % 21], x - 4 + ox, y + 4 + oy); continue; }
      const cs = Math.cos(rot) * arm, sn = Math.sin(rot) * arm, cx2 = x + ox, cy2 = y + oy;
      gctx.beginPath(); gctx.moveTo(cx2 - cs, cy2 - sn); gctx.lineTo(cx2 + cs, cy2 + sn); gctx.moveTo(cx2 + sn, cy2 - cs); gctx.lineTo(cx2 - sn, cy2 + cs); gctx.stroke();
    }
    gctx.globalAlpha = 1;
  }

  let frame = 0;
  const loop = now => { draw(now); drawGrid(now); frame = requestAnimationFrame(loop); };
  function start() {
    cancelAnimationFrame(frame);
    // With motion off the plain CSS grid is shown and nothing reacts.
    html.toggleAttribute('data-rs-grid', motion !== 'off');
    if (motion === 'off') { gctx.clearRect(0, 0, innerWidth, innerHeight); draw(0); } else frame = requestAnimationFrame(loop);
  }

  /* ── readouts ── */
  function decode(el, text) {
    el.textContent = ''; const cells = [...text].map(ch => { const cell = document.createElement('i'); cell.textContent = ch; if (motion !== 'off') cell.dataset.cipher = ''; el.append(cell); return cell; });
    cells.forEach((cell, i) => setTimeout(() => { delete cell.dataset.cipher; }, 40 + i * 45));
  }
  function flip(el, text) {
    if (motion === 'off') { el.textContent = text; return; }
    [0, 1, 2].forEach(k => setTimeout(() => { el.textContent = [...text].map(() => '0123456789'[Math.random() * 10 | 0]).join(''); }, k * 45));
    setTimeout(() => { el.textContent = text; el.animate([{ '--r': '3.2px' }, { '--r': '2.3px' }], { duration: 120, easing: 'steps(2,end)' }); }, 140);
  }
  const shake = (node, px = 4, ms = 200) => { if (full()) node.animate([{ transform: 'none' }, { transform: `translate(${px}px,${-px / 2}px)` }, { transform: `translate(${-px * .75}px,${px / 2}px)` }, { transform: 'none' }], { duration: ms, easing: 'steps(3,end)' }); };
  function live() {
    const lo = Math.floor(value), hi = Math.min(levels.length - 1, Math.ceil(value)), frac = value - lo > .02 && value - lo < .98;
    meter.style.setProperty('--rs-p', value / Math.max(1, levels.length - 1) * 100 + '%');
    readout.textContent = frac ? `${levels[lo].name} → ${levels[hi].name}` : levels[Math.round(value)].name;
    bar.style.width = rampancy(value) / 3 * 100 + '%';
  }

  /* ── the release moments ── */
  function stopRampant() { if (rampant) { rampant = false; unspreadAt = performance.now(); } clearInterval(flicker); clearInterval(tremor); marching.forEach(a => a.cancel()); marching = []; delete popover.dataset.rampant; }
  function release(id) {
    if (motion === 'off') return;
    const now = performance.now();
    const [pcx, pcy] = panelCentre();
    if (id === 'off') {
      powerAt = now; offAt = now; wave(pcx, pcy, { s: .6, v: 1.3, w: 50 });
      crt.animate([{ opacity: 0, transform: 'scaleY(1)' }, { opacity: .8, transform: 'scaleY(.02)', offset: .45 }, { opacity: .8, transform: 'scaleY(.02) scaleX(.03)', offset: .85 }, { opacity: 0, transform: 'scaleY(.02) scaleX(0)' }], { duration: 560, easing: 'steps(8,end)' });
    }
    if (id === 'low' || id === 'medium') { bootAt = now; wave(pcx, pcy, { s: .9, v: 1.1, w: 80 }); }
    if (id === 'high') {
      wave(pcx, pcy, { s: 1, v: 1, w: 70, color: 'amber' });
      warn.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)', offset: .12 }, { clipPath: 'inset(0 0 0 0)', offset: .86 }, { clipPath: 'inset(0 0 0 100%)' }], { duration: 1900, easing: 'steps(20,end)' });
      shake(meter, 3);
    }
    if (id === 'max') {
      const r = range.getBoundingClientRect(), sx = r.right - 10, sy = r.top + r.height / 2;
      if (full()) {
        rings.push({ t: now, x: sx, y: sy }); setTimeout(() => rings.push({ t: performance.now(), x: sx, y: sy }), 180);
        popover.animate([{ transform: 'none', filter: 'none' }, { transform: 'translate(7px,-3px) skewX(-5deg)', filter: 'drop-shadow(5px 0 #FF2D3A) drop-shadow(-5px 0 #00D1E0)' }, { transform: 'translate(-6px,3px) skewX(3deg)', filter: 'drop-shadow(-4px 0 #FF2D3A) drop-shadow(4px 0 #00D1E0)' }, { transform: 'none', filter: 'none' }], { duration: 300, easing: 'steps(4,end)' });
        frameEl.animate([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 900, easing: 'steps(6,end)' });
      }
      stamp.animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(2.6) rotate(-4deg)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1) rotate(-2deg)', offset: .18 }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1.04) rotate(-2deg)', offset: .7 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(.5) rotate(0)' }], { duration: 1100, easing: 'steps(10,end)' });
      // Rampant idle: the frame marches, the panel shudders now and then, the chip's bars trade places.
      popover.dataset.rampant = ''; rampant = true; spreadAt = now; wave(sx, sy, { s: 1.2, v: 1.6, w: 90, push: full() ? 1 : 0 });
      marching = [...document.querySelectorAll('.rs-hazard')].map((h, i) => h.animate([{ backgroundPosition: '0 0' }, { backgroundPosition: `${i ? -28 : 28}px 0` }], { duration: 700, iterations: Infinity }));
      if (full()) tremor = setInterval(() => shake(popover, 2, 160), 1700);
      let k = 0; flicker = setInterval(() => { k++; chipBars.forEach((b, j) => b.toggleAttribute('data-on', (j + k) % 3 !== 0)); }, 420);
    }
  }
  function commit(i) {
    live();
    if (i === shown) return;
    const level = levels[i], [state, r] = stateOf(level); shown = i;
    meter.dataset.level = level.id;
    flip(led, String(i).padStart(2, '0')); decode(word, state); ghostWord.textContent = state;
    ticks.querySelectorAll('li').forEach((li, k) => li.toggleAttribute('data-on', k === i));
    chipBars.forEach((b, k) => b.toggleAttribute('data-on', k < Math.round(r))); chipLabel.textContent = level.name;
    stopRampant(); release(level.id);
    if (motion === 'off') draw(0);
  }
  function snap() {
    const target = Math.round(value), from = value, t0 = performance.now(), D = motion === 'off' ? 0 : 160;
    cancelAnimationFrame(settle);
    const step = now => { const k = D ? clamp((now - t0) / D) : 1; value = from + (target - from) * Math.ceil(k * 4) / 4; range.value = value; live(); if (motion === 'off') draw(0); if (k < 1) settle = requestAnimationFrame(step); else commit(target); };
    settle = requestAnimationFrame(step);
  }
  function onInput() {
    const prev = value, now = performance.now(); value = +range.value; live();
    if (motion !== 'off') {
      // Crossing a level boundary clicks.
      for (let k = Math.ceil(Math.min(prev, value)); k <= Math.floor(Math.max(prev, value)); k++) if (k !== prev) { pulses.push({ x: thumbX(k), t: now }); shake(meter, 2, 120); const [wx, wy] = thumbPoint(k); wave(wx, wy, { s: .6, v: .9, w: 40 }); }
      // A fast drag leaves a trail; above High it throws sparks.
      const v = Math.abs(thumbX(value) - thumbX(prev)) / Math.max(1, now - (lastInput ?? now - 16));
      if (v > .25) trail.push({ x: thumbX(value), t: now });
      if (full() && rampancy(value) > 1.6) for (let k = 0; k < Math.min(6, v * 4); k++) sparks.push({ x: thumbX(value), y: trackY(), vx: (Math.random() - .5) * .3, vy: -Math.random() * .35, t: now });
    }
    lastInput = now; dragAt = now;
    if (motion === 'off') draw(0);
  }
  range.addEventListener('input', onInput);
  range.addEventListener('change', snap);
  range.addEventListener('pointerup', snap);

  function setup(set) {
    levels = SETS[set]; shown = -1; range.max = String(levels.length - 1);
    ticks.innerHTML = levels.map((l, i) => `<li style="left:${i / (levels.length - 1) * 100}%">${l.name}</li>`).join('');
    ticks.querySelectorAll('li').forEach((li, i) => li.addEventListener('click', () => { value = i; range.value = i; snap(); }));
    value = Math.min(levels.length - 1, levels.findIndex(l => l.id === 'high')); range.value = value; commit(value);
  }
  document.querySelector('.rs-controls').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    const group = b.dataset.tone ? 'tone' : b.dataset.set ? 'set' : 'motion';
    b.parentElement.querySelectorAll(`[data-${group}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (b.dataset.tone) { html.style.setProperty('--rs-c', b.dataset.tone); if (motion === 'off') draw(0); }
    if (b.dataset.set) setup(b.dataset.set);
    if (b.dataset.motion) { motion = b.dataset.motion; shown = -1; commit(Math.round(value)); start(); }
  });
  // Test hooks: drive the range as a drag would, then release.
  window.__rsSet = v => { range.value = v; onInput(); };
  window.__rsSnap = snap;
  html.style.setProperty('--rs-c', '#FF4FD8');
  addEventListener('resize', () => { size(); sizeGrid(); if (motion === 'off') draw(0); });
  size(); sizeGrid(); setup(4); start();
})();
