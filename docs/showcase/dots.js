/* Dot-matrix motion study. Quiet until something happens; every effect is tied to an event:
     FIELD  the reading area hides a 14 px dot matrix under the "+" grid. Send pushes a ring out of
            the composer, streaming leaves a trail at the writing point, done sweeps a scan band.
     RATE   a 24×5 dot meter beside today's token count in the HUD: flat while idle, the live token
            rate as a moving bar graph while a session runs.
     FLIP   switching workspace breaks the number into dots and relights the new one row by row,
            in step with the stage mask, ending on the exact glyph.
   Motion levels follow the skin: FULL all three, QUIET meter + flip only, OFF nothing (also when
   the system asks for reduced motion). Frames run only while some dot is still lit. */
(() => {
  const html = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let level = 'full';
  document.fonts?.load?.('10px "Acid Cipher"').catch(() => {});
  const allowed = kind => !still.matches && level !== 'off' && (level === 'full' || kind !== 'field');
  const wsColor = () => getComputedStyle(html).getPropertyValue('--acid-ws-context').trim() || '#C5FA31';
  const rgb = hex => { const n = parseInt(hex.replace('#', '').slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };

  /* ───────── FIELD ───────── */
  const host = document.querySelector('.mP3x-q_centerCol');
  host.style.isolation = 'isolate';
  const field = document.createElement('canvas');
  field.className = 'dots-field';
  host.prepend(field);
  // The CSS grid puts its crosses at 20 + 56k (56 px tile, -8 px offset); a 14 px lattice offset by
  // 6 px lands every fourth dot exactly on a cross.
  const PITCH = 14, DOT = 2, OFF = 6, at = i => i * PITCH + OFF;
  let cols = 0, rows = 0, energy = new Float32Array(0), fctx = field.getContext('2d'), fw = 0, fh = 0;
  function sizeField() {
    const r = host.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
    fw = r.width; fh = r.height;
    field.width = Math.round(fw * dpr); field.height = Math.round(fh * dpr);
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(fw / PITCH); rows = Math.ceil(fh / PITCH);
    energy = new Float32Array(cols * rows);
  }
  new ResizeObserver(sizeField).observe(host);
  const waves = [];            // {kind:'ring'|'scan', x, y, t0}
  let stream = null;           // {x, y, vx, line}
  const local = el => { const a = el.getBoundingClientRect(), b = host.getBoundingClientRect(); return { x: a.left - b.left + a.width / 2, y: a.top - b.top, w: a.width, h: a.height }; };
  function feed(now) {
    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i], t = (now - w.t0) / 1000;
      if (w.kind === 'ring') {
        const r = t * 900, band = 46;
        if (r > Math.hypot(fw, fh)) { waves.splice(i, 1); continue; }
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
          const d = Math.hypot(at(x) - w.x, at(y) - w.y) - r;
          if (d > -band && d < band * .35) { const k = y * cols + x; energy[k] = Math.max(energy[k], (1 - Math.abs(d) / band) * (1 - t * .45)); }
        }
      } else {
        const yPos = t * 1100 - 40;
        if (yPos > fh + 40) { waves.splice(i, 1); continue; }
        for (let y = 0; y < rows; y++) { const d = Math.abs(at(y) - yPos); if (d < 34) for (let x = 0; x < cols; x++) { const k = y * cols + x; energy[k] = Math.max(energy[k], (1 - d / 34) * (x % 4 === 0 ? 1 : .7)); } }
      }
    }
    if (stream) {
      stream.x += stream.vx;
      if (stream.x > stream.right) { stream.x = stream.left; stream.y += 18; if (stream.y > stream.bottom) stream.y = stream.top; }
      const cx = Math.round((stream.x - OFF) / PITCH), cy = Math.round((stream.y - OFF) / PITCH);
      for (let n = 0; n < 5; n++) {
        const x = cx - Math.floor(Math.random() * 6), y = cy + Math.floor(Math.random() * 3) - 1;
        if (x >= 0 && y >= 0 && x < cols && y < rows) energy[y * cols + x] = Math.max(energy[y * cols + x], .55 + Math.random() * .45);
      }
    }
  }
  function drawField() {
    fctx.clearRect(0, 0, fw, fh);
    const [r, g, b] = rgb(wsColor());
    let lit = false;
    for (let k = 0; k < energy.length; k++) {
      const v = energy[k];
      if (v < .02) { energy[k] = 0; continue; }
      lit = true;
      const x = at(k % cols), y = at(Math.floor(k / cols));
      // Where the matrix meets the "+" grid (every 4th dot), the node flashes as a cross.
      const node = (x - 20) % 56 === 0 && (y - 20) % 56 === 0;
      fctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, v) * (node ? 1 : .75)})`;
      if (node) { fctx.fillRect(x - 5, y, 11, 1); fctx.fillRect(x, y - 5, 1, 11); }
      else fctx.fillRect(x, y, DOT, DOT);
      energy[k] = v * .88;
    }
    return lit;
  }

  /* ───────── RATE ───────── */
  const fieldsRow = document.querySelector('[data-hud-fields]');
  const rate = document.createElement('canvas');
  rate.className = 'dots-rate'; rate.width = 144; rate.height = 30; rate.setAttribute('aria-hidden', 'true');
  const rctx = rate.getContext('2d'); rctx.scale(2, 2);
  const RC = 24, RR = 5, RP = 3;
  let running = false, history = new Array(RC).fill(0), lastTick = 0, drift = .55;
  // The HUD fields are re-rendered on every activity change; put the meter back after the TOKENS value.
  const placeRate = () => {
    const tokens = [...fieldsRow.querySelectorAll('.acid-hud-field')].find(f => /TOKENS/.test(f.textContent));
    const value = tokens?.querySelector('b');
    if (value && rate.parentNode !== value) { value.classList.add('dots-rate-host'); value.append(rate); }
  };
  new MutationObserver(placeRate).observe(fieldsRow, { childList: true, subtree: true });
  placeRate();
  function drawRate(now) {
    if (running && now - lastTick > 90) {
      lastTick = now;
      drift = Math.max(.15, Math.min(1, drift + (Math.random() - .5) * .35));
      history.push(drift); history.shift();
    }
    if (!running && history.some(v => v > 0) && now - lastTick > 60) { lastTick = now; history.push(0); history.shift(); }
    const [r, g, b] = rgb(wsColor());
    rctx.clearRect(0, 0, RC * RP, RR * RP);
    for (let x = 0; x < RC; x++) {
      const h = Math.round(history[x] * RR);
      for (let y = 0; y < RR; y++) {
        const on = RR - 1 - y < h || (y === RR - 1);
        rctx.fillStyle = on ? (RR - 1 - y < h ? `rgb(${r},${g},${b})` : 'rgba(236,236,232,.35)') : 'rgba(255,255,255,.07)';
        rctx.fillRect(x * RP, y * RP, 2, 2);
      }
    }
    return running || history.some(v => v > 0);
  }

  /* ───────── FLIP · the workspace number, choreographed with the stage mask ─────────
     Works on the real digits, never a redrawn copy. A dot-lattice mask breaks the number into
     LEDs; at the end the dots grow until they touch, which is exactly the unmasked glyph, so
     dropping the mask changes nothing — no snap at the end. It replaces the masthead's digit
     "calibration" roll and runs against the 4-column stage mask (full motion: covered 240 ms,
     reveal 330 ms, gone 600 ms; the mask's number column is printed in the same dots):
       0–80     the old number breaks into dots
       60–240   the scan line sweeps left → right and wipes the old dots
       240–470  the new number lights row by row, the leading rows in the new workspace colour
       470–560  the dots grow and merge into the solid number
     Quiet motion runs the same score at 45 % length; off swaps instantly. */
  const core = window.showcaseCore;
  const stageMotion = core.createAcceptedMotionController(() => (still.matches || level === 'off') ? 'off' : level);
  const context = document.querySelector('.acid-masthead .acid-context');
  const liveCounter = () => context.querySelector('.workspace-counter:not(.dots-led-clone)');
  const activeIndex = () => document.querySelector('.GAkraW_groupSection[data-acid-ws-active]')?.dataset.demoIndex;
  const TILE = 6, R_DOT = 1.6, R_FULL = 4.7;
  const dots = r => `radial-gradient(circle at ${TILE / 2}px ${TILE / 2}px, #000 ${r}px, transparent ${r + .6}px)`;
  const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
  function setMask(el, layers) {
    if (!layers) { for (const p of ['maskImage', 'maskSize', 'maskRepeat', 'maskComposite']) el.style[p] = ''; return; }
    el.style.maskImage = layers.map(l => l[0]).join(',');
    el.style.maskSize = layers.map(l => l[1]).join(',');
    el.style.maskRepeat = layers.map(l => l[2]).join(',');
    el.style.maskComposite = layers.map(() => 'intersect').join(',');
  }
  function overlay(source, className) {
    const clone = source.cloneNode(true);
    clone.classList.add('dots-led-clone', ...className.split(' '));
    clone.removeAttribute('id'); clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    const live = liveCounter();
    Object.assign(clone.style, { position: 'absolute', left: live.offsetLeft + 'px', top: live.offsetTop + 'px', width: live.offsetWidth + 'px', height: live.offsetHeight + 'px', margin: '0', pointerEvents: 'none', zIndex: '2' });
    clone.setAttribute('aria-hidden', 'true');
    context.append(clone);
    return clone;
  }
  let snapshot = liveCounter().cloneNode(true), lastActive = activeIndex(), flip = null;
  new MutationObserver(() => {
    const active = activeIndex();
    if (active === lastActive || flip?.settling) { if (!flip) snapshot = liveCounter().cloneNode(true); return; }
    lastActive = active;
    if (flip) finishFlip();
    const live = liveCounter(), old = snapshot;
    snapshot = live.cloneNode(true);
    if (!allowed('flip')) return;
    const quiet = level === 'quiet', T = 560 * (quiet ? .45 : 1);
    // The stage mask carries the same news: number column, workspace name, mark.
    // The label uses the format Masthead sends: "WS 004 · Name".
    stageMotion.revealStage('workspace', 'down-up', { number: live.textContent, label: `WS ${live.textContent} · ${document.querySelector('#workspace-name')?.textContent ?? ''}`, mark: document.querySelector('[data-hud-mark] .acid-ws-mark-host')?.innerHTML });
    const scan = document.createElement('i'); scan.className = 'dots-led-scan';
    Object.assign(scan.style, { left: live.offsetLeft + 'px', top: live.offsetTop + 'px', height: live.offsetHeight + 'px' });
    context.append(scan);
    flip = { t0: performance.now(), T, quiet, live, old: overlay(old, 'dots-led-old'), edge: overlay(live, 'dots-led-edge'), scan };
    drawFlip(flip.t0);
    kick();
  }).observe(document.querySelector('#workspace-index'), { childList: true, subtree: true, characterData: true });

  function finishFlip() {
    if (!flip) return;
    setMask(flip.live, null);
    flip.old.remove(); flip.edge.remove(); flip.scan.remove();
    flip = null;
  }
  function drawFlip(now) {
    if (!flip) return false;
    // window.__dotSlow stretches the score for frame-accurate documentation captures.
    const { T, live, old, edge, scan } = flip, t = (performance.now() - flip.t0) / (window.__dotSlow || 1), w = live.offsetWidth, h = live.offsetHeight;
    const k = t / T;
    // Old number: break into dots, then the scan line wipes them left → right.
    const wipeX = lerp(0, w, (k - .11) / .32);
    if (k < .43) setMask(old, [[dots(lerp(R_FULL, R_DOT, k / .14)), `${TILE}px ${TILE}px`, 'repeat'], [`linear-gradient(to right, transparent ${wipeX}px, #000 ${wipeX}px)`, '100% 100%', 'no-repeat']]);
    else old.style.visibility = 'hidden';
    scan.style.transform = `translateX(${wipeX}px)`;
    scan.style.opacity = k > .09 && k < .45 ? '1' : '0';
    // New number: hidden until the mask has covered, lit row by row, then the dots merge.
    const rowsK = (k - .43) / .41, rowY = Math.floor(lerp(0, h + TILE, rowsK) / TILE) * TILE;
    const r = k < .84 ? R_DOT : lerp(R_DOT, R_FULL, (k - .84) / .16);
    if (k >= 1) { finishFlip(); return false; }
    setMask(live, [[dots(r), `${TILE}px ${TILE}px`, 'repeat'], [`linear-gradient(to bottom, #000 ${k < .43 ? 0 : rowY}px, transparent ${k < .43 ? 0 : rowY}px)`, '100% 100%', 'no-repeat']]);
    // The two most recent rows glow in the new workspace colour, like a write head.
    if (k >= .43 && k < .9) { edge.style.visibility = ''; setMask(edge, [[dots(R_DOT), `${TILE}px ${TILE}px`, 'repeat'], [`linear-gradient(to bottom, transparent ${rowY - TILE * 2}px, #000 ${rowY - TILE * 2}px, #000 ${rowY}px, transparent ${rowY}px)`, '100% 100%', 'no-repeat']]); }
    else edge.style.visibility = 'hidden';
    return true;
  }

  /* ───────── MASK FACES · the number and the mark printed on the stage mask ─────────
     The workspace mask's colour column carries the new number and its last column the workspace
     mark. Both now arrive while the slabs cover the stage (full motion: column 1 covered 150 ms,
     column 4 covered 240 ms, reveal 330 ms):
       NUMBER  110–290 ms  each digit in turn flickers through two wrong digits and locks, its
                           LED dots popping large and settling. Sized to fill the column.
       LABEL   130–310 ms  the workspace name (large) and code (small), sized to the column,
                           decode letter by letter out of the Acid Cipher script.
       MARK    110–240 ms  four corner brackets close in from the column edges and lock on the mark
               140–290 ms  the mark's pixels assemble in shuffled order
               290–400 ms  a scan bar runs down the finished mark; its state extras come on last
     The mark is scaled to the largest whole multiple that fits the column, so pixels stay crisp.
     Quiet motion has only the number column, on a half-length score. */
  function dressMask(sheet) {
    // `dressed` is checked with `in`: an empty data attribute is falsy, and re-dressing a sheet
    // mutates it, which would call this again forever.
    if (sheet.dataset.kind !== 'workspace' || 'dressed' in sheet.dataset) return;
    sheet.dataset.dressed = '1';
    const pace = sheet.dataset.cols === '1' ? .5 : 1, at = (ms, fn) => setTimeout(fn, ms * pace);
    // NUMBER — read the real number before the digits start flickering through wrong ones.
    const number = sheet.querySelector('.acid-mask-number'), text = number?.textContent || '';
    if (number) {
      number.textContent = '';
      [...text].forEach((ch, k) => {
        const digit = document.createElement('i');
        digit.className = 'mask-led-digit'; digit.textContent = /\d/.test(ch) ? String((Number(ch) + 3) % 10) : ch;
        number.append(digit);
        const start = 110 + k * 55;
        at(start, () => { digit.dataset.phase = 'scramble'; });
        at(start + 30, () => { if (/\d/.test(ch)) digit.textContent = String((Number(ch) + 7) % 10); });
        at(start + 60, () => { digit.textContent = ch; digit.dataset.phase = 'lock'; });
      });
    }
    // Type is sized to its column: set at 100 px, measured, then scaled to the room left.
    const fitType = (el, maxW, maxH) => {
      el.style.fontSize = '100px';
      const r = el.getBoundingClientRect();
      const size = Math.max(12, Math.floor(100 * Math.min(maxW / r.width, maxH / r.height)));
      el.style.fontSize = size + 'px';
      return size;
    };
    if (number) {
      const col = number.closest('.acid-mask-col'), PADDING = 24;
      const size = fitType(number, col.clientWidth - PADDING * 2, col.clientHeight - 56 - PADDING);
      number.style.bottom = PADDING + 'px';
      // The LED pitch grows with the type so big numbers keep a readable dot grid.
      const tile = Math.max(8, Math.round(size / 26));
      number.style.setProperty('--led-tile', tile + 'px');
      number.style.setProperty('--led-k', String(tile / 8));
    }
    // LABEL — "WS 004 · Name" becomes two vertical lines, the name large, the code small beside it.
    // Each letter first shows in the Acid Cipher script and decodes along the reading direction.
    const label = sheet.querySelector('.acid-mask-label'), hud = label?.closest('.acid-mask-col');
    if (label && hud) {
      const [code, ...rest] = label.textContent.split(' · '), name = rest.join(' · ');
      label.textContent = '';
      const chars = [];
      const line = (value, kind) => {
        const row = document.createElement('span'); row.className = 'mask-label-line ' + kind;
        // A space inside an inline-block collapses to nothing; it becomes a fixed gap instead.
        for (const c of value) { const s = document.createElement('i'); s.className = c === ' ' ? 'mask-char mask-gap' : 'mask-char'; s.textContent = c === ' ' ? ' ' : c; row.append(s); if (c !== ' ') chars.push(s); }
        label.append(row);
      };
      // One vertical line per word: shorter lines let the name grow into the column's width.
      if (name) for (const word of name.split(/\s+/).filter(Boolean)) line(word, 'name');
      line(code, 'code');
      const PADDING = 24, cw = hud.clientWidth, chH = hud.clientHeight;
      // The barcode spans the column at the top.
      const bar = hud.querySelector('.acid-mask-barcode');
      const barH = Math.round((cw - PADDING * 2) * .2);
      if (bar) { bar.setAttribute('preserveAspectRatio', 'none'); Object.assign(bar.style, { left: PADDING + 'px', top: '34px', width: (cw - PADDING * 2) + 'px', height: barH + 'px' }); }
      Object.assign(label.style, { maxHeight: 'none', overflow: 'visible', bottom: PADDING + 'px' });
      fitType(label, cw - PADDING * 2, chH - (34 + barH + PADDING) - PADDING);
      // Lock every letter's advance to its decoded size, so the line does not change length while
      // the cipher (wider) shows, then switch the letters to cipher until their turn.
      for (const s of chars) { s.style.blockSize = ''; s.style.inlineSize = s.getBoundingClientRect().height + 'px'; s.dataset.cipher = ''; }
      chars.forEach((s, i) => at(130 + (i / Math.max(1, chars.length - 1)) * 180, () => { delete s.dataset.cipher; s.dataset.lock = ''; }));
    }
    // MARK
    const column = sheet.querySelector('.acid-mask-col[data-face=mark]'), mark = column?.querySelector('.acid-ws-mark');
    if (!column || !mark) return;
    const cw = column.clientWidth, ch = column.clientHeight, PAD = 28;
    const scale = Math.max(2, Math.floor(Math.min((cw - PAD * 2) / 34, (ch * .72) / 40)));
    column.style.setProperty('--mark-scale', String(scale));
    // Lock onto the mark's full extent: state frames are drawn 3 grid units outside its 34×40 box,
    // so the box alone would put the brackets on the artwork.
    const box = mark.getBoundingClientRect(), cr = column.getBoundingClientRect(), out = 3 * scale;
    const mx = box.left - cr.left - out, my = box.top - cr.top - out, mw = box.width + out * 2, mh = box.height + out * 2;
    // Pixels: shuffled, deterministic per workspace number so the same workspace always builds alike.
    let seed = [...(text || '0')].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
    const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    const parts = [...mark.querySelectorAll('.acid-ws-mark-svg > *')].map(node => ({ node, key: rnd() })).sort((a, b) => a.key - b.key);
    parts.forEach(({ node }, i) => node.animate([{ opacity: 0 }, { opacity: 0, offset: .999 }, { opacity: 1 }],
      { duration: (140 + (i / Math.max(1, parts.length - 1)) * 150) * pace, fill: 'backwards' }));
    mark.querySelectorAll(':scope > :not(.acid-ws-mark-body)').forEach(extra => extra.animate([{ visibility: 'hidden' }, { visibility: 'hidden', offset: .999 }, { visibility: 'visible' }], { duration: 400 * pace, fill: 'backwards' }));
    // Reticle: corners travel from the column edges to the mark bounds in four mechanical steps.
    const reticle = document.createElement('span'); reticle.className = 'mask-reticle';
    // The lock sits a clear gap outside the mark: many marks carry their own frame, and brackets
    // hugging it would read as part of the mark.
    const G = 22, L = 28;
    const corners = [['tl', 10, 10, mx - G, my - G], ['tr', cw - L - 10, 10, mx + mw + G - L, my - G], ['bl', 10, ch - L - 10, mx - G, my + mh + G - L], ['br', cw - L - 10, ch - L - 10, mx + mw + G - L, my + mh + G - L]];
    for (const [name, x0, y0, x1, y1] of corners) {
      const c = document.createElement('i'); c.className = 'mask-corner ' + name; reticle.append(c);
      c.animate([{ transform: `translate(${x0}px,${y0}px)` }, { transform: `translate(${x1}px,${y1}px)` }], { duration: 130 * pace, delay: 110 * pace, easing: 'steps(4,end)', fill: 'both' });
      c.animate([{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }], { duration: 60 * pace, delay: 240 * pace, easing: 'steps(1,end)' });
    }
    const lock = document.createElement('b'); lock.className = 'mask-lock';
    lock.textContent = `WS ${text} // LOCK`;
    lock.style.transform = `translate(${mx + mw}px,${my + mh + G - 6}px)`;
    lock.animate([{ opacity: 0 }, { opacity: 0, offset: .999 }, { opacity: 1 }], { duration: 250 * pace, fill: 'backwards' });
    const scan = document.createElement('i'); scan.className = 'mask-scan';
    scan.style.width = mw + 'px';
    scan.animate([{ transform: `translate(${mx}px,${my}px)`, opacity: 1 }, { transform: `translate(${mx}px,${my + mh}px)`, opacity: 1 }, { transform: `translate(${mx}px,${my + mh}px)`, opacity: 0 }],
      { duration: 110 * pace, delay: 290 * pace, easing: 'linear', fill: 'both' });
    reticle.append(lock, scan);
    column.append(reticle);
  }
  new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) {
      if (node.nodeType !== 1) continue;
      const sheet = node.matches?.('.acid-approved-mask') ? node : node.closest?.('.acid-approved-mask');
      if (sheet) queueMicrotask(() => dressMask(sheet));
    }
  }).observe(document.body, { childList: true, subtree: true });

  /* ───────── one loop, only while something is lit ───────── */
  let frame = 0;
  function tick(now) {
    frame = 0;
    if (allowed('field')) feed(now);
    const a = allowed('field') ? drawField() : (fctx.clearRect(0, 0, fw, fh), false);
    const b = allowed('rate') ? drawRate(now) : false;
    const c = drawFlip(now);
    if (a || b || c || waves.length || stream) frame = requestAnimationFrame(tick);
  }
  function kick() { if (!frame) frame = requestAnimationFrame(tick); }
  drawRate(0);

  /* ───────── study controls (not part of the skin) ───────── */
  const send = () => { const c = document.querySelector('.GRgSLq_card'); if (!c || !allowed('field')) return; const p = local(c); waves.push({ kind: 'ring', x: p.x, y: p.y, t0: performance.now() }); kick(); };
  const setStream = on => {
    if (on && allowed('field')) { const t = document.querySelector('.demo-center h1') ?? host; const p = local(t); stream = { left: p.x - 260, right: p.x + 260, top: p.y + 120, bottom: p.y + 170, x: p.x - 260, y: p.y + 120, vx: 5 }; }
    else stream = null;
    kick();
  };
  const done = () => { setStream(false); setRun(false); if (allowed('field')) { waves.push({ kind: 'scan', t0: performance.now() }); kick(); } };
  const setRun = on => { running = on && allowed('rate'); kick(); };
  const nextWorkspace = () => { const rows = [...document.querySelectorAll('.wnFoaW_projectRow')]; const cur = rows.findIndex(r => r.closest('[data-acid-ws-active]')); rows[(cur + 1) % rows.length]?.click(); };
  const bar = document.createElement('div');
  bar.className = 'dots-panel';
  bar.innerHTML = `<span>DOT MOTION</span>
    <button data-act="send">送出<small>SEND · RING</small></button>
    <button data-act="stream" aria-pressed="false">串流<small>STREAM · TRAIL</small></button>
    <button data-act="done">完成<small>DONE · SCAN</small></button>
    <button data-act="run" aria-pressed="false">運行<small>RUN · RATE</small></button>
    <button data-act="next">切換<small>WORKSPACE · FLIP</small></button>
    <span class="dots-level"><button data-level="full" aria-pressed="true">完整</button><button data-level="quiet" aria-pressed="false">克制</button><button data-level="off" aria-pressed="false">停止</button></span>
    <button data-act="demo">示範<small>PLAY ALL</small></button>`;
  document.body.append(bar);
  const press = (sel, on) => bar.querySelector(sel)?.setAttribute('aria-pressed', String(on));
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.level) { level = b.dataset.level; bar.querySelectorAll('[data-level]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); if (!allowed('field')) { stream = null; press('[data-act=stream]', false); } if (!allowed('rate')) { running = false; press('[data-act=run]', false); } kick(); return; }
    const act = b.dataset.act;
    if (act === 'send') send();
    if (act === 'stream') { setStream(!stream); press('[data-act=stream]', !!stream); }
    if (act === 'done') { done(); press('[data-act=stream]', false); press('[data-act=run]', false); }
    if (act === 'run') { setRun(!running); press('[data-act=run]', running); }
    if (act === 'next') nextWorkspace();
    if (act === 'demo') play();
  });
  // One full exchange: send → the session runs and streams → done → switch workspace.
  function play() {
    send(); setRun(true); press('[data-act=run]', running);
    setTimeout(() => { setStream(true); press('[data-act=stream]', !!stream); }, 500);
    setTimeout(() => { done(); press('[data-act=stream]', false); press('[data-act=run]', false); }, 3200);
    setTimeout(nextWorkspace, 4300);
  }
  window.dotStudy = { send, setStream, done, setRun, nextWorkspace, play, setLevel: v => bar.querySelector(`[data-level=${v}]`)?.click() };
  const auto = new URLSearchParams(location.search).get('auto');
  if (auto === 'play') setTimeout(play, 900);
})();
