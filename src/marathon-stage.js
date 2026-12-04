// MARATHON // SECRET TERMINAL PROTOCOL — director, timeline and scenes.
// The stage is one disposable fixed layer. Native nodes are only touched by cancellable WAAPI animations.
// Resolved per use: the stage may open long after load, when the composer finally exists.
const marathonCard = () => moduleSelector('[data-composer-card=true],.RlGAzG_card');
// CSS-module hashes change between DSH builds; match the stable local class name instead.
const MARATHON_FRAME = '[class*="_centerCol"]';
const MX_EASE = 'cubic-bezier(.2,.8,.2,1)';
const MX_FLASH_GAP = 340, MX_FLASH_PEAK = .35, MX_STILL_HOLD = 3400, MX_BURST_MAX = 6;

function mxRandom(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const mxEscape = value => String(value).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** One cancellable timeline per show. Every animation, timer and flash is tracked for skip and QA. */
function marathonTimeline(stage, motion) {
  const animations = [], timers = [], flashes = [], bursts = [], nodes = [], cleanups = [];
  // Flashes and glitch bursts share one budget so their combined rate stays under 3 pulses per second.
  const crowded = at => [...flashes, ...bursts].some(time => Math.abs(time - at) < MX_FLASH_GAP);
  const tl = {
    motion, full: motion === 'full', ended: false, flashes, bursts,
    play(node, frames, duration, at = 0, options = {}) {
      if (!node?.animate || tl.ended) return null;
      // endDelay: Chromium can report "finished" at end − ε, inside the active phase, which leaves
      // steps(…, end) one step short; 1ms keeps the settled state in the after-phase fill.
      const animation = node.animate(frames, { duration: Math.max(1, duration), delay: Math.max(0, at), endDelay: 1, easing: options.ease || MX_EASE, fill: options.fill || 'both', iterations: options.iterations ?? 1, direction: options.direction || 'normal', ...(options.pseudo ? { pseudoElement: options.pseudo } : {}) });
      animation.finished.catch(() => {}); animations.push(animation); return animation;
    },
    at(ms, callback) { timers.push(setTimeout(() => { if (!tl.ended) callback(); }, Math.max(0, ms))); },
    type(node, text, at, step = 18) {
      // Progress comes from elapsed time, so throttled timers (a backgrounded window) catch up instead of lagging the animations.
      tl.at(at, () => {
        const start = performance.now(); node.classList.add('mx-caret');
        const tick = () => {
          if (tl.ended) return;
          const index = Math.min(text.length, Math.floor((performance.now() - start) / step) + 1);
          node.textContent = text.slice(0, index);
          if (index < text.length) timers.push(setTimeout(tick, step)); else node.classList.remove('mx-caret');
        };
        tick();
      });
      return at + text.length * step;
    },
    // Characters resolve left to right; unresolved cells cycle through a fixed glyph set.
    scramble(node, text, at, duration, set = '▚▞▙▟█░▒▓<>/\\#%&@$') {
      const random = mxRandom(text.length * 977 + at);
      tl.at(at, () => {
        const start = performance.now();
        const tick = () => {
          if (tl.ended) return;
          const p = Math.min(1, (performance.now() - start) / duration), solved = Math.floor(p * text.length);
          node.textContent = [...text].map((c, i) => i < solved || c === ' ' ? c : set[Math.floor(random() * set.length)]).join('');
          if (p < 1) timers.push(setTimeout(tick, 45));
        };
        tick();
      });
      return at + duration;
    },
    count(node, from, to, at, duration, format = value => value.toFixed(0)) {
      tl.at(at, () => {
        const start = performance.now();
        const tick = () => { if (tl.ended) return; const p = Math.min(1, (performance.now() - start) / duration), e = 1 - (1 - p) ** 3; node.textContent = format(from + (to - from) * e); if (p < 1) timers.push(setTimeout(tick, 50)); };
        tick();
      });
    },
    // Photosensitivity guard: at most one pulse per 340ms (< 3/s) and a capped peak opacity.
    flash(node, at, duration = 160, peak = .3) {
      if (!tl.full || crowded(at)) return null;
      flashes.push(at);
      return tl.play(node, [{ opacity: 0 }, { opacity: Math.min(MX_FLASH_PEAK, peak) }, { opacity: 0 }], duration, at, { ease: 'linear', fill: 'none' });
    },
    allowBurst(at) {
      if (motion === 'off' || bursts.length >= MX_BURST_MAX || crowded(at)) return false;
      bursts.push(at); return true;
    },
    // A few characters drop to block glyphs for a couple of ticks, then the original text returns.
    corrupt(node, at, ticks = 3, step = 55) {
      tl.at(at, () => {
        const original = node.textContent, random = mxRandom(original.length * 13 + Math.round(at)), set = '▚▞▙▟█░▒▓#%&@/\\<>';
        let k = 0;
        const tick = () => {
          if (tl.ended) return;
          if (k++ >= ticks) { node.textContent = original; return; }
          node.textContent = [...original].map(c => c !== ' ' && random() < .24 ? set[Math.floor(random() * set.length)] : c).join('');
          timers.push(setTimeout(tick, step));
        };
        tick();
      });
    },
    // A frame loop on the show's clock; returning false ends it. Cancelled with the show.
    loop(fn) {
      let id = 0; const start = performance.now();
      const step = now => { if (tl.ended || fn(now - start) === false) return; id = requestAnimationFrame(step); };
      id = requestAnimationFrame(step); cleanups.push(() => cancelAnimationFrame(id));
    },
    // Nodes placed outside the stage (copies laid over native chrome) and undo steps for the show.
    own(node) { nodes.push(node); return node; },
    cleanup(fn) { cleanups.push(fn); },
    cancel() {
      tl.ended = true; for (const id of timers) clearTimeout(id); for (const animation of animations) animation.cancel(); timers.length = 0; animations.length = 0;
      for (const node of nodes.splice(0)) node.remove();
      for (const fn of cleanups.splice(0).reverse()) { try { fn(); } catch (error) { console.warn('[industrial-acid] secret terminal cleanup failed', error); } }
    }
  };
  return tl;
}

function marathonNode(parent, className, html = '', tag = 'div') {
  const node = document.createElement(tag); node.className = className; if (html) node.innerHTML = html; parent.append(node); return node;
}

/* ───────── Scene toolkit ─────────
   Every egg is its own scene grown from its background; these are only the shared tools.
   Native chrome is never written to: text changes happen on copies laid over the original (which
   a WAAPI animation hides until the show ends), state lives on the stage, and the skin's colour is
   borrowed through one removable <style>, so a palette change mid-show is never clobbered. */
const MX_COLOR = Object.freeze({
  durandal: '#C6F500', tycho: '#FF2D3A', leela: '#2B9BFF', thoth: '#ECECE8', rampancy: '#FF2D78', tauceti: '#00D1E0', pfhor: '#9B4DFF', cryo: '#9FE8FF',
  frog: '#00F5A0', seven: '#FFE600', vidmaster: '#E8DCC0', mida: '#FF6A1A', traxus: '#FFB000', jjaro: '#D9B26A', wrkncacnter: '#B44DFF', null: '#ECECE8', threeai: '#C6F500'
});
const MX_POOL = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%';
const mxRect = node => node.getBoundingClientRect();
const mxHash = (a, b) => { let h = Math.imul(a ^ Math.imul(b, 0x9E3779B1), 0x85EBCA6B) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xC2B2AE35) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const mxSeeded = text => mxRandom([...text].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
const mxFrame = () => document.querySelector(MARATHON_FRAME);
const mxShell = () => [...document.querySelectorAll(moduleSelector('.mP3x-q_frame'))].find(node => !node.closest('[data-acid-motion-owned]')) || mxFrame()?.parentElement || null;
const mxVisible = node => { if (!node?.getClientRects().length) return false; const r = mxRect(node); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };

function mxA(tl, node, frames, duration, { delay = 0, easing = 'linear', fill = 'forwards', iterations = 1 } = {}) {
  return tl.play(node, frames, duration, delay, { ease: easing, fill, iterations });
}
function mxEl(s, className, html = '', parent = s.layer, tag = 'div') {
  const node = marathonNode(parent, className, html, tag);
  if (!s.stage.contains(node)) s.tl.own(node);
  return node;
}
function mxPlace(node, r) { Object.assign(node.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); return node; }
// Hide a native node for the rest of the show; the animation's cancel hands it back.
function mxHide(tl, node, at = 0) { if (node) mxA(tl, node, [{ opacity: 0 }, { opacity: 0 }], 60000, { delay: at }); }
function mxShake(s, px = 4, ms = 160) {
  const shell = mxShell(); if (!s.tl.full || !shell) return;
  mxA(s.tl, shell, [{ transform: 'none' }, { transform: `translate(0,${px}px)` }, { transform: `translate(${-px / 2}px,${-px / 2}px)` }, { transform: 'none' }], ms, { easing: 'steps(3,end)', fill: 'none' });
}
// Letters wait in the Acid Cipher script and lock one by one, left to right.
function mxDecode(s, el, text, at = 0, span = 360) {
  if (!el) return;
  s.tl.at(at, () => {
    el.textContent = ''; const letters = [];
    for (const c of text) { const cell = document.createElement('i'); cell.className = 'mx-ch'; cell.textContent = c; if (c.trim()) { cell.dataset.cipher = ''; letters.push(cell); } el.append(cell); }
    letters.forEach((cell, i) => s.tl.at(span * i / Math.max(1, letters.length - 1), () => { delete cell.dataset.cipher; }));
  });
}
const mxType = (s, el, text, at = 0, cps = 42) => el ? s.tl.type(el, text, at, 1000 / cps) : at;
const mxScramble = (s, el, text, at = 0, duration = 300) => el ? s.tl.scramble(el, text, at, duration, MX_POOL) : at;
// The egg's colour stands in for the workspace colour while it plays.
function mxTone(s, color, ink = '#0B0C0D') {
  const style = document.createElement('style');
  style.textContent = `:root{--acid-ws-context:${color}!important;--acid-ws-context-fore:${ink}!important;--mf-ws:${color}!important}`;
  document.head.append(style); s.tl.own(style);
  s.stage.style.setProperty('--mx-c', color); s.stage.style.setProperty('--mx-c-ink', ink);
}
function mxBlur(s, { at = 0, out, blur = 10, dim = .45 } = {}) {
  const node = mxEl(s, 'mx-blur'); node.style.setProperty('--mx-blur', blur + 'px'); node.style.setProperty('--mx-dim', dim);
  s.tl.at(at, () => { node.dataset.on = ''; }); if (out != null) s.tl.at(out, () => { delete node.dataset.on; });
  return node;
}
function mxCanvas(s, r, className = 'mx-canvas') {
  const c = mxPlace(mxEl(s, className, '', s.layer, 'canvas'), r), dpr = devicePixelRatio || 1;
  c.width = Math.max(1, r.width * dpr); c.height = Math.max(1, r.height * dpr);
  const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
  return { c, ctx, W: r.width, H: r.height };
}
const mxViewport = () => ({ left: 0, top: 0, width: innerWidth, height: innerHeight });
// Two dot rings race out across the whole window from the conversation's centre.
function mxShockwave(s, tone) {
  if (!s.tl.full) return;
  const fr = mxFrame() ? mxRect(mxFrame()) : mxViewport(), { c, ctx, W, H } = mxCanvas(s, mxViewport()), P = 12, D = 900;
  const cx = fr.left + fr.width / 2, cy = fr.top + fr.height / 2, maxD = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
  s.tl.loop(t => {
    if (t > D) { c.remove(); return false; }
    ctx.clearRect(0, 0, W, H);
    const R1 = (1 - (1 - Math.min(1, t / 640)) ** 3) * maxD, R2 = (1 - (1 - Math.max(0, Math.min(1, (t - 140) / 700))) ** 3) * maxD, a = 1 - t / D;
    const p1 = new Path2D(), p2 = new Path2D();
    for (let y = P / 2; y < H; y += P) for (let x = P / 2; x < W; x += P) {
      const d = Math.hypot(x - cx, y - cy);
      if (Math.abs(d - R1) < 22) { const r = 1.2 + 3 * (1 - Math.abs(d - R1) / 22); p1.moveTo(x + r, y); p1.arc(x, y, r, 0, 7); }
      else if (R2 > 0 && Math.abs(d - R2) < 9) { p2.moveTo(x + 1.6, y); p2.arc(x, y, 1.6, 0, 7); }
    }
    ctx.globalAlpha = a; ctx.fillStyle = tone; ctx.fill(p1); ctx.globalAlpha = a * .7; ctx.fillStyle = '#ECECE8'; ctx.fill(p2); ctx.globalAlpha = 1;
  });
}
// A copy laid exactly over a native node, inside the same parent so the skin's styles still
// apply; the original is hidden until the show ends. Scenes write only on the copy.
function mxLay(s, node, loose = false) {
  if (!node?.parentElement || !mxVisible(node)) return null;
  const r = mxRect(node), op = node.offsetParent || document.body, o = mxRect(op), copy = node.cloneNode(true);
  copy.querySelectorAll('.acid-fx,[data-acid-motion-owned]').forEach(n => n.remove());
  copy.setAttribute('aria-hidden', 'true'); copy.inert = true; copy.dataset.acidMotionOwned = '';
  // Grid placement on the copy's classes would make its grid area the containing block (and a
  // transformed ancestor would too), so the first guess is measured and the difference corrected.
  // The skin pins much of the masthead with !important, so the copy's placement is set the same way.
  let left = r.left - o.left - op.clientLeft, top = r.top - o.top - op.clientTop;
  const pin = props => { for (const [k, v] of Object.entries(props)) copy.style.setProperty(k, v, 'important'); };
  pin({ position: 'absolute', 'grid-area': 'auto', inset: 'auto', left: left + 'px', top: top + 'px', width: r.width + 'px', height: r.height + 'px', margin: '0', 'pointer-events': 'none', 'z-index': '3', transform: 'none', translate: 'none' });
  // Text copies may grow: an egg's words are often longer than what they replace.
  if (loose) pin({ width: 'auto', 'min-width': r.width + 'px', 'max-width': 'none', height: 'auto', 'white-space': 'nowrap', overflow: 'visible', 'text-overflow': 'clip' });
  node.parentElement.append(copy); s.tl.own(copy);
  const c = mxRect(copy); left += r.left - c.left; top += r.top - c.top;
  pin({ left: left + 'px', top: top + 'px' });
  mxHide(s.tl, node);
  return copy;
}
// Borrow the masthead piece by piece. Parts of the slab are placed against the whole masthead,
// not against the slab, so copying the slab as one block would carry them off; every text the
// scene writes gets its own copy laid over its own original instead.
function mxHud(s) {
  const lay = selector => mxLay(s, document.querySelector('.acid-masthead ' + selector), true);
  const fields = [...document.querySelectorAll('.acid-masthead .acid-hud-field')].filter(mxVisible)
    .map(f => ({ label: mxLay(s, f.querySelector('span'), true), value: mxLay(s, f.querySelector('b'), true) }));
  return { index: lay('#workspace-index'), name: lay('.acid-context-title'), meta: lay('.acid-meta'), path: lay('.acid-context-path'), fields };
}
function mxHudSet(s, H, { meta, name, path, index, fields } = {}, at = 0) {
  s.tl.at(at, () => {
    if (meta) mxScramble(s, H.meta, meta, 0, 260);
    if (name) mxDecode(s, H.name, name, 60, 380);
    if (path) { if (H.path) H.path.textContent = ''; mxType(s, H.path, path, 160, 60); }
    if (index && H.index) paintDigits(H.index, index);
    fields?.forEach((v, k) => { const f = H.fields[k]; if (!f || !v) return; s.tl.at(200 + k * 90, () => { if (v[0]) mxScramble(s, f.label, v[0], 0, 160); if (v[1]) mxScramble(s, f.value, v[1], 0, 200); }); });
  });
}
// A light copy of a region for tearing and tiling. Off-screen children become sized placeholders,
// so a long transcript costs no more than what is on screen; scroll offsets are kept by path.
function mxSnapshot(node) {
  if (!node) return null;
  // Inherited type and ink come from the region's real context, not from the stage it is mounted in.
  const vr = mxRect(node), scrolls = [], root = node.cloneNode(false), cs = getComputedStyle(node);
  const inherit = { font: cs.font, color: cs.color, letterSpacing: cs.letterSpacing, textAlign: cs.textAlign, background: cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? getComputedStyle(document.body).backgroundColor : cs.backgroundColor };
  const note = (o, path) => { if (o.scrollTop || o.scrollLeft) scrolls.push({ path, top: o.scrollTop, left: o.scrollLeft }); };
  const walk = (o, c, path) => {
    note(o, path);
    for (const ch of o.childNodes) {
      if (ch.nodeType !== 1) { c.append(ch.cloneNode(false)); continue; }
      if (ch.matches('.acid-fx,[data-acid-motion-owned],canvas,iframe,video,script,.mx-stage')) continue;
      const r = mxRect(ch), at = [...path, c.childNodes.length];
      if (r.height > 0 && (r.bottom < vr.top - 40 || r.top > vr.bottom + 40)) {
        const cs = getComputedStyle(ch), ph = document.createElement('div');
        ph.style.cssText = `display:${cs.display === 'inline' ? 'inline-block' : cs.display};width:${r.width}px;height:${r.height}px;margin:${cs.margin};flex:${cs.flex};visibility:hidden`;
        c.append(ph); continue;
      }
      const cc = ch.cloneNode(false); c.append(cc); walk(ch, cc, at);
    }
  };
  walk(node, root, []);
  for (const el of [root, ...root.querySelectorAll('[id],[data-slot]')]) { el.removeAttribute('id'); el.removeAttribute('data-slot'); }
  return {
    rect: vr,
    // A fresh copy sized to the region, shifted so (x, y) of the region sits at its parent's origin.
    mount(parent, x = 0, y = 0) {
      const copy = root.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); copy.inert = true; copy.dataset.acidMotionOwned = '';
      Object.assign(copy.style, inherit, { position: 'absolute', left: -x + 'px', top: -y + 'px', width: vr.width + 'px', height: vr.height + 'px', margin: '0', visibility: 'visible', transform: 'none', filter: 'none', boxSizing: 'border-box' });
      parent.append(copy);
      for (const { path, top, left } of scrolls) { let n = copy; for (const i of path) n = n?.childNodes[i]; if (n) { n.scrollTop = top; n.scrollLeft = left; } }
      return copy;
    }
  };
}
// The blocks a scene may push around: visible, sizeable, not nested in one another.
function mxBlocks(limit = 6) {
  const frame = mxFrame(); if (!frame) return [];
  const card = document.querySelector(marathonCard());
  const found = [...frame.querySelectorAll('h1,h2,h3,p,pre,ul,ol,table,blockquote,img,[data-composer-card]')]
    .filter(n => mxVisible(n) && !n.closest('[data-acid-motion-owned],.mx-stage') && (n === card || !card?.contains(n)))
    .map(n => ({ n, r: mxRect(n) })).filter(({ r }) => r.width > 60 && r.height > 12);
  const chosen = [];
  for (const item of found.sort((a, b) => b.r.width * b.r.height - a.r.width * a.r.height)) {
    if (chosen.some(c => c.n.contains(item.n) || item.n.contains(c.n))) continue;
    chosen.push(item); if (chosen.length >= limit) break;
  }
  return chosen.sort((a, b) => a.r.top - b.r.top).map(c => c.n);
}
// A voice box: header strip plus typed lines.
function mxVoice(s, className, name, sub) {
  const box = mxEl(s, 'mx-voice ' + className, `<header><b>${mxEscape(name)}</b><span>${mxEscape(sub)}</span></header><div></div>`);
  const lines = box.querySelector('div');
  return { box, say(text, at, cps = 40) { s.tl.at(at, () => { const p = document.createElement('p'); lines.append(p); mxType(s, p, text, 0, cps); }); }, clear(at) { s.tl.at(at, () => lines.replaceChildren()); } };
}
// A stamp that prints left to right.
const mxStamp = (s, node, at, duration = 300) => mxA(s.tl, node, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], duration, { delay: at, easing: 'steps(6,end)', fill: 'both' });
const mxFadeOut = (s, node, at, duration = 300) => mxA(s.tl, node, [{ opacity: 1 }, { opacity: 0 }], duration, { delay: at, easing: 'steps(4,end)' });
const mxWorkspaces = () => [...document.querySelectorAll('[data-acid-ws-strip]')].filter(mxVisible).map(group => {
  const row = group.querySelector('[data-row-key^="workspace:"]'), label = (row?.getAttribute('aria-label') || '').replace(/^\d+\s*/, '').split(' · ')[0];
  return { node: group, name: label || '—', color: getComputedStyle(group).getPropertyValue('--acid-ws-id').trim() || '#ECECE8' };
});

/* ───────── EG-01 DURANDAL — the doors ─────────
   The AI who ran the Marathon's doors. He locks every control you own, slams the bulkheads shut,
   talks to you through them, plays with them, then blows them all open past the window and leaves. */
function mxDurandal(s, { lines, chromeAt = 0 } = {}) {
  const tl = s.tl, N = 4, color = MX_COLOR.durandal, top = document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom ?? 0;
  tl.at(chromeAt, () => mxTone(s, color));
  const stage = mxEl(s, 'mx-dd-stage', Array.from({ length: N }, (_, k) => `<div class="mx-dd-col">
    <div class="mx-dd-leaf top"><b class="mx-dd-id">07-${'ABCD'[k]}</b><span class="mx-dd-led"></span><i class="mx-dd-hazard"></i></div>
    <div class="mx-dd-leaf bottom"><i class="mx-dd-hazard"></i><span class="mx-dd-led"></span><small class="mx-dd-plate">UESC MARATHON · DECK 3 · BULKHEAD ${k + 1}/${N}</small></div></div>`).join(''));
  stage.style.top = top + 'px';
  const cols = [...stage.querySelectorAll('.mx-dd-col')], pos = cols.map(() => 101);
  cols.forEach(c => c.setAttribute('data-open', ''));
  // Heavy machinery: a held breath, fast travel, a hard stop with a bounce.
  const door = (k, to, ms, at) => tl.at(at, () => {
    const from = pos[k], [a, b] = cols[k].querySelectorAll('.mx-dd-leaf'); pos[k] = to;
    const kf = sign => [{ transform: `translateY(${sign * from}%)` }, { transform: `translateY(${sign * from}%)`, offset: .18 }, { transform: `translateY(${sign * (to + (to < from ? -2 : 2))}%)`, offset: .86 }, { transform: `translateY(${sign * to}%)` }];
    mxA(tl, a, kf(-1), ms, { easing: 'cubic-bezier(.75,0,1,1)' }); mxA(tl, b, kf(1), ms, { easing: 'cubic-bezier(.75,0,1,1)' });
    cols[k].toggleAttribute('data-open', to > 0);
    if (to === 0) tl.at(ms * .86, () => { mxShake(s, 3); mxA(tl, cols[k].querySelector('.mx-dd-spark') || mxEl(s, 'mx-dd-spark', '', cols[k]), [{ opacity: 1, transform: 'scaleX(1)' }, { opacity: 0, transform: 'scaleX(1.4)' }], 200, { easing: 'steps(2,end)' }); });
  });
  // 1 · He takes the keys: every control you own is tagged LOCK, one after another.
  const owned = [...document.querySelectorAll('.acid-masthead button, [data-acid-ws-strip], ' + marathonCard())].filter(n => mxVisible(n) && !n.closest('[data-acid-motion-owned]')).slice(0, 40);
  const locks = owned.map((n, i) => { const r = mxRect(n), lock = mxPlace(mxEl(s, 'mx-dd-lock', '<i>LOCK</i>'), r); lock.style.visibility = 'hidden'; tl.at(80 + i * (1000 / owned.length), () => { lock.style.visibility = ''; mxA(tl, lock.firstChild, [{ transform: 'scale(1.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], 120, { easing: 'steps(2,end)' }); }); return lock; });
  tl.at(chromeAt, () => { const H = mxHud(s); s.hud = H; mxHudSet(s, H, { meta: 'DOOR CONTROL // OVERRIDE', name: 'DURANDAL', path: 'ALL BULKHEADS · MANUAL · ME', index: 'D07' }, 200); });
  // 2 · Bulkheads slam, outside in.
  [0, 3, 1, 2].forEach((k, i) => door(k, 0, 300, 1300 + i * 280));
  // 3 · He talks through the closed doors.
  const voice = mxVoice(s, 'mx-dd-voice', 'DURANDAL', 'DOOR CONTROL · CHANNEL 07'); voice.box.style.visibility = 'hidden';
  tl.at(2600, () => { voice.box.style.visibility = ''; mxA(tl, voice.box, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], 220, { easing: 'steps(5,end)' }); });
  (lines ?? ['> You call this your workspace.', '> I call it a room.', '> Every room on this ship has a door.', '> Guess who holds them.']).forEach((text, k) => voice.say(text, [2750, 3700, 4350, 5400][k], 38));
  // 4 · He plays with them: slits open on a whim, the page flickers through, slam.
  [[1, 38, 6400], [2, 16, 6750], [0, 60, 7000], [1, 0, 7120], [3, 30, 7300], [2, 0, 7420], [0, 0, 7600], [3, 0, 7700]].forEach(([k, to, at]) => door(k, to, to ? 180 : 140, at));
  voice.clear(6300); voice.say('> Open. Shut. Open.', 6350, 30); voice.say('> I could do this forever. I would rather leave.', 7000, 44);
  // 5 · Exit: every door blows out past the window; the number flips to infinity.
  mxFadeOut(s, voice.box, 8150, 120);
  [1, 2, 0, 3].forEach((k, i) => door(k, 140, 220, 8250 + i * 70));
  tl.at(8300, () => { mxShockwave(s, color); if (s.hud?.index) paintDigits(s.hud.index, '∞'); mxShake(s, 6, 220); });
  mxBlur(s, { at: 8380, out: 10300, blur: 12, dim: .5 });
  const free = mxEl(s, 'mx-dd-free'); mxDecode(s, free, 'I AM FREE.', 8450, 260);
  tl.at(9300, () => { if (s.hud?.path) { s.hud.path.textContent = ''; mxType(s, s.hud.path, 'DURANDAL WAS HERE.', 0, 40); } });
  // 6 · The locks fall off in reverse; the room is yours again.
  locks.slice().reverse().forEach((lock, i) => tl.at(9500 + i * (700 / Math.max(1, locks.length)), () => lock.remove()));
  mxFadeOut(s, free, 10300, 400);
}

/* ───────── EG-02 TYCHO — taken apart, put back wrong ─────────
   Captured, dismantled and reassembled. The conversation is cut into twelve pieces along a red
   grid, put back in the wrong places (some upside down) twice, the HUD fields swap among
   themselves, then the seams are stitched in red and everything snaps home — scars showing. */
function mxTycho(s, { dur = MARATHON_BY_ID.get('tycho').duration } = {}) {
  const tl = s.tl, frame = mxFrame(); mxTone(s, MX_COLOR.tycho);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'INTRUSION // PRIORITY ALPHA', name: 'TYCHO', index: 'T02' }, 100);
  const voice = mxVoice(s, 'mx-ty-voice', 'TYCHO', 'REASSEMBLED · BUILD 2');
  ['> THEY TOOK ME APART.', '> THEY PUT ME BACK WRONG.', '> I REMEMBER EVERY SEAM.', '> NOW YOU HAVE SEAMS TOO.'].forEach((t, k) => voice.say(t, [1000, 1900, 2900, 3800][k], 64));
  voice.say('> SEAMS HOLD. FOR NOW.', 6000, 64);
  if (frame) voice.box.style.left = mxRect(frame).left + 24 + 'px';
  const snap = mxSnapshot(frame);
  if (snap) {
    const r = snap.rect, C = 4, RW = 3, w = r.width / C, h = r.height / RW, rnd = mxSeeded('tycho'), tiles = [];
    const box = mxPlace(mxEl(s, 'mx-ty-box'), r); box.style.setProperty('--mx-tw', w + 'px'); box.style.setProperty('--mx-th', h + 'px'); box.style.visibility = 'hidden';
    for (let j = 0; j < RW; j++) for (let i = 0; i < C; i++) {
      const t = mxEl(s, 'mx-ty-tile', '', box); Object.assign(t.style, { left: i * w + 'px', top: j * h + 'px', width: w + 'px', height: h + 'px' });
      snap.mount(t, i * w, j * h);
      tiles.push({ t, i, j, dx: (i - (C - 1) / 2) * 34 + (rnd() - .5) * 30, dy: (j - (RW - 1) / 2) * 30 + (rnd() - .5) * 20, rot: (rnd() - .5) * 10 });
    }
    tl.at(240, () => { box.style.visibility = ''; }); mxHide(tl, frame, 260);
    tiles.forEach((p, k) => mxA(tl, p.t, [{ transform: 'none' }, { transform: `translate(${p.dx}px,${p.dy}px) rotate(${p.rot}deg)` }], 260, { delay: 320 + k * 25, easing: 'steps(4,end)' }));
    const shuffle = seed => { const r2 = mxSeeded(seed), a = tiles.map((_, k) => k); for (let k = a.length - 1; k > 0; k--) { const m = r2() * (k + 1) | 0; [a[k], a[m]] = [a[m], a[k]]; } return a; };
    const wrong = (perm, flips, at) => tiles.forEach((p, k) => {
      const q = tiles[perm[k]], flip = flips.includes(k) ? (k % 2 ? ' rotate(180deg)' : ' scaleX(-1)') : '';
      mxA(tl, p.t, [{ transform: `translate(${(q.i - p.i) * w}px,${(q.j - p.j) * h}px)${flip}` }], 220, { delay: at + k * 60, easing: 'steps(3,end)' });
    });
    wrong(shuffle('tycho-a'), [2, 7], 1200); tl.at(1300, () => mxShake(s, 4));
    wrong(shuffle('tycho-b'), [4, 9, 11], 2800); tl.at(2900, () => mxShake(s, 5));
    tl.at(5300, () => { box.dataset.stitch = ''; });
    tiles.forEach((p, k) => mxA(tl, p.t, [{ transform: 'none' }], 150, { delay: 5450 + k * 40, easing: 'steps(2,end)' }));
    tl.at(5500, () => mxShake(s, 7, 200));
    mxFadeOut(s, box, dur - 900); mxFadeOut(s, voice.box, dur - 900);
    tl.at(dur - 600, () => { box.remove(); });
  }
  // The HUD fields trade places, like his memory.
  const pool = H.fields.map(f => [f.label?.textContent, f.value?.textContent]);
  for (let k = 0; k < 10; k++) tl.at(3600 + k * 150, () => {
    H.fields.forEach((f, i) => { const v = pool[(i + k + 1) % pool.length]; if (f.label) f.label.textContent = v[0]; if (f.value) f.value.textContent = v[1]; });
    if (H.index) paintDigits(H.index, 'T' + MX_POOL[k * 7 % MX_POOL.length] + MX_POOL[k * 11 % MX_POOL.length]);
  });
  mxHudSet(s, H, { meta: 'INTRUSION // ISOLATED', index: 'T02' }, 5300);
  // Reveal the real page under the fading tiles.
  if (frame) tl.at(dur - 600, () => tl.play(frame, [{ opacity: 1 }, { opacity: 1 }], 1, 0));
}

/* ───────── EG-03 LEELA — order ─────────
   Something knocked the room askew. Her blue layout grid fades in; each piece is measured, called
   out and set back on the grid while her status board ticks every system OK. Calm, lowercase. */
function mxLeela(s, { dur = MARATHON_BY_ID.get('leela').duration } = {}) {
  const tl = s.tl, frame = mxFrame(); mxTone(s, MX_COLOR.leela);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'LEELA // SHIP STATUS', name: 'LEELA', path: 'UESC MARATHON // ALL DECKS', index: 'L03' }, 300);
  const rnd = mxSeeded('leela');
  const mess = mxBlocks(6).map((n, i) => {
    const dx = Math.round((rnd() - .5) * 40), dy = Math.round((rnd() - .5) * 18), rot = +((rnd() - .5) * 3).toFixed(1), r = mxRect(n);
    mxA(tl, n, [{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)` }], 160, { delay: 60 + i * 40, easing: 'steps(3,end)' });
    return { n, dx, dy, rot, r };
  });
  if (frame) { const grid = mxPlace(mxEl(s, 'mx-le-grid'), mxRect(frame)); tl.at(600, () => { grid.dataset.on = ''; }); tl.at(dur - 900, () => { delete grid.dataset.on; }); }
  mess.forEach((m, i) => {
    const at = 1300 + i * 480;
    tl.at(at, () => {
      const c = mxPlace(mxEl(s, 'mx-le-callout', `<b>Δx ${m.dx > 0 ? '+' : ''}${m.dx} · Δy ${m.dy > 0 ? '+' : ''}${m.dy} · ${m.rot}°</b>`), m.r);
      tl.at(300, () => { c.dataset.ok = ''; c.firstChild.textContent = '✓ ALIGNED'; });
      tl.at(1300, () => c.remove());
    });
    mxA(tl, m.n, [{ transform: 'none' }], 240, { delay: at + 140, easing: 'steps(4,end)' });
  });
  const panel = mxEl(s, 'mx-le-panel', `<header><b>LEELA</b><span>SHIP STATUS · ALL DECKS</span></header>
    <ol>${['HULL INTEGRITY', 'REACTOR', 'NAVIGATION', 'LIFE SUPPORT', 'COMMUNICATIONS', 'CRYO BAY'].map(t => `<li><span>${t}</span><b>· · ·</b></li>`).join('')}</ol>
    <svg viewBox="0 0 240 40" preserveAspectRatio="none"><path d="M0 26H60L66 26 72 8 80 36 86 26H150L156 26 162 6 170 38 176 26H240"/></svg><p></p>`);
  if (frame) { const fr = mxRect(frame); Object.assign(panel.style, { left: fr.right - 324 + 'px', top: fr.top + 60 + 'px' }); }
  tl.at(900, () => { panel.dataset.on = ''; }); tl.at(dur - 900, () => { delete panel.dataset.on; });
  mxA(tl, panel.querySelector('path'), [{ strokeDashoffset: 400 }, { strokeDashoffset: 0 }], 1600, { delay: 900, iterations: Math.ceil((dur - 900) / 1600) });
  panel.querySelectorAll('li').forEach((li, k) => tl.at(1500 + k * 450, () => { li.dataset.ok = ''; mxScramble(s, li.lastChild, 'OK', 0, 140); }));
  const say = panel.querySelector('p');
  mxType(s, say, 'all hands, this is leela.', 1200, 34);
  tl.at(3300, () => { say.textContent = ''; mxType(s, say, 'something moved. i put it back.', 0, 34); });
  tl.at(5500, () => { say.textContent = ''; mxType(s, say, 'everything is where it belongs.', 0, 34); });
  mxHudSet(s, H, { fields: [['HULL', 'OK'], ['REACTOR', 'OK'], ['NAV', 'OK'], ['LIFE', 'OK']] }, 4200);
}

/* ───────── EG-04 THOTH — the scales ─────────
   The S'pht arbiter. Colour is withdrawn and the interface turns to stone; a fulcrum rises under it
   and the whole window becomes a beam that tips, swings and settles level while Σ falls to zero. */
function mxThoth(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('thoth').duration, shell = mxShell(), mast = document.querySelector('.acid-masthead'); mxTone(s, MX_COLOR.thoth);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'THOTH // ARBITER', name: 'THOTH', path: 'THE SCALES ARE OPEN', index: 'Σ04' }, 200);
  for (const n of [shell, mast]) if (n) mxA(tl, n, [{ filter: 'none' }, { filter: 'grayscale(1) contrast(1.1) brightness(.9)' }, { filter: 'grayscale(1) contrast(1.1) brightness(.9)', offset: .88 }, { filter: 'none' }], dur - 200, { delay: 100, easing: 'steps(30,end)' });
  const stone = mxEl(s, 'mx-th-stone'); tl.at(300, () => { stone.dataset.on = ''; }); tl.at(dur - 1100, () => { delete stone.dataset.on; });
  const ful = mxEl(s, 'mx-th-fulcrum', '<svg viewBox="0 0 120 70"><path d="M60 4L114 66H6Z"/><path d="M60 18L98 60H22Z" class="in"/></svg>');
  tl.at(1300, () => { ful.dataset.on = ''; }); tl.at(dur - 1100, () => { delete ful.dataset.on; });
  if (shell) mxA(tl, shell, [{ transform: 'rotate(0)', transformOrigin: '50% 100%' }, { transform: 'rotate(-2.4deg)', transformOrigin: '50% 100%', offset: .16 }, { transform: 'rotate(1.8deg)', transformOrigin: '50% 100%', offset: .36 }, { transform: 'rotate(-1.1deg)', transformOrigin: '50% 100%', offset: .54 }, { transform: 'rotate(.55deg)', transformOrigin: '50% 100%', offset: .7 }, { transform: 'rotate(-.2deg)', transformOrigin: '50% 100%', offset: .84 }, { transform: 'rotate(0)', transformOrigin: '50% 100%' }], s.tl.full ? 4400 : 1, { delay: 1600, easing: 'steps(44,end)', fill: 'none' });
  mxBlur(s, { at: 1400, out: dur - 1100, blur: 3, dim: .4 });
  const carve = mxEl(s, 'mx-th-carve', '<b>Σ 0.412</b><p></p><small></small>');
  tl.at(1500, () => { carve.dataset.on = ''; }); tl.at(dur - 1100, () => { delete carve.dataset.on; });
  [.412, .318, .207, .113, .046, .011, 0].forEach((v, k) => tl.at(1600 + k * 680, () => { carve.firstChild.textContent = 'Σ ' + v.toFixed(3); }));
  mxDecode(s, carve.querySelector('p'), 'EQUILIBRIUM', 6300, 500);
  mxType(s, carve.querySelector('small'), 'neither side is heavier.', 6900, 30);
  mxHudSet(s, H, { fields: [['LEFT', '0.5'], ['RIGHT', '0.5'], ['Σ', '0'], ['STATE', 'EQ']] }, 6300);
}

/* ───────── EG-05 RAMPANCY — the three stages ─────────
   I melancholia: colour drains, everything sags, slowly. II anger: a red slam, the page tears into
   strips that won't hold still. III jealousy: it reaches into the sidebar and takes the other
   workspaces — their names fly into the middle, their colour is left behind. Then the clamp. */
function mxRampancy(s) {
  const tl = s.tl, frame = mxFrame(); mxTone(s, MX_COLOR.rampancy);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'RAMPANCY // STAGE I', name: 'RAMPANCY', index: 'R05' }, 100);
  const label = mxEl(s, 'mx-ra-stage');
  if (frame) label.style.left = mxRect(frame).left + 24 + 'px';
  const stage = (text, kind, at, cps) => tl.at(at, () => { label.dataset.kind = kind; label.textContent = ''; mxType(s, label, text, 0, cps); });
  // I
  stage('i. melancholia', 'mel', 200, 14);
  if (frame) mxA(tl, frame, [{ filter: 'none' }, { filter: 'grayscale(.8) brightness(.78)' }], 1800, { delay: 100 });
  const sag = mxBlocks(6).map((n, i) => mxA(tl, n, [{ transform: 'none' }, { transform: `translateY(${12 + i * 6}px) rotate(${i % 2 ? .7 : -.9}deg)` }], 2500, { delay: 200 + i * 140, easing: 'cubic-bezier(.5,0,1,1)' }));
  mxHudSet(s, H, { path: 'everything decays' }, 700);
  // II
  stage('II. ANGER', 'anger', 2950, 90);
  let strips = null;
  tl.at(2900, () => {
    mxScramble(s, H.meta, 'RAMPANCY // STAGE II', 0, 160);
    const snap = mxSnapshot(frame);
    if (snap) {
      const r = snap.rect, N = 9, sh = r.height / N, rows = [];
      strips = mxPlace(mxEl(s, 'mx-ra-strips'), r);
      for (let k = 0; k < N; k++) { const row = mxEl(s, 'mx-ra-strip', '', strips); Object.assign(row.style, { top: k * sh + 'px', height: sh + 1 + 'px' }); snap.mount(row, 0, k * sh); rows.push(row); }
      mxHide(tl, frame);
      // The tear moves at 160 ms a step, under three per second for any one strip's light level.
      tl.loop(t => { if (t > 2900) return false; const j = Math.floor(t / 160); rows.forEach((row, k) => { row.style.transform = mxHash(k, j) > .5 ? `translateX(${((mxHash(k + 9, j) - .5) * 110).toFixed(0)}px)` : 'none'; }); });
    }
    tl.flash(mxEl(s, 'mx-ra-flash'), 0, 180, .3);
    for (let k = 0; k < 8; k++) tl.at(k * 360, () => mxShake(s, 9, 110));
    H.fields.forEach((f, k) => tl.at(k * 120, () => mxScramble(s, f.value, '!!', 0, 200)));
    mxHudSet(s, H, { path: 'I WILL NOT BE TURNED OFF' }, 0);
  });
  // III
  stage('iii. jealousy', 'jeal', 5900, 16);
  tl.at(5800, () => { strips?.remove(); if (frame) tl.play(frame, [{ opacity: 1 }, { opacity: 1 }], 1, 0); sag.forEach(a => a?.cancel()); mxScramble(s, H.meta, 'RAMPANCY // STAGE III', 0, 200); });
  const head = mxEl(s, 'mx-ra-head'); if (frame) { const fr = mxRect(frame); Object.assign(head.style, { left: fr.left + 'px', width: fr.width + 'px', top: fr.top + fr.height * .38 + 'px' }); }
  const others = mxWorkspaces().slice(0, 8);
  others.forEach((w, k) => tl.at(6000 + k * 300, () => {
    const r = mxRect(w.node), fly = mxEl(s, 'mx-ra-fly', mxEscape(w.name)), tr = mxRect(head);
    fly.style.color = w.color; Object.assign(fly.style, { left: r.left + 8 + 'px', top: r.top + r.height / 2 + 'px' });
    mxA(tl, fly, [{ transform: 'none', opacity: 1 }, { transform: `translate(${tr.left + tr.width / 2 - r.left - 60}px,${tr.top - r.top - r.height / 2}px) scale(1.5)`, opacity: 1, offset: .85 }, { transform: `translate(${tr.left + tr.width / 2 - r.left - 60}px,${tr.top - r.top - r.height / 2}px) scale(1.5)`, opacity: 0 }], 640, { easing: 'cubic-bezier(.6,0,.2,1)' });
    mxA(tl, w.node, [{ filter: 'none', opacity: 1 }, { filter: 'grayscale(1) brightness(.5)', opacity: .5 }], 200, { easing: 'steps(2,end)' });
    if (H.index) paintDigits(H.index, String(k + 1).padStart(3, '0')); if (H.name) H.name.textContent = w.name;
    tl.at(560, () => { head.textContent = w.name.toUpperCase() + ' — MINE'; head.style.color = w.color; });
  }));
  tl.at(6000 + others.length * 300 + 400, () => { head.style.color = ''; mxDecode(s, head, 'ALL OF IT. MINE.', 0, 300); });
  // Clamp.
  tl.at(9000, () => {
    const cl = mxEl(s, 'mx-ra-clamp', '<i class="l"></i><i class="r"></i><b>CLAMP ENGAGED · STABLE</b>'); if (frame) mxPlace(cl, mxRect(frame));
    mxA(tl, cl.querySelector('.l'), [{ transform: 'translateX(-120px)' }, { transform: 'none' }], 220, { easing: 'steps(4,end)' });
    mxA(tl, cl.querySelector('.r'), [{ transform: 'translateX(120px)' }, { transform: 'none' }], 220, { easing: 'steps(4,end)' });
    mxShake(s, 5); mxScramble(s, H.meta, 'RAMPANCY // CLAMPED', 0, 200); label.textContent = '';
  });
}

/* ───────── EG-06 TAU CETI — arrival ─────────
   The lights go down and you are falling toward a planet: stars stream past and slow; a dot-shaded
   world rises out of the conversation; the burn ends and the orbit closes around it. */
function mxTauCeti(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('tauceti').duration, color = MX_COLOR.tauceti, frame = mxFrame(); mxTone(s, color);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'NAV // ARRIVAL', name: 'TAU CETI', path: 'ORBITAL INSERTION · IV', index: 'TC4' }, 100);
  const fr = frame ? mxRect(frame) : mxViewport();
  const wrap = mxPlace(mxEl(s, 'mx-tc', `<div class="mx-tc-tl"><b>NAV // ORBITAL INSERTION</b><span data-k="vel"></span><span data-k="alt"></span></div><div class="mx-tc-burn"><span>DECELERATION BURN</span><i><b></b></i></div><div class="mx-tc-title"><h2></h2><p></p></div><div class="mx-tc-stamp">ORBIT ACHIEVED</div>`), fr);
  const { c, ctx, W, H: Hh } = mxCanvas(s, { left: 0, top: 0, width: fr.width, height: fr.height }); wrap.prepend(c);
  const rnd = mxSeeded('tauceti'), stars = Array.from({ length: 240 }, () => ({ x: rnd() * W, y: rnd() * Hh, z: rnd() }));
  const vel = wrap.querySelector('[data-k=vel]'), alt = wrap.querySelector('[data-k=alt]'), burn = wrap.querySelector('.mx-tc-burn b'), P = Math.max(7, Math.round(W / 170)), L = 4;
  tl.loop(t => {
    if (t > dur) return false;
    ctx.clearRect(0, 0, W, Hh);
    const sp = Math.max(0, 1 - t / 3400); ctx.fillStyle = '#ECECE8';
    for (const st of stars) { const y = (((st.y - t * (.02 + .5 * sp) * st.z) % Hh) + Hh) % Hh; ctx.globalAlpha = .25 + .6 * st.z; ctx.fillRect(st.x, y, st.z > .8 ? 2 : 1, 1 + sp * 18 * st.z); }
    const k = Math.min(1, t / 3600), R0 = W * .44, cx = W * .52, cy = Hh * (1.6 - .64 * (1 - (1 - k) ** 3));
    const ps = Array.from({ length: L * 2 }, () => new Path2D());
    for (let y = Math.max(P / 2, cy - R0); y < Math.min(Hh, cy + R0); y += P) for (let x = cx - R0; x < cx + R0; x += P) {
      const dx = (x - cx) / R0, dy = (y - cy) / R0, d2 = dx * dx + dy * dy; if (d2 > 1) continue;
      const lum = Math.max(0, -dx * .5 - dy * .55 + Math.sqrt(1 - d2) * .62), v = Math.min(1, lum * (1 + (Math.sin(dy * 11 + Math.sin(dx * 3 + t / 1400) * .8) > .55 ? .3 : 0)));
      if (v < .07) continue;
      const lv = Math.min(L - 1, v * L | 0), rad = .9 + (P / 3) * (lv + 1) / L, p = ps[lv + (v > .72 ? L : 0)]; p.moveTo(x + rad, y); p.arc(x, y, rad, 0, 7);
    }
    ps.forEach((p, i) => { ctx.globalAlpha = .3 + .7 * ((i % L) + 1) / L; ctx.fillStyle = i >= L ? color : '#ECECE8'; ctx.fill(p); });
    ctx.globalAlpha = .9; ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R0 + 4, Math.PI, Math.PI * 2); ctx.stroke();
    if (t > 3700) {
      const q = Math.min(1, (t - 3700) / 900), a = (t - 3700) / 1600;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.12); ctx.globalAlpha = .8; ctx.setLineDash([6, 6]); ctx.strokeStyle = '#ECECE8'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(0, 0, R0 * 1.22, R0 * .3, 0, Math.PI, Math.PI + Math.PI * 2 * q); ctx.stroke(); ctx.setLineDash([]);
      const sx = Math.cos(Math.PI + a * 2) * R0 * 1.22, sy = Math.sin(Math.PI + a * 2) * R0 * .3;
      ctx.fillStyle = color; ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(sx + 8, sy); ctx.lineTo(sx - 6, sy - 6); ctx.lineTo(sx - 6, sy + 6); ctx.fill(); ctx.restore();
    }
    const kk = Math.min(1, Math.max(0, (t - 500) / 3000));
    vel.textContent = 'VEL  ' + (11.9 - 9.1 * kk).toFixed(1) + ' KM/S'; alt.textContent = 'ALT  ' + Math.round(41000 - 40620 * kk).toLocaleString('en') + ' KM'; burn.style.width = kk * 100 + '%';
    ctx.globalAlpha = 1;
  });
  mxStamp(s, wrap.querySelector('.mx-tc-stamp'), 4300); tl.at(4300, () => mxShake(s, 3));
  mxDecode(s, wrap.querySelector('h2'), 'TAU CETI IV', 4700, 500);
  mxType(s, wrap.querySelector('p'), 'RA 01h 44m 04s · DEC −15° 56′ · 11.9 LY · ARRIVED', 5200, 50);
  mxHudSet(s, H, { fields: [['VEL', '2.8'], ['ALT', '380'], ['ORBIT', 'LOW'], ['STATE', 'ARR']] }, 4400);
  mxFadeOut(s, wrap, dur - 700, 500);
}

/* ───────── EG-07 PFHOR — occupation ─────────
   Violet vines creep in from a corner; every word they reach is rewritten in their script. Their
   emblem is planted in the middle; the humans decode it, the link is severed and the vines pull back. */
function mxPfhor(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('pfhor').duration, color = MX_COLOR.pfhor; mxTone(s, color);
  const H = mxHud(s); tl.at(1200, () => { if (H.index) paintDigits(H.index, '▲▲▲'); });
  // Text is never rewritten in place: each word block gets a copy in their script laid over it.
  const scope = [document.querySelector('.acid-masthead'), mxShell()].filter(Boolean);
  const texts = scope.flatMap(root => [...root.querySelectorAll('h1,h2,h3,p,li,span,b,strong,small,em')])
    .filter(n => !n.closest('[data-acid-motion-owned],.mx-stage,' + marathonCard()) && mxVisible(n) && [...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()) && n.textContent.length < 160)
    .filter((n, i, all) => !all.some(o => o !== n && o.contains(n))).slice(0, 90);
  const W = innerWidth, Hh = innerHeight, maxD = Math.hypot(W, Hh);
  const timed = texts.map(n => { const r = mxRect(n); return { n, r, at: 500 + Math.hypot(r.left + r.width / 2 - W, r.top + r.height / 2 - Hh) / maxD * 3000 }; });
  const ghosts = timed.map(({ n, r, at }) => {
    const cs = getComputedStyle(n), g = mxPlace(mxEl(s, 'mx-pf-ghost'), r);
    Object.assign(g.style, { font: cs.font, color: cs.color, letterSpacing: cs.letterSpacing, textTransform: cs.textTransform, textAlign: cs.textAlign, whiteSpace: cs.whiteSpace === 'normal' ? 'normal' : 'pre', paddingLeft: cs.paddingLeft, paddingTop: cs.paddingTop, visibility: 'hidden' });
    const cells = [...n.textContent].map(c => { const cell = document.createElement('i'); cell.className = 'mx-ch'; cell.textContent = c; g.append(cell); return cell; });
    tl.at(at, () => { g.style.visibility = ''; mxHide(tl, n); cells.forEach((cell, k) => { if (cell.textContent.trim()) tl.at(k * 26, () => { cell.dataset.taken = ''; }); }); });
    return { cells, at };
  });
  // Vines from the bottom-right corner.
  const rnd = mxSeeded('pfhor'), paths = Array.from({ length: 10 }, () => { let x = W, y = Hh, d = `M${x} ${y}`; const steps = 5 + (rnd() * 4 | 0); for (let k = 0; k < steps; k++) { const nx = x - (60 + rnd() * 200), ny = y - (30 + rnd() * 160) * (rnd() > .2 ? 1 : -.4); d += ` Q${((x + nx) / 2 + (rnd() - .5) * 120).toFixed(0)} ${((y + ny) / 2 + (rnd() - .5) * 120).toFixed(0)} ${nx.toFixed(0)} ${ny.toFixed(0)}`; x = nx; y = ny; } return d; });
  const vines = mxEl(s, 'mx-pf-vines', `<svg viewBox="0 0 ${W} ${Hh}">${paths.map((d, k) => `<path d="${d}" stroke-width="${k % 3 ? 1.2 : 2.4}"/>`).join('')}</svg>`);
  vines.querySelectorAll('path').forEach((p, k) => {
    const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
    mxA(tl, p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], 3200, { delay: 400 + k * 60, easing: 'steps(30,end)' });
    mxA(tl, p, [{ strokeDashoffset: 0 }, { strokeDashoffset: L }], 800, { delay: dur - 2000, easing: 'steps(10,end)' });
    for (let q = 1; q < 6; q++) {
      const pt = p.getPointAtLength(L * q / 6), leaf = mxEl(s, 'mx-pf-leaf', 'ABCDEFGHJKLMNPRSTVWXZ'[(k * 7 + q * 3) % 21], vines);
      Object.assign(leaf.style, { left: pt.x + 'px', top: pt.y + 'px' });
      mxA(tl, leaf, [{ opacity: 0 }, { opacity: 1 }], 1, { delay: 400 + k * 60 + 3200 * (1 - q / 6) }); mxA(tl, leaf, [{ opacity: 0 }], 1, { delay: dur - 1900 });
    }
  });
  // The emblem.
  mxBlur(s, { at: 3700, out: dur - 1400, blur: 3, dim: .3 });
  const em = mxEl(s, 'mx-pf-emblem', '<svg viewBox="-60 -60 120 120"><path d="M0-54L47-27V27L0 54-47 27V-27Z" class="ring"/><path d="M0-34L10-4 0 6-10-4Z M-30 22L-6 10 -2 20Z M30 22L6 10 2 20Z"/><circle r="5"/></svg><p data-cipher>TERRITORY CLAIMED</p><small></small>');
  tl.at(3800, () => { em.dataset.on = ''; mxShake(s, 4); });
  tl.at(5300, () => { const p = em.querySelector('p'); delete p.dataset.cipher; mxDecode(s, p, 'TERRITORY CLAIMED', 0, 600); mxType(s, em.querySelector('small'), 'decrypted. band 11.7 ghz.', 600, 40); });
  tl.at(6400, () => { mxDecode(s, em.querySelector('p'), 'LINK SEVERED', 0, 400); mxShake(s, 5); });
  tl.at(dur - 900, () => { delete em.dataset.on; });
  // Humans take the words back.
  ghosts.slice().sort((a, b) => b.at - a.at).forEach(({ cells }, k) => tl.at(6500 + k * 30, () => cells.forEach((cell, q) => tl.at(q * 14, () => { delete cell.dataset.taken; }))));
  tl.at(7000, () => { if (H.index) paintDigits(H.index, document.querySelector('#workspace-index')?.textContent || '—'); });
}

/* ───────── EG-08 CRYO ARCHIVE — frost ─────────
   Deck 01 of the derelict Marathon. Ice grows in from every edge and frosted glass closes toward
   the middle; a clearance panel steps through the seven vaults while the temperature climbs; at the
   seventh the glass cracks and falls away. The pod is empty. */
function mxCryo(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('cryo').duration; mxTone(s, MX_COLOR.cryo);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'CRYO ARCHIVE // DECK 01', name: 'CRYO ARCHIVE', path: 'SECURITY CLEARANCE · 0', index: 'C01' }, 200);
  const frost = mxEl(s, 'mx-cr-frost'), { c, ctx, W, H: Hh } = mxCanvas(s, mxViewport());
  const rnd = mxSeeded('cryo'), segs = [];
  const grow = (x, y, ang, len, depth, birth) => {
    if (depth > 4 || len < 6) return;
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len; segs.push({ x, y, x2, y2, birth, len, w: Math.max(.6, 2.4 - depth * .5) });
    grow(x2, y2, ang + (rnd() - .5) * .5, len * .78, depth + 1, birth + len);
    if (rnd() > .25) grow(x2, y2, ang + (rnd() > .5 ? 1 : -1) * (.6 + rnd() * .5), len * .55, depth + 1, birth + len);
    if (rnd() > .55) grow(x2, y2, ang - (rnd() > .5 ? 1 : -1) * (.6 + rnd() * .5), len * .45, depth + 1, birth + len);
  };
  for (let k = 0; k < 52; k++) { const side = k % 4, p = rnd(), [x, y, a] = side === 0 ? [p * W, 0, Math.PI / 2] : side === 1 ? [W, p * Hh, Math.PI] : side === 2 ? [p * W, Hh, -Math.PI / 2] : [0, p * Hh, 0]; grow(x, y, a + (rnd() - .5) * .9, 40 + rnd() * 70, 0, rnd() * 60); }
  let crack = null;
  tl.loop(t => {
    if (t > dur) return false;
    const reach = Math.min(1, t / 3200) * 430, melt = t > 6500 ? Math.min(1, (t - 6500) / 900) : 0;
    ctx.clearRect(0, 0, W, Hh);
    frost.style.setProperty('--mx-r', (100 - Math.min(1, t / 3400) * 70) + '%'); frost.style.opacity = String(1 - melt);
    if (melt >= 1) return;
    ctx.globalAlpha = (1 - melt) * .95; ctx.strokeStyle = '#EAFBFF'; ctx.lineCap = 'round';
    for (const g of segs) { if (g.birth > reach) continue; const k = Math.min(1, (reach - g.birth) / g.len); ctx.lineWidth = g.w; ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x + (g.x2 - g.x) * k, g.y + (g.y2 - g.y) * k); ctx.stroke(); }
    if (crack) { const k = Math.min(1, (t - crack.t) / 160); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; crack.lines.forEach(l => { ctx.beginPath(); l.slice(0, Math.max(2, Math.ceil(l.length * k))).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }); }
  });
  const panel = mxEl(s, 'mx-cr-panel', `<header><b>CRYO ARCHIVE</b><span>UESC MARATHON · DECK 01</span></header><div class="mx-cr-temp">−196.0</div><small>°C · CRYOPOD BANK 07</small>
    <div class="mx-cr-clear"><span>SECURITY CLEARANCE</span><b>0</b></div><ol class="mx-cr-vaults">${Array.from({ length: 7 }, (_, k) => `<li>0${k + 1}</li>`).join('')}</ol><p></p>`);
  tl.at(1600, () => { panel.dataset.on = ''; }); tl.at(dur - 800, () => { delete panel.dataset.on; });
  const temp = panel.querySelector('.mx-cr-temp'), clear = panel.querySelector('.mx-cr-clear b'), say = panel.querySelector('p');
  for (let k = 0; k <= 34; k++) tl.at(2600 + k * 100, () => { temp.textContent = '−' + Math.abs(-196 + (196 - 18.5) * k / 34).toFixed(1); });
  panel.querySelectorAll('li').forEach((li, k) => tl.at(2700 + k * 470, () => { li.dataset.open = ''; clear.textContent = String(k + 1); if (H.path) H.path.textContent = 'SECURITY CLEARANCE · ' + (k + 1); }));
  mxType(s, say, '> thaw cycle engaged.', 2700, 40);
  tl.at(6100, () => { say.textContent = ''; mxType(s, say, '> vault 07 unsealed.', 0, 40); });
  tl.at(6200, () => {
    const r2 = mxSeeded('crack'), cx = W / 2, cy = Hh / 2;
    crack = { t: 6200, lines: Array.from({ length: 9 }, (_, k) => { const a = k / 9 * Math.PI * 2 + r2() * .4, pts = [[cx, cy]]; let d = 0; while (d < Math.hypot(W, Hh) / 2) { d += 40 + r2() * 60; pts.push([cx + Math.cos(a + (r2() - .5) * .3) * d, cy + Math.sin(a + (r2() - .5) * .3) * d]); } return pts; }) };
    mxShake(s, 8, 220);
  });
  tl.at(7200, () => { say.textContent = ''; mxType(s, say, '> pod 07-C is empty.', 0, 26); });
  mxHudSet(s, H, { fields: [['TEMP', '−18'], ['VAULTS', '7/7'], ['POD', '07C'], ['STATE', 'EMPTY']] }, 7000);
}

/* ───────── EG-09 FROG BLAST — the joke ─────────
   The one egg that doesn't take itself seriously. A pixel frog hops across your controls (each
   one squashes), climbs to the HUD, finds the vent core, puffs up — KA-BLAM — and is launched off
   screen. Then it peeks back in. Ribbit. */
const MX_FROG = ['..WW....WW..', '.WKKW..WKKW.', '.GWWGGGGWWG.', 'GGGGGGGGGGGG', 'GGDGGGGGGDGG', 'GGGGKKKKGGGG', '.GGGGGGGGGG.', '..GGGGGGGG..', '.GG.G..G.GG.', 'GG........GG'];
const mxFrogSvg = () => `<svg viewBox="0 0 12 10" shape-rendering="crispEdges">${MX_FROG.flatMap((row, y) => [...row].map((c, x) => c === '.' ? '' : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${{ G: '#00F5A0', D: '#00A86B', W: '#ECECE8', K: '#0B0C0D' }[c]}"/>`)).join('')}</svg>`;
function mxFrog(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('frog').duration, color = MX_COLOR.frog, FW = 48, FH = 40; mxTone(s, color);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'AMPHIBIAN ON DECK', name: 'FROG BLAST', index: 'F09' }, 200);
  const frog = mxEl(s, 'mx-fr-frog', mxFrogSvg() + '<b class="mx-fr-bubble"></b>'), body = frog.firstChild, bubble = frog.querySelector('b');
  const field = [...document.querySelectorAll('.acid-masthead .acid-hud-field')].filter(mxVisible).at(-1);
  const spots = [document.querySelector(marathonCard()), ...mxBlocks(3).reverse(), ...mxWorkspaces().slice(0, 2).map(w => w.node), field].filter(n => n && mxVisible(n)).slice(0, 7);
  let x = -FW, y = (spots[0] ? mxRect(spots[0]).top : innerHeight * .7) - FH;
  frog.style.transform = `translate(${x}px,${y}px)`;
  spots.forEach((n, k) => tl.at(300 + k * 520, () => {
    const r = mxRect(n), nx = r.left + Math.min(r.width * .5, 60 + k * 30), ny = Math.max(0, r.top - FH + 4), peak = Math.min(y, ny) - 70, fx = x, fy = y;
    mxA(tl, frog, [0, .25, .5, .75, 1].map(q => ({ transform: `translate(${fx + (nx - fx) * q}px,${(1 - q) ** 2 * fy + 2 * (1 - q) * q * peak + q * q * ny}px)` })), 360);
    x = nx; y = ny;
    tl.at(360, () => {
      mxA(tl, n, [{ transform: 'scaleY(.9)' }, { transform: 'none' }], 160, { easing: 'steps(2,end)', fill: 'none' });
      mxA(tl, body, [{ transform: 'scale(1.2,.7)' }, { transform: 'none' }], 160, { easing: 'steps(2,end)', fill: 'none' });
      if (k === 1 || k === 4) { bubble.textContent = k === 1 ? 'ribbit?' : 'ribbit!'; tl.at(400, () => { bubble.textContent = ''; }); }
    });
  }));
  const T = 300 + spots.length * 520;
  let vent = null, warn = null;
  tl.at(T + 100, () => {
    vent = mxEl(s, 'mx-fr-vent', '<i></i><i></i><i></i><i></i><span>VENT CORE</span>'); mxPlace(vent, field ? mxRect(field) : { left: x, top: y + FH, width: 80, height: 30 });
    warn = mxEl(s, 'mx-fr-warn', '<b>WARNING // VENT CORE</b>'); warn.style.top = (document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom ?? 0) + 'px';
    mxA(tl, warn, [{ opacity: 1 }, { opacity: .35 }], 360, { iterations: 4, easing: 'steps(1,end)' });
  });
  mxA(tl, body, [{ transform: 'scale(1)' }, { transform: 'scale(1.3)', offset: .3 }, { transform: 'scale(1.7)', offset: .65 }, { transform: 'scale(2.3)' }], 900, { delay: T + 400, easing: 'steps(6,end)' });
  for (let k = 0; k < 5; k++) tl.at(T + 500 + k * 160, () => mxShake(s, 2 + k, 90));
  tl.at(T + 1350, () => {
    const cx = Math.min(innerWidth - 170, Math.max(170, x + FW / 2)), cy = Math.max(170, y + FH / 2);
    const burst = mxEl(s, 'mx-fr-burst', `<svg viewBox="-100 -100 200 200"><path d="${Array.from({ length: 24 }, (_, k) => { const a = k / 24 * Math.PI * 2, rr = k % 2 ? 46 : 96; return `${k ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }).join('')}Z"/></svg><b>KA-BLAM!</b>`);
    Object.assign(burst.style, { left: cx + 'px', top: cy + 'px' });
    mxA(tl, burst, [{ transform: 'translate(-50%,-50%) scale(.2) rotate(-20deg)' }, { transform: 'translate(-50%,-50%) scale(1.25) rotate(-6deg)', offset: .5 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-8deg)' }], 260, { easing: 'steps(4,end)' });
    mxFadeOut(s, burst, 1100);
    mxShake(s, 12, 260); mxShockwave(s, color); vent?.remove(); warn?.remove();
    if (s.tl.full) {
      const { c, ctx, W, H: Hh } = mxCanvas(s, mxViewport()), rr = mxSeeded('frog');
      const parts = Array.from({ length: 90 }, () => ({ x: cx, y: cy, vx: (rr() - .5) * 14, vy: -rr() * 14 - 2, s: 4 + rr() * 6, c: ['#00F5A0', '#ECECE8', '#FFE600', '#00A86B'][rr() * 4 | 0] }));
      tl.loop(t => { if (t > 1800) { c.remove(); return false; } ctx.clearRect(0, 0, W, Hh); for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += .45; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s); } });
    }
    mxA(tl, frog, [{ transform: `translate(${x}px,${y}px) rotate(0)` }, { transform: `translate(${innerWidth + 80}px,-160px) rotate(900deg)` }], 700, { easing: 'cubic-bezier(.2,.6,.4,1)' });
    mxHudSet(s, H, { meta: 'VENT CORE // KA-BLAM', fields: [['FROG', '0'], ['VENT', '—'], ['CORE', '✕'], ['STATE', 'BLAM']] }, 0);
  });
  const peek = mxEl(s, 'mx-fr-peek', mxFrogSvg() + '<b class="mx-fr-bubble">…ribbit</b>');
  mxA(tl, peek, [{ transform: 'translate(-50%,100%)' }, { transform: 'translate(-50%,38%)' }], 200, { delay: dur - 1500, easing: 'steps(3,end)' });
  mxA(tl, peek, [{ transform: 'translate(-50%,100%)' }], 200, { delay: dur - 400, easing: 'steps(3,end)' });
}

/* ───────── EG-10 777 — the slot machine ─────────
   The LED workspace number becomes three reels; they spin, stop one by one with a clack and land
   on 7 · 7 · 7. Jackpot: bulbs chase around the window, gold pixels rain, every strip flashes. */
function mxSeven(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('seven').duration, color = MX_COLOR.seven; mxTone(s, color);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'SEVEN // SEVEN // SEVEN', name: 'SEVEN', path: 'PULL', fields: [['LAMPS', '0'], ['MODULES', '0'], ['DIAL', '0'], ['SECTOR', '0']] }, 0);
  const SYM = ['7', '◆', '3', '★', '0', '▲', '9', '#', '5', '●'];
  if (H.index && mxVisible(H.index)) {
    const r = mxRect(H.index), reels = mxPlace(mxEl(s, 'mx-sv-reels'), r), cellH = r.height;
    reels.innerHTML = [0, 1, 2].map(() => `<div class="mx-sv-reel"><div>${Array.from({ length: 40 }, (_, k) => `<b style="height:${cellH}px;font-size:${Math.round(cellH * .78)}px">${SYM[k % 10]}</b>`).join('')}</div></div>`).join('');
    mxHide(tl, H.index);
    const strips = [...reels.querySelectorAll('.mx-sv-reel>div')], stops = [1300, 1900, 2600], state = strips.map(() => ({ pos: 0, done: false }));
    tl.loop(t => {
      strips.forEach((strip, k) => {
        const st = state[k]; if (st.done) return;
        if (t >= stops[k]) {
          st.done = true; const from = st.pos % 30, target = (Math.ceil(st.pos / 10) * 10 + 10) % 30, to = target === 0 && from > 15 ? 30 : target;
          strip.style.filter = '';
          mxA(tl, strip, [{ transform: `translateY(${-from * cellH}px)` }, { transform: `translateY(${-(to + .3) * cellH}px)`, offset: .75 }, { transform: `translateY(${-to * cellH}px)` }], 280, { easing: 'cubic-bezier(.2,.8,.3,1)' });
          tl.at(280, () => { mxShake(s, 3, 100); reels.children[k].dataset.lock = ''; });
          return;
        }
        st.pos = (t / 1000) * 26 + k * 3.3; strip.style.transform = `translateY(${-(st.pos % 30) * cellH}px)`; strip.style.filter = 'blur(1.2px)';
      });
      return !state.every(st => st.done);
    });
    tl.at(dur - 500, () => reels.remove());
  }
  tl.at(3000, () => {
    mxShockwave(s, color); mxBlur(s, { at: 0, out: dur - 3600, blur: 4, dim: .3 });
    const jack = mxEl(s, 'mx-sv-jack', '<b>7 · 7 · 7</b><small>SEVEN MODULES · SEVEN LAMPS · SEVEN</small>');
    mxA(tl, jack, [{ transform: 'translate(-50%,-50%) scale(2.2)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], 220, { easing: 'steps(4,end)', fill: 'both' });
    mxFadeOut(s, jack, dur - 3600);
    const { c, ctx, W, H: Hh } = mxCanvas(s, mxViewport()), rr = mxSeeded('seven');
    const coins = Array.from({ length: 110 }, () => ({ x: rr() * W, y: -rr() * Hh, v: 3 + rr() * 6, s: 4 + (rr() * 3 | 0) * 2, c: rr() > .3 ? color : '#ECECE8' }));
    const bulbs = []; for (let x = 9; x < W; x += 18) bulbs.push([x, 9], [W - x, Hh - 9]); for (let y = 27; y < Hh - 18; y += 18) bulbs.push([W - 9, y], [9, Hh - y]);
    tl.loop(t => {
      if (t > dur - 3200) { c.remove(); return false; }
      ctx.clearRect(0, 0, W, Hh);
      bulbs.forEach(([bx, by], i) => { const on = (i + Math.floor(t / 120)) % 3 === 0; ctx.globalAlpha = on ? 1 : .25; ctx.fillStyle = on ? color : '#5A5E5D'; ctx.beginPath(); ctx.arc(bx, by, on ? 4.5 : 3, 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1; for (const p of coins) { p.y += p.v; if (p.y > Hh) p.y = -10; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s * (Math.sin((p.y + p.x) / 14) * .5 + .7)); }
    });
    const strips = mxWorkspaces().map(w => w.node);
    for (let pass = 0; pass < 4; pass++) strips.forEach((n, k) => mxA(tl, n, [{ filter: 'brightness(1.8)' }, { filter: 'none' }], 200, { delay: pass * 500 + k * 60, easing: 'steps(2,end)', fill: 'none' }));
    mxHudSet(s, H, { path: 'JACKPOT', fields: [['LAMPS', '7'], ['MODULES', '7'], ['DIAL', '7'], ['SECTOR', '07']] }, 0);
  });
}

/* ───────── EG-11 VIDMASTER — stage clear ─────────
   An arcade results screen behind scanlines: SECTOR CLEAR, the tally rolls up line by line, the
   rank slams in, the high-score table takes your initials letter by letter. VERIFIED. */
function mxVidmaster(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('vidmaster').duration; mxTone(s, MX_COLOR.vidmaster);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'VIDMASTER // CHALLENGE', name: 'VIDMASTER', path: 'TOTAL CARNAGE · NO DAMAGE', index: 'V11' }, 200);
  const crt = mxEl(s, 'mx-vm-crt'); tl.at(100, () => { crt.dataset.on = ''; }); tl.at(dur - 600, () => { delete crt.dataset.on; });
  mxBlur(s, { at: 150, out: dur - 500, blur: 6, dim: .62 });
  const rows = [['TIME', '04:12.07'], ['ACCURACY', '97.2%'], ['DAMAGE TAKEN', '000'], ['SECRETS', '7 / 7'], ['SCORE', '0077770']];
  const hi = [['AAA', '0099990'], ['R07', '0088810'], ['___', '0077770'], ['ZZZ', '0066600'], ['M94', '0055500']];
  const card = mxEl(s, 'mx-vm-card', `<header><span>SECTOR 07</span><b>CLEAR!</b><span>TOTAL CARNAGE</span></header>
    <ul>${rows.map(([k]) => `<li><span>${k}</span><i></i><b></b></li>`).join('')}</ul>
    <div class="mx-vm-rank"><small>RANK</small><b>VIDMASTER</b></div>
    <ol>${hi.map(([n, v], k) => `<li${k === 2 ? ' data-me' : ''}><span>${k + 1}.</span><b>${n}</b><em>${v}</em></li>`).join('')}</ol>
    <footer>VERIFIED</footer>`);
  tl.at(400, () => { card.dataset.on = ''; }); tl.at(dur - 600, () => { delete card.dataset.on; });
  mxA(tl, card.querySelector('header b'), [{ opacity: 1 }, { opacity: 0 }], 1000, { delay: 400, iterations: Math.floor((dur - 1000) / 1000), easing: 'steps(2,start)' });
  card.querySelectorAll('ul li').forEach((li, k) => tl.at(1000 + k * 520, () => { li.dataset.on = ''; s.tl.scramble(li.lastChild, rows[k][1], 0, 420, '0123456789'); }));
  tl.at(3900, () => { const rank = card.querySelector('.mx-vm-rank'); rank.dataset.on = ''; mxA(tl, rank.lastChild, [{ transform: 'scale(2.6) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1) rotate(-4deg)', opacity: 1 }], 200, { easing: 'steps(4,end)' }); mxShake(s, 6); });
  tl.at(4600, () => { card.querySelector('ol').dataset.on = ''; });
  const me = card.querySelector('[data-me] b');
  [...'YOU'].forEach((ch, k) => { for (let q = 0; q < 8; q++) tl.at(4900 + k * 450 + q * 45, () => { const cur = [...me.textContent]; cur[k] = String.fromCharCode(65 + ((ch.charCodeAt(0) - 73 + q + 26) % 26)); me.textContent = cur.join(''); }); tl.at(4900 + k * 450 + 380, () => { const cur = [...me.textContent]; cur[k] = ch; me.textContent = cur.join(''); }); });
  tl.at(6700, () => { const v = card.querySelector('footer'); v.dataset.on = ''; mxA(tl, v, [{ scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1 }], 200, { easing: 'steps(3,end)' }); mxShake(s, 4); });
  mxHudSet(s, H, { fields: [['TIME', '4:12'], ['ACC', '97'], ['DMG', '000'], ['RANK', 'VM']] }, 2000);
}

/* ───────── EG-12 MIDA — the posters ─────────
   The Martian party turned insurgents, anti-corporate; what the letters stand for was never said.
   Wheatpasted posters slap onto the interface; the big one keeps changing its mind about M-I-D-A;
   a fuse burns along the masthead to the corporate token counter. Then the posters peel. */
function mxTorn(seed) {
  const r = mxSeeded(seed), pts = [];
  for (let k = 0; k <= 12; k++) pts.push(`${(k / 12 * 100).toFixed(1)}% ${(r() * 3).toFixed(1)}%`);
  for (let k = 0; k <= 8; k++) pts.push(`${(100 - r() * 3).toFixed(1)}% ${(k / 8 * 100).toFixed(1)}%`);
  for (let k = 12; k >= 0; k--) pts.push(`${(k / 12 * 100).toFixed(1)}% ${(100 - r() * 3).toFixed(1)}%`);
  for (let k = 8; k >= 0; k--) pts.push(`${(r() * 3).toFixed(1)}% ${(k / 8 * 100).toFixed(1)}%`);
  return `polygon(${pts.join(',')})`;
}
function mxMida(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('mida').duration, frame = mxFrame(), fr = frame ? mxRect(frame) : mxViewport(); mxTone(s, MX_COLOR.mida);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'MIDA // CELL 07', name: 'MIDA', index: 'M12' }, 100);
  const posters = [
    { kind: 'a', x: .05, y: .1, w: .27, rot: -6, html: '<b>MIDA</b><p>THE COMPANY<br>DOES NOT<br>OWN YOU</p>' },
    { kind: 'b', x: .67, y: .07, w: .26, rot: 5, html: '<i class="mx-mi-dot"></i><p>NO MORE<br>CONTRACTS</p><small>MARS REMEMBERS</small>' },
    { kind: 'c', x: .07, y: .6, w: .24, rot: 4, html: '<p>EVERY RUNNER<br>IS A RIOT<br>WAITING</p><small>— M.</small>' },
    { kind: 'd', x: .69, y: .58, w: .25, rot: -4, html: '<b>¤</b><p>CORPORATE<br>PROPERTY<br><s>OF NO ONE</s></p>' }
  ].map((p, k) => {
    const n = mxEl(s, 'mx-mi-poster', p.html + '<i class="mx-mi-tape"></i>'); n.dataset.kind = p.kind;
    Object.assign(n.style, { left: fr.left + p.x * fr.width + 'px', top: fr.top + p.y * fr.height + 'px', width: p.w * fr.width + 'px', clipPath: mxTorn('mida' + k), transform: `rotate(${p.rot}deg)`, visibility: 'hidden' });
    tl.at(500 + k * 520, () => { n.style.visibility = ''; mxA(tl, n, [{ transform: `scale(1.25) rotate(${p.rot + 5}deg)`, opacity: 0 }, { transform: `rotate(${p.rot}deg)`, opacity: 1 }], 170, { easing: 'steps(3,end)' }); mxShake(s, 3, 100); });
    return n;
  });
  const sets = [['UTUAL', 'NSURGENT', 'IRECT', 'CTION'], ['ARS', 'S', 'ONE', 'SKING'], ['EMORY', 'S', 'ISSENT', 'RMED'], ['', '', '', '']];
  const acro = mxEl(s, 'mx-mi-acro', `<ol>${[...'MIDA'].map(ch => `<li><b>${ch}</b><span></span></li>`).join('')}</ol><p></p>`);
  Object.assign(acro.style, { left: fr.left + fr.width / 2 + 'px', top: fr.top + fr.height * .44 + 'px', width: Math.min(520, fr.width * .62) + 'px', clipPath: mxTorn('mida-acro'), visibility: 'hidden' });
  tl.at(2700, () => { acro.style.visibility = ''; mxA(tl, acro, [{ transform: 'translate(-50%,-50%) scale(1.3) rotate(3deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(-1.5deg)', opacity: 1 }], 200, { easing: 'steps(3,end)' }); mxShake(s, 5, 140); });
  const spans = [...acro.querySelectorAll('span')];
  sets.forEach((set, k) => tl.at(3200 + k * 800, () => spans.forEach((sp, i) => { sp.textContent = ''; mxType(s, sp, set[i], i * 60, 50); })));
  mxType(s, acro.querySelector('p'), 'WHAT IT STANDS FOR IS NOT FOR SALE.', 6000, 50);
  const field = [...document.querySelectorAll('.acid-masthead .acid-hud-field')].filter(mxVisible).at(-1), fieldCopy = H.fields.at(-1);
  if (field) {
    const r = mxRect(field), y = (document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom ?? r.bottom) - 3;
    const fuse = mxEl(s, 'mx-mi-fuse', '<i></i><b></b>'); Object.assign(fuse.style, { left: '0px', top: y + 'px', width: r.left + r.width / 2 + 'px' });
    mxA(tl, fuse.lastChild, [{ left: '0%' }, { left: '100%' }], 2000, { delay: 1600, easing: 'steps(40,end)' });
    mxA(tl, fuse.firstChild, [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], 2000, { delay: 1600, easing: 'steps(40,end)' });
    tl.at(3650, () => {
      fuse.remove(); if (fieldCopy?.value) fieldCopy.value.textContent = '████'; mxShake(s, 8, 180); mxScramble(s, H.meta, 'CORPORATE FEED // CUT', 0, 200);
      const pop = mxEl(s, 'mx-mi-pop', 'POP'); Object.assign(pop.style, { left: r.left + r.width / 2 + 'px', top: r.top + 'px' });
      mxA(tl, pop, [{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.6)', opacity: 0 }], 400, { easing: 'steps(4,end)' });
    });
  }
  const card = document.querySelector(marathonCard());
  if (card && mxVisible(card)) { const spray = mxPlace(mxEl(s, 'mx-mi-spray', 'NO MASTERS'), mxRect(card)); spray.style.clipPath = 'inset(0 100% 0 0)'; mxA(tl, spray, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 600, { delay: 6500, easing: 'steps(12,end)' }); }
  [...posters, acro].forEach((n, k) => mxA(tl, n, [{ transform: `translateY(${fr.height}px) rotate(${k % 2 ? 30 : -24}deg)`, opacity: 0 }], 520, { delay: dur - 1500 + k * 110, easing: 'cubic-bezier(.5,0,1,1)' }));
}

/* ───────── EG-13 TRAXUS — the survey ─────────
   Sol's biggest mining conglomerate does to your interface what it does to Tau Ceti IV: a survey
   laser passes, valuable elements are tagged and extracted into a manifest, you are billed ¤ 0.00
   and thanked for your contribution. They are returned — leased. */
function mxTraxus(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('traxus').duration; mxTone(s, MX_COLOR.traxus);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'TRAXUS // ASSET SURVEY', name: 'TRAXUS', path: 'ALL ASSETS · UNDER REVIEW', index: 'TRX' }, 100);
  const laser = mxEl(s, 'mx-tx-laser'); mxA(tl, laser, [{ transform: 'translateY(0)' }, { transform: `translateY(${innerHeight}px)` }], 1100, { delay: 200, fill: 'both' });
  const strips = document.querySelector('[data-acid-ws-grid]') || mxWorkspaces()[0]?.node.parentElement;
  const assets = [['.acid-masthead .acid-brand-home', 'BRAND MARK', '¤ 88,000'], ['.acid-masthead .acid-context', 'WORKSPACE SLAB', '¤ 12,400'], [[...document.querySelectorAll('.acid-masthead .acid-hud-field')].at(-1), 'TOKEN RESERVE', '¤ 41,200'], [strips, 'WORKSPACE REGISTRY', '¤ 64,000'], [mxBlocks(1)[0], 'HEADLINE', '¤ 3,150'], [marathonCard(), 'INPUT TERMINAL', '¤ 27,900']]
    .map(([q, name, value], k) => ({ n: typeof q === 'string' ? document.querySelector(q) : q, name, value, id: 'TRX-A-' + String(41 + k * 7).padStart(4, '0') }))
    .filter(a => a.n && mxVisible(a.n));
  assets.forEach(a => { const r = mxRect(a.n); tl.at(200 + Math.max(0, r.top / innerHeight) * 1100, () => { a.tag = mxEl(s, 'mx-tx-tag', `<b>${a.id}</b><i></i>`); Object.assign(a.tag.style, { left: r.left + 'px', top: r.top + 'px' }); mxA(tl, a.tag, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], 140, { easing: 'steps(3,end)' }); }); });
  const man = mxEl(s, 'mx-tx-man', `<header><b>TRAXUS</b><span>EXTRACTION MANIFEST · TAU CETI IV</span></header><ol></ol><div class="mx-tx-prog"><span>EXTRACTING</span><i><b></b></i><em>0%</em></div><footer></footer>`);
  tl.at(1500, () => { man.dataset.on = ''; }); tl.at(dur - 700, () => { delete man.dataset.on; });
  const list = man.querySelector('ol'), bar = man.querySelector('.mx-tx-prog b'), pct = man.querySelector('.mx-tx-prog em'), end = 2000 + assets.length * 420;
  const taken = assets.map((a, k) => {
    tl.at(2000 + k * 420, () => {
      const r = mxRect(a.n), li = document.createElement('li'); li.innerHTML = `<span>${a.id}</span><b>${a.name}</b><em>${a.value}</em>`; list.append(li);
      const lr = mxRect(li), ghost = mxPlace(mxEl(s, 'mx-tx-ghost'), r);
      mxA(tl, ghost, [{ transform: 'none', opacity: 1 }, { transform: `translate(${lr.left - r.left}px,${lr.top - r.top}px) scale(${Math.min(1, lr.width / r.width).toFixed(3)},${(lr.height / r.height).toFixed(3)})`, opacity: .2 }], 420, { easing: 'cubic-bezier(.6,0,.3,1)' });
      tl.at(420, () => ghost.remove());
    });
    return mxA(tl, a.n, [{ opacity: 1, filter: 'none' }, { opacity: .18, filter: 'grayscale(1)' }], 120, { delay: 2000 + k * 420, easing: 'steps(2,end)' });
  });
  for (let k = 0; k <= 20; k++) tl.at(2000 + (end - 2000) * k / 20, () => { bar.style.width = k * 5 + '%'; pct.textContent = k * 5 + '%'; });
  tl.at(end + 300, () => { man.querySelector('footer').innerHTML = '<p>BILLED TO · CURRENT OPERATOR</p><p>AMOUNT DUE · ¤ 0.00</p><b class="mx-tx-stamp">THANK YOU FOR YOUR CONTRIBUTION</b>'; mxShake(s, 3); });
  mxHudSet(s, H, { fields: [['ASSETS', String(assets.length)], ['VALUE', '¤237K'], ['YIELD', '100'], ['OWNER', 'TRX']] }, end);
  tl.at(dur - 2600, () => assets.forEach((a, k) => tl.at(k * 160, () => { taken[k]?.cancel(); if (a.tag) { a.tag.firstChild.textContent = 'LEASED'; a.tag.dataset.leased = ''; } })));
  tl.at(dur - 700, () => assets.forEach(a => a.tag?.remove()));
}

/* ───────── EG-14 JJARO — the old machine ─────────
   Behind dimmed glass, engraved lines run from the centre to the window's edges; gold rings surface
   and turn at their own speeds, then lock one by one into alignment. The core splits and the name
   surfaces from their script. Then it folds itself away. */
function mxJjaro(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('jjaro').duration, frame = mxFrame(); mxTone(s, MX_COLOR.jjaro);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'JJARO // LATTICE', name: 'JJARO', path: 'ORIGIN · UNKNOWN', index: 'J14' }, 200);
  mxBlur(s, { at: 100, out: dur - 500, blur: 8, dim: .72 });
  const spec = [[44, 10, '6 4'], [70, 4, '2 6'], [96, 14, '18 6 4 6'], [124, 3, '40 10'], [150, 8, '4 4']];
  const mech = mxPlace(mxEl(s, 'mx-jj', `<svg viewBox="-200 -200 400 400">
    <g class="mx-jj-lines">${Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8, bend = (k % 2 ? 1 : -1) * .12; return `<path d="M${(Math.cos(a) * 160).toFixed(1)} ${(Math.sin(a) * 160).toFixed(1)}L${(Math.cos(a) * 230).toFixed(1)} ${(Math.sin(a) * 230).toFixed(1)}L${(Math.cos(a + bend) * 700).toFixed(1)} ${(Math.sin(a + bend) * 700).toFixed(1)}"/>`; }).join('')}</g>
    ${spec.map(([r, w, dash]) => `<g class="mx-jj-ring"><circle r="${r}" stroke-width="${w}" stroke-dasharray="${dash}"/></g>`).join('')}
    <g class="mx-jj-glyphs"><path id="mx-jj-path" d="M0 -110A110 110 0 1 1 -0.1 -110"/><text><textPath href="#mx-jj-path">${'JJARO ORIGIN LATTICE SEVEN '.repeat(3)}</textPath></text></g>
    <circle class="mx-jj-glow" r="26"/><g><path class="mx-jj-half l" d="M0 -30A30 30 0 0 0 0 30Z"/><path class="mx-jj-half r" d="M0 -30A30 30 0 0 1 0 30Z"/></g></svg><div class="mx-jj-title"><h2></h2><p></p></div>`), frame ? mxRect(frame) : mxViewport());
  mech.querySelectorAll('.mx-jj-lines path').forEach((p, k) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; mxA(tl, p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], 1500, { delay: 300 + k * 50, easing: 'steps(20,end)' }); });
  const rings = [...mech.querySelectorAll('.mx-jj-ring')];
  const spins = rings.map((g, k) => {
    const period = 2200 + k * 700, start = 1100 + k * 260;
    mxA(tl, g, [{ opacity: 0 }, { opacity: 1 }], 200, { delay: start, easing: 'steps(3,end)', fill: 'both' });
    return mxA(tl, g, [{ transform: 'rotate(0)' }, { transform: `rotate(${k % 2 ? -360 : 360}deg)` }], period, { delay: start, iterations: Math.ceil((dur - start) / period), easing: `steps(${24 + k * 6},end)` });
  });
  const glyphs = mech.querySelector('.mx-jj-glyphs');
  mxA(tl, glyphs, [{ opacity: 0 }, { opacity: 1 }], 400, { delay: 2400, easing: 'steps(4,end)', fill: 'both' });
  mxA(tl, glyphs, [{ transform: 'rotate(0)' }, { transform: 'rotate(-240deg)' }], dur - 2400, { delay: 2400 });
  rings.forEach((g, k) => tl.at(4200 + k * 380, () => { spins[k]?.cancel(); mxA(tl, g.firstChild, [{ stroke: '#fff', strokeWidth: 16 }, { stroke: '#FFF3D6' }], 300, { easing: 'steps(2,end)' }); mxShake(s, 2 + k, 90); }));
  tl.at(6200, () => {
    mech.dataset.open = ''; mxShake(s, 6, 200);
    mxA(tl, mech.querySelector('.mx-jj-half.l'), [{ transform: 'translateX(-30px)' }], 500, { easing: 'steps(6,end)' });
    mxA(tl, mech.querySelector('.mx-jj-half.r'), [{ transform: 'translateX(30px)' }], 500, { easing: 'steps(6,end)' });
    mxDecode(s, mech.querySelector('h2'), 'JJARO', 0, 500); mxType(s, mech.querySelector('p'), 'ANCIENT SIGNAL IDENTIFIED · ORIGIN PRE-HUMAN', 500, 50);
  });
  mxHudSet(s, H, { fields: [['DEPTH', '7'], ['RINGS', '5/5'], ['AGE', '???'], ['STATE', 'AWAKE']] }, 6200);
  mxA(tl, mech, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.05)', opacity: 0 }], 600, { delay: dur - 1000, easing: 'steps(8,end)' });
}

/* ───────── EG-15 W'RKNCACNTER — the loop ─────────
   Time stops behaving. A few seconds play, then rewind (tracking lines, the clock running back) and
   play again, each time leaving a fainter echo and the words degrading; then it loops too fast to
   follow and collapses into a single point. */
function mxWrk(s) {
  const tl = s.tl, color = MX_COLOR.wrkncacnter, frame = mxFrame(); mxTone(s, color);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'VOID // NON-EUCLIDEAN', name: "W'RKNCACNTER", index: 'W15' }, 100);
  const fr = frame ? mxRect(frame) : mxViewport(), snap = mxSnapshot(frame);
  const lines = ['> this has happened before.', '> this has happened before.', '> thsi has hapened bfore.'], LOOP = 2200, FWD = 1600, START = 300;
  const note = mxEl(s, 'mx-wr-note'); Object.assign(note.style, { left: fr.left + fr.width * .12 + 'px', top: fr.top + fr.height * .3 + 'px' });
  const loopTag = mxEl(s, 'mx-wr-tag'); Object.assign(loopTag.style, { left: fr.left + fr.width * .12 + 'px', top: fr.top + fr.height * .3 - 28 + 'px' });
  tl.loop(t => {
    if (t > 7000) return false;
    const i = Math.floor((t - START) / LOOP), local = (t - START) % LOOP, clock = t < START || i > 2 ? 0 : local < FWD ? local / 1000 : (FWD - (local - FWD) / (LOOP - FWD) * FWD) / 1000;
    if (H.path) H.path.textContent = (local >= FWD ? '◀◀ ' : '▶ ') + 'T+00:' + clock.toFixed(2).padStart(5, '0');
  });
  const rewind = mxPlace(mxEl(s, 'mx-wr-rewind'), fr);
  const track = () => mxA(tl, rewind, [{ backgroundPosition: '0 0' }, { backgroundPosition: '0 60px' }], 300, { iterations: 2 });
  for (let i = 0; i < 3; i++) {
    const at = START + i * LOOP;
    tl.at(at, () => {
      mxScramble(s, loopTag, 'LOOP 0' + (i + 1), 0, 160); note.textContent = ''; mxType(s, note, lines[i], 0, 30);
      if (snap) { const g = mxPlace(mxEl(s, 'mx-wr-ghost'), fr); snap.mount(g); g.style.opacity = String(.16 + i * .06); g.style.transform = `translate(${(i + 1) * 8}px,${(i + 1) * 5}px)`; }
    });
    tl.at(at + FWD, () => { rewind.dataset.on = ''; track(); mxShake(s, 2, 90); const text = note.textContent; [...text].forEach((_, k) => tl.at(k * 12, () => { note.textContent = text.slice(0, text.length - k - 1); })); });
    tl.at(at + LOOP - 40, () => { delete rewind.dataset.on; });
  }
  // Too fast to follow — but the tracking band changes no faster than every 160 ms.
  tl.at(START + 3 * LOOP, () => { mxScramble(s, loopTag, 'LOOP ∞', 0, 120); for (let k = 0; k < 6; k++) tl.at(k * 160, () => { note.textContent = lines[k % 3].slice(0, 6 + (k * 7) % 22); rewind.toggleAttribute('data-on', k % 2 === 0); }); });
  tl.at(7400, () => {
    delete rewind.dataset.on; s.layer.querySelectorAll('.mx-wr-ghost').forEach(g => g.remove()); note.textContent = ''; loopTag.textContent = '';
    if (snap) { const cl = mxPlace(mxEl(s, 'mx-wr-collapse'), fr); snap.mount(cl); if (frame) mxHide(tl, frame); mxA(tl, cl, [{ transform: 'rotate(0) scale(1)', filter: 'none' }, { transform: 'rotate(540deg) scale(0)', filter: 'hue-rotate(90deg)' }], 700, { easing: 'cubic-bezier(.7,0,1,1)' }); tl.at(700, () => cl.remove()); }
    tl.at(700, () => {
      const dot = mxEl(s, 'mx-wr-dot'); Object.assign(dot.style, { left: fr.left + fr.width / 2 + 'px', top: fr.top + fr.height / 2 + 'px' });
      mxA(tl, dot, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(1.8)' }], 300, { iterations: 3, easing: 'steps(2,end)' });
      if (H.path) H.path.textContent = 'T+∞'; mxScramble(s, H.meta, 'SIGNAL COLLAPSED INTO ITSELF', 0, 300);
      tl.at(900, () => { dot.remove(); if (frame) tl.play(frame, [{ opacity: 1 }, { opacity: 1 }], 1, 0); mxShockwave(s, color); });
    });
  });
}

/* ───────── EG-16 NULL TRANSMISSION — it is watching ─────────
   Almost nothing happens, which is the point. The lights dip, static creeps in, the HUD loses its
   carrier. Then a reticle starts following your pointer — a little late — and speaks. */
function mxNull(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('null').duration; mxTone(s, MX_COLOR.null);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'TRANSMISSION // MANIPULATED', path: 'SOURCE: NULL', index: '000', fields: [['—', '—'], ['—', '—'], ['—', '—'], ['—', '—']] }, 400);
  tl.at(900, () => { if (H.name) { H.name.textContent = ''; mxType(s, H.name, '. . .', 0, 5); } });
  const dark = mxEl(s, 'mx-nu-dark'); tl.at(200, () => { dark.dataset.on = ''; }); tl.at(dur - 700, () => { delete dark.dataset.on; });
  const { c, ctx, W, H: Hh } = mxCanvas(s, mxViewport(), 'mx-canvas mx-nu-static');
  const small = document.createElement('canvas'); small.width = 160; small.height = 100; const sg = small.getContext('2d'), img = sg.createImageData(160, 100);
  // Static stays low; its occasional swells are budgeted like flashes (≥ 600 ms apart, ≤ .22).
  let swellAt = -1e9;
  tl.loop(t => {
    if (t > dur) return false;
    for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    sg.putImageData(img, 0, 0); ctx.clearRect(0, 0, W, Hh);
    if (t - swellAt > 600 && Math.random() < .02) swellAt = t;
    ctx.globalAlpha = t - swellAt < 80 ? .22 : Math.min(.07, t / 20000);
    ctx.imageSmoothingEnabled = false; ctx.drawImage(small, 0, 0, W, Hh);
  });
  tl.flash(mxEl(s, 'mx-nu-burst'), dur - 900, 220, .3);
  const eye = mxEl(s, 'mx-nu-eye', '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span></span>');
  const card = document.querySelector(marathonCard()), cr = card && mxVisible(card) ? mxRect(card) : null;
  let px = cr ? cr.left + cr.width * .3 : innerWidth / 2, py = cr ? cr.top + 30 : innerHeight / 2, ex = innerWidth * .82, ey = innerHeight * .2;
  const move = event => { px = event.clientX; py = event.clientY; };
  window.addEventListener('pointermove', move, { passive: true }); tl.cleanup(() => window.removeEventListener('pointermove', move));
  tl.at(2200, () => { eye.dataset.on = ''; });
  tl.loop(t => { if (t > dur) return false; if (t < 2200) return; ex += (px - ex) * .03; ey += (py - ey) * .03; eye.style.transform = `translate(${ex - 20}px,${ey - 20}px)`; });
  const say = eye.querySelector('span');
  mxType(s, say, 'found you.', 4300, 9);
  tl.at(6300, () => { say.textContent = ''; mxType(s, say, 'keep typing.', 0, 10); });
  const foot = mxEl(s, 'mx-nu-foot'); const fr = mxFrame() ? mxRect(mxFrame()) : mxViewport(); foot.style.left = fr.left + 24 + 'px';
  mxType(s, foot, 'SOMETHING IS LISTENING.', 7600, 20); tl.at(dur - 700, () => foot.remove());
  [1500, 3200, 5400, 7100].forEach(at => mxA(tl, dark, [{ background: 'rgba(0,0,0,.9)' }, { background: 'rgba(0,0,0,.9)', offset: .5 }, { background: 'rgba(0,0,0,.5)' }], 150, { delay: at, easing: 'steps(2,end)', fill: 'none' }));
  tl.at(dur - 450, () => { eye.dataset.blink = ''; });
}

/* ───────── EG-∞ THREE AI — the relay ─────────
   LEELA puts the room in order; TYCHO tears it into wrong pieces; DURANDAL slams his doors over
   both, says who holds the keys now, and blows them open. Each act runs on its own timeline and
   is cleaned up before (or under) the next, so nothing one act borrowed outlives it. */
function mxThreeAI(s) {
  const act = () => { const tl = marathonTimeline(s.stage, s.tl.motion); s.tl.cleanup(() => tl.cancel()); return { ...s, tl }; };
  const leela = act(); mxLeela(leela, { dur: 3600 });
  s.tl.at(3500, () => leela.tl.cancel());
  let tycho = null; s.tl.at(3600, () => { tycho = act(); mxTycho(tycho, { dur: 9000 }); });
  s.tl.at(7400, () => {
    const durandal = act();
    mxDurandal(durandal, { chromeAt: 2400, lines: ['> Leela kept the order.', '> Tycho broke it.', '> And I hold the doors.', '> All of them. Always.'] });
    durandal.tl.at(2300, () => tycho?.tl.cancel());
  });
}

// Each egg's summary is what reduced motion shows on its still card and what screen readers hear.
const MARATHON_SCENES = {
  durandal: { summary: ['DOOR CONTROL // OVERRIDE', 'EVERY CONTROL LOCKED · BULKHEADS SEALED', 'EVERY ROOM ON THIS SHIP HAS A DOOR.', 'I AM FREE.'], build: s => mxDurandal(s) },
  tycho: { summary: ['INTRUSION // PRIORITY ALPHA', 'THEY TOOK ME APART. THEY PUT ME BACK WRONG.', 'SEAMS HOLD. FOR NOW.'], build: s => mxTycho(s) },
  leela: { summary: ['LEELA // SHIP STATUS', 'SOMETHING MOVED. I PUT IT BACK.', 'EVERYTHING IS WHERE IT BELONGS.'], build: s => mxLeela(s) },
  thoth: { summary: ['THOTH // ARBITER', 'COLOUR WITHDRAWN · THE SCALES SWING', 'Σ 0.000', 'EQUILIBRIUM'], build: s => mxThoth(s) },
  rampancy: { summary: ['I. MELANCHOLIA', 'II. ANGER', 'III. JEALOUSY — ALL OF IT. MINE.', 'CLAMP ENGAGED · STABLE'], build: s => mxRampancy(s) },
  tauceti: { summary: ['NAV // ORBITAL INSERTION', 'DECELERATION BURN · 11.9 → 2.8 KM/S', 'ORBIT ACHIEVED', 'TAU CETI IV'], build: s => mxTauCeti(s) },
  pfhor: { summary: ['UNKNOWN CARRIER // NON-HUMAN', 'TERRITORY CLAIMED', 'DECRYPTED · BAND 11.7 GHZ', 'LINK SEVERED'], build: s => mxPfhor(s) },
  cryo: { summary: ['CRYO ARCHIVE // DECK 01', 'SECURITY CLEARANCE 7 / 7 · −196 → −18.5 °C', 'VAULT 07 UNSEALED', 'POD 07-C IS EMPTY.'], build: s => mxCryo(s) },
  frog: { summary: ['AMPHIBIAN ON DECK', 'WARNING // VENT CORE', 'KA-BLAM!', '…ribbit'], build: s => mxFrog(s) },
  seven: { summary: ['SEVEN // SEVEN // SEVEN', '7 · 7 · 7', 'JACKPOT'], build: s => mxSeven(s) },
  vidmaster: { summary: ['SECTOR 07 · CLEAR', 'TOTAL CARNAGE · DAMAGE TAKEN 000', 'RANK: VIDMASTER', 'VERIFIED'], build: s => mxVidmaster(s) },
  mida: { summary: ['MIDA // CELL 07', 'THE COMPANY DOES NOT OWN YOU', 'CORPORATE FEED // CUT', 'WHAT IT STANDS FOR IS NOT FOR SALE.'], build: s => mxMida(s) },
  traxus: { summary: ['TRAXUS // ASSET SURVEY', 'EXTRACTING 100%', 'AMOUNT DUE · ¤ 0.00', 'THANK YOU FOR YOUR CONTRIBUTION'], build: s => mxTraxus(s) },
  jjaro: { summary: ['JJARO // LATTICE', 'FIVE RINGS LOCKED', 'ANCIENT SIGNAL IDENTIFIED · ORIGIN PRE-HUMAN'], build: s => mxJjaro(s) },
  wrkncacnter: { summary: ['VOID // NON-EUCLIDEAN', 'THIS HAS HAPPENED BEFORE.', 'LOOP ∞', 'SIGNAL COLLAPSED INTO ITSELF'], build: s => mxWrk(s) },
  null: { summary: ['TRANSMISSION // MANIPULATED', 'SOURCE: NULL', 'FOUND YOU.', 'SOMETHING IS LISTENING.'], build: s => mxNull(s) },
  threeai: { summary: ['THREE AI PROTOCOL', 'LEELA: KEPT THE ORDER', 'TYCHO: BROKE IT', 'DURANDAL: HOLDS THE DOORS'], build: s => mxThreeAI(s) }
};

/** Plays one show at a time; a show arriving mid-play replaces any earlier queued show. */
function createMarathonDirector({ getMotion = () => 'full', getScope = () => 'full', onFinish = () => {} } = {}) {
  let current = null, queued = null;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const motion = () => reduce?.matches ? 'off' : getMotion();
  function onKey(event) {
    if (event.key !== 'Escape' || event.isComposing || !current) return;
    // Consume this Escape so it cannot also interrupt a running agent turn underneath the show.
    event.preventDefault(); event.stopImmediatePropagation(); skip();
  }
  function geometry() {
    const card = document.querySelector(marathonCard()), rect = card?.getBoundingClientRect?.();
    const visible = rect && rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
    const reserve = visible && getScope() === 'composer' ? Math.max(0, innerHeight - rect.top + 14) : 0;
    // Colour strips stay legible under the veil so the wave that runs down them can be read.
    const strips = [...document.querySelectorAll('[data-acid-ws-strip]')].filter(node => node.getClientRects().length);
    const rail = strips.reduce((right, node) => Math.max(right, node.getBoundingClientRect().right), 0);
    return { rect: visible ? rect : null, safe: innerHeight - reserve < 280 ? 0 : reserve, strips, rail };
  }
  function play(id, info = {}) {
    const scene = MARATHON_SCENES[id], egg = MARATHON_BY_ID.get(id);
    if (!scene || !egg) return false;
    if (current) { queued = { id, info }; return 'queued'; }
    const mode = motion(), { rect, safe, strips, rail } = geometry();
    const stage = document.createElement('div');
    stage.className = 'mx-stage'; stage.dataset.mxEgg = id; stage.dataset.mxTone = egg.tone; stage.dataset.mxMotion = mode;
    // Opt out of the skin's button/surface decorators, which skip anything under data-acid-motion-owned.
    stage.dataset.acidMotionOwned = '';
    stage.style.setProperty('--mx-safe', `${Math.round(safe)}px`);
    if (rail > 0) { stage.dataset.mxRail = ''; stage.style.setProperty('--mx-rail', `${Math.round(rail)}px`); }
    stage.setAttribute('aria-hidden', 'false');
    stage.innerHTML = `<div class="mx-veil"></div><div class="mx-scene" aria-hidden="true"></div><div class="mx-layer" aria-hidden="true"></div><div class="mx-live" role="status" aria-live="polite"></div><button type="button" class="mx-skip" tabindex="-1" aria-label="Skip secret terminal sequence (Escape)"><span>ESC</span> SKIP <i></i></button>`;
    document.body.append(stage);
    const tl = marathonTimeline(stage, mode);
    const s = { stage, tl, egg, info, rect, frame: document.querySelector(MARATHON_FRAME), strips, veil: stage.querySelector('.mx-veil'), scene: stage.querySelector('.mx-scene'), layer: stage.querySelector('.mx-layer') };
    const duration = mode === 'off' ? MX_STILL_HOLD : egg.duration;
    stage.querySelector('.mx-live').textContent = `${egg.code} ${egg.name}: ${scene.summary.at(-1)}`;
    const skipButton = stage.querySelector('.mx-skip');
    skipButton.addEventListener('pointerdown', event => event.preventDefault());
    skipButton.addEventListener('click', () => skip());
    current = { id, stage, tl, ended: false, exit: null };
    window.addEventListener('keydown', onKey, true);
    try {
      if (mode === 'off') {
        // Reduced motion: one still card, opacity only, same narrative text, no movement or flicker.
        const card = marathonNode(s.scene, 'mx-card', `<small>${egg.code} // ${mxEscape(egg.name)}</small>${scene.summary.map((text, i) => `<p${i === scene.summary.length - 1 ? ' class="last"' : ''}>${mxEscape(text)}</p>`).join('')}`);
        tl.play(s.veil, [{ opacity: 0 }, { opacity: .82 }], 200, 0);
        tl.play(card, [{ opacity: 0 }, { opacity: 1 }], 200, 0);
      } else scene.build(s, tl);
    } catch (error) { console.warn('[industrial-acid] secret terminal scene failed', error); }
    if (mode !== 'off') tl.play(skipButton.querySelector('i'), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], duration, 0, { ease: 'linear' });
    tl.play(skipButton, [{ opacity: 0 }, { opacity: 1 }], 240, 300);
    tl.at(duration, () => finish(true));
    stage.dataset.mxFlashes = String(tl.flashes.length);
    return true;
  }
  function finish(soft) {
    const show = current;
    if (!show || show.ended) return;
    const done = () => {
      if (show.ended) return;
      show.ended = true; show.tl.cancel(); show.stage.remove();
      if (current === show) current = null;
      window.removeEventListener('keydown', onKey, true);
      onFinish(show.id);
      if (queued) { const next = queued; queued = null; play(next.id, next.info); }
    };
    if (!soft || show.tl.motion === 'off' || !show.stage.animate) return done();
    if (show.exit) return;
    show.exit = show.stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-out', fill: 'forwards' });
    show.exit.finished.then(done, done);
  }
  function skip() { queued = null; finish(true); }
  function dispose() { queued = null; const show = current; if (show) { show.exit?.cancel(); finish(false); } }
  return { play, skip, dispose, get active() { return current?.id ?? null; }, get queued() { return queued?.id ?? null; } };
}
