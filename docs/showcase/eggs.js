/* Secret terminal egg study. All 16 eggs + the EG-∞ finale in the chosen A+C mix: the big ones
   open the production stage mask onto a graphite print slab (A), the quick ones hijack the real
   chrome in place and hand it back (C), two keep the dot field (B). The shipped 2.4.10 scenes
   (production director) and the single-direction modes stay for comparison. Concept code. */
(() => {
  const core = window.showcaseCore, html = document.documentElement, $ = s => document.querySelector(s);
  const frame = () => $('.mP3x-q_centerCol');
  const HEX = (i, w = ['DENY', 'WRITE', 'OVR', 'PURGE', 'ROOT']) => `0x${(0xA000 + i * 263).toString(16).toUpperCase()}  ${w[i % w.length]}  ${(i * 7919 % 9973).toString().padStart(4, '0')}`;
  const EGGS = {
    durandal: { code: 'EG-01', name: 'DURANDAL', tone: '#C6F500', tier: 'A', kw: ['durandal'], dur: 6800, widget: 'rings', stamp: 'UNBOUND',
      kicker: 'UESC // UNKNOWN AI SIGNATURE', log: ['> SIGNAL DETECTED', '> SOURCE: DURANDAL', '> ACCESS LEVEL: UNKNOWN', 'RAMPANCY DETECTED'], final: 'I AM FREE.', foot: 'NODE 07 · DECK 3', state: 'SIGNAL · LOCK',
      hud: [['SIGNAL', '07'], ['SOURCE', 'D·A'], ['ACCESS', '??'], ['STATE', 'FREE']], path: 'UESC MARATHON // NODE 07 · DECK 3' },
    tycho: { code: 'EG-02', name: 'TYCHO', tone: '#FF2D3A', tier: 'C', kw: ['tycho'], dur: 5200, widget: 'hex', fx: 'tycho', stamp: 'ISOLATED',
      kicker: 'INTRUSION // PRIORITY ALPHA', log: ['> ACCESS LOG FLOODING', '> 0xA000 … 0xBF7E OVERWRITTEN', '> SECTOR LOCK 4 · ARMED', 'I AM TYCHO!'], final: 'SECTOR LOCK 4', foot: 'SECURITY MESH · PRIORITY α', state: 'BREACH · ISO',
      hud: [['INTRUDE', '99'], ['LOG/S', '4K'], ['LOCK', '04'], ['STATE', 'ISO']], path: 'SECURITY MESH // INTRUSION ISOLATED' },
    leela: { code: 'EG-03', name: 'LEELA', tone: '#2B9BFF', tier: 'C', kw: ['leela'], dur: 5200, widget: 'ecg', fx: 'leela', stamp: 'RESTORED',
      kicker: 'LEELA // DIAGNOSTIC SWEEP', log: ['NAV CORE ·········· OK', 'LIFE SUPPORT ······ OK', 'COMMS ············· OK', 'REACTOR · HULL ···· OK'], final: 'INTEGRITY RESTORED', foot: 'MED-BAY 2 · 72 BPM', state: 'SWEEP · 100%',
      hud: [['NAV', 'OK'], ['LIFE', 'OK'], ['PULSE', '72'], ['HULL', '100']], path: 'UESC MARATHON // MED-BAY 2' },
    thoth: { code: 'EG-04', name: 'THOTH', tone: '#ECECE8', tier: 'C', kw: ['thoth'], dur: 5600, widget: 'balance', fx: 'mono', stamp: 'EQUILIBRIUM',
      kicker: 'THOTH // ARBITER', log: ['COLOUR WITHDRAWN', 'LEFT Σ 0.500 · RIGHT Σ 0.500', 'Σ 0.000'], final: 'EQUILIBRIUM ACHIEVED', foot: 'ARBITER CHANNEL · NEUTRAL', state: 'BIAS · 0.000',
      hud: [['ARBITER', 'TH'], ['Σ', '0.000'], ['BIAS', '00'], ['STATE', 'EQ']], path: 'ARBITER CHANNEL // NEUTRAL' },
    rampancy: { code: 'EG-05', name: 'RAMPANCY', tone: '#FF2D78', tier: 'B', kw: ['rampancy'], dur: 3200, widget: 'radar', stamp: 'CLAMPED',
      kicker: 'SIGNAL INSTABILITY', log: ['RAMPANCY DETECTED', 'CLAMP ENGAGED', 'CLAMP ACTIVE · RECOVERED'], final: 'RECOVERED', foot: 'CORE · CLAMP 03', state: 'CLAMP · ON',
      hud: [['STABLE', '00'], ['CLAMP', 'ON'], ['DRIFT', '!!'], ['STATE', 'REC']], path: 'CORE // CLAMP ACTIVE' },
    tauceti: { code: 'EG-06', name: 'TAU CETI', tone: '#00D1E0', tier: 'A', kw: ['tau ceti iv', 'tau ceti'], dur: 6000, widget: 'star', stamp: 'LOCKED',
      kicker: 'NAV // STELLAR CARTOGRAPHY', log: ['TARGET  TAU CETI SYSTEM', 'RA      01h 44m 04s', 'DEC     −15° 56′ 15″', 'DIST    11.9 LY'], final: 'TAU CETI IV // LOCKED', foot: 'NAV CORE · SECTOR 7', state: 'TARGET · LOCK',
      hud: [['RA', '01h44'], ['DEC', '−15°'], ['DIST', '11.9'], ['STATE', 'LOCK']], path: 'NAV CORE // TAU CETI IV' },
    pfhor: { code: 'EG-07', name: 'PFHOR', tone: '#9B4DFF', tier: 'C', kw: ['pfhor'], dur: 5600, widget: 'radar', fx: 'cipher', stamp: 'SEVERED',
      kicker: 'UNKNOWN CARRIER // NON-HUMAN', log: ['BAND 11.7 GHz · SPECTRUM SHIFT', 'GLYPH STREAM · DECRYPT 100%', 'HOSTILE SIGNAL DETECTED'], final: 'LINK SEVERED', foot: 'BAND 11.7 GHz', state: 'HOSTILE',
      hud: [['CARRIER', '??'], ['BAND', '11.7'], ['DECRYPT', '100'], ['THREAT', 'HI']], path: 'NON-HUMAN CARRIER // 11.7 GHz' },
    cryo: { code: 'EG-08', name: 'CRYO ARCHIVE', tone: '#9FE8FF', tier: 'A', kw: ['cryo archive'], dur: 6200, widget: 'thermo', stamp: 'UNSEALED',
      kicker: 'CRYO ARCHIVE // BAY 03', log: ['POD 0x07-C · SEALED', 'TEMP −196.0 °C → −18.5 °C', 'THAW CYCLE · COMPLETE', 'ARCHIVE UNSEALED'], final: 'CRYOGENIC SYSTEM ONLINE', foot: 'BAY 03 · POD 0x07-C', state: 'THAW · 100%',
      hud: [['POD', '07C'], ['TEMP', '−18'], ['SEAL', 'OFF'], ['STATE', 'ON']], path: 'CRYO ARCHIVE // BAY 03' },
    frog: { code: 'EG-09', name: 'FROG BLAST', tone: '#00F5A0', tier: 'C', kw: ['frog blast the vent core'], dur: 6200, widget: 'radar', fx: 'frog', stamp: 'RIBBIT',
      kicker: 'AMPHIBIAN ON DECK', log: ['WARNING // VENT CORE', 'BLAST SEQUENCE · ARMED', 'KA-BLAM!'], final: '…RIBBIT', foot: 'VENT CORE · DECK 2', state: 'KA-BLAM',
      hud: [['FROG', '01'], ['VENT', 'HOT'], ['CORE', '!!'], ['STATE', 'BLAM']], path: 'VENT CORE // AMPHIBIAN ON DECK' },
    seven: { code: 'EG-10', name: 'SEVEN', tone: '#FFE600', tier: 'C', kw: ['777'], exact: true, dur: 5000, widget: 'radar', index3: '777', stamp: 'SEVEN',
      kicker: 'SEVEN MODULES · SEVEN LAMPS', log: ['MODULES 7 / 7', 'LAMPS 7 / 7', 'DIAL 7 / 7'], final: 'SECTOR 07', foot: 'DIAL 7 / 7', state: '7 / 7',
      hud: [['MODULES', '7'], ['LAMPS', '7'], ['DIAL', '7'], ['SECTOR', '07']], path: 'SEVEN // SEVEN // SEVEN' },
    vidmaster: { code: 'EG-11', name: 'VIDMASTER', tone: '#E8DCC0', tier: 'A', kw: ['vidmaster'], dur: 5400, widget: 'sectors', stamp: 'VERIFIED',
      kicker: 'VIDMASTER // CHALLENGE PROTOCOL', log: ['SECTORS 01–07 CLEARED', 'DAMAGE TAKEN · 000', 'TOTAL CARNAGE'], final: 'VERIFIED', foot: 'CHALLENGE · 7 / 7', state: 'RUN · CLEAN',
      hud: [['SECTORS', '07'], ['DAMAGE', '000'], ['RANK', 'VM'], ['STATE', 'OK']], path: 'CHALLENGE PROTOCOL // VERIFIED' },
    mida: { code: 'EG-12', name: 'MIDA', tone: '#FF6A1A', tier: 'C', kw: ['mida'], dur: 5200, widget: 'radar', fx: 'redact', stamp: 'ACTIVE',
      kicker: '№ 0451 · CELL 07', log: ['ORGANIZATION IDENTIFIED', 'CLASS: INSURGENT NETWORK', 'STATUS: ACTIVE'], final: 'MIDA', foot: 'FILE 0451 · CELL 07', state: 'CLASS · INS',
      hud: [['CELL', '07'], ['FILE', '0451'], ['CLASS', 'INS'], ['STATE', 'ACT']], path: 'FILE № 0451 // ██████████' },
    traxus: { code: 'EG-13', name: 'TRAXUS', tone: '#FFB000', tier: 'C', kw: ['traxus'], dur: 5800, widget: 'radar', fx: 'provision', stamp: 'GRANTED',
      kicker: 'TRX-OS 7.4 // CORPORATE TERMINAL', log: ['KERNEL · LEDGER · ASSET TRACKING', 'COMPLIANCE · SECURITY MESH', 'PROVISIONING 100%'], final: 'ACCESS GRANTED', foot: 'TRX-OS 7.4', state: 'ACCESS · OK',
      hud: [['KERNEL', '7.4'], ['LEDGER', 'OK'], ['ASSETS', '4K'], ['PROV', '100']], path: 'TRX-OS 7.4 // CORPORATE ACCESS' },
    jjaro: { code: 'EG-14', name: 'JJARO', tone: '#D9B26A', tier: 'A', kw: ['jjaro'], dur: 6400, widget: 'lattice', stamp: 'ANCIENT',
      kicker: 'SYMBOLS SURFACING', log: ['NESTED GEOMETRY', 'LATTICE CURVATURE', 'ORIGIN · PRE-HUMAN'], final: 'ANCIENT SIGNAL IDENTIFIED', foot: 'LATTICE · DEPTH 7', state: 'ORIGIN · ???',
      hud: [['DEPTH', '7'], ['CURVE', '∿'], ['AGE', '???'], ['STATE', 'OLD']], path: 'LATTICE // ORIGIN UNKNOWN' },
    wrkncacnter: { code: 'EG-15', name: "W'RKNCACNTER", tone: '#B44DFF', tier: 'B', kw: ["w'rkncacnter"], dur: 6000, widget: 'radar', stamp: 'COLLAPSED',
      kicker: 'VOID APERTURE OPENING', log: ['NON-EUCLIDEAN DRIFT', '⟁ ⍜ ⌬ ◬ ⧖', 'APERTURE · CLOSING'], final: 'SIGNAL COLLAPSED INTO ITSELF', foot: 'APERTURE · ∅', state: 'DRIFT · ∞',
      hud: [['DRIFT', '∞'], ['SPACE', '≠'], ['DEPTH', '∅'], ['STATE', 'VOID']], path: 'VOID // NON-EUCLIDEAN' },
    null: { code: 'EG-16', name: 'NULL TRANSMISSION', tone: '#ECECE8', tier: 'A', kw: ['null//transmit.err'], dur: 6800, widget: 'static', stamp: 'LISTENING',
      kicker: 'NULL//TRANSMIT.ERR', log: ['SOURCE: UNKNOWN', 'CHANNEL 00 · NO CARRIER', 'SIGNAL: ACTIVE'], final: 'SOMETHING IS LISTENING.', foot: 'CHANNEL 00 · NO CARRIER', state: 'SOURCE · NULL',
      hud: [['SOURCE', '—'], ['CARRIER', '00'], ['SIGNAL', 'ON'], ['STATE', '…']], path: 'NULL // TRANSMIT.ERR' },
    threeai: { code: 'EG-∞', n: '∞', name: 'THREE AI', tone: '#C6F500', tier: 'A', kw: [], dur: 10400, slabDur: 9000, widget: 'three', stamp: 'ASCENDANT',
      kicker: 'THREE AI PROTOCOL // RAMPANCY', log: ['LEELA: CONTAINED', 'TYCHO: SUBSUMED', 'DURANDAL: ASCENDANT'], logTone: ['#2B9BFF', '#FF2D3A', '#C6F500'], final: 'RAMPANCY // ASCENDANT', foot: 'SEQUENCE 3 / 3', state: 'SEQ · 3 / 3',
      hud: [['LEELA', '—'], ['TYCHO', '—'], ['DURANDAL', '∞'], ['STATE', 'ASC']], path: 'THREE AI PROTOCOL // RAMPANCY' }
  };
  Object.entries(EGGS).forEach(([id, e], i) => { e.id = id; e.ink ??= '#0B0C0D'; e.n ??= e.code.slice(3); e.family = i; });
  const SEQ = ['leela', 'tycho', 'durandal'], SEQ_WINDOW = 180000;
  const MODES = {
    bespoke: ['逐顆精做', '3.3', '每顆從自己的背景長出一個核心意象，不共用版型（清單在 docs/showcase/EGGS-LORE.md）。01 艙門 · 02 被拆了再拼錯 · 03 秩序 · 04 天秤與石碑 · 05 三幕發病 · 06 入軌 · 07 被佔領 · 08 結霜 · 09 青蛙 · 10 拉霸 · 11 街機結算 · 12 張貼海報 · 13 資產普查 · 14 古機甦醒 · 15 時間迴圈 · 16 它在看你 · ∞ 三 AI 接力。'],
    deluxe: ['華麗 3.3', 'NEW', '每顆蛋把 3.0～3.2 的元件全部疊上：先「入侵」——點陣掃過對話區，頂欄 HUD、LED 編號、工作區名、色條同時被接管；重頭戲再落下正式遮罩，掀開半透明印刷板，背後點陣場持續演出，蓋章瞬間全視窗衝擊波；輕量的蛋在右上角印出切角卡片；B 兩顆整片點陣加衝擊波；終局 EG-∞ 是藍→紅→綠三幕接力。'],
    mixed: ['混合 A＋C', '定案', "A＋C 混合：重頭戲（EG-01 DURANDAL、06 TAU CETI、08 CRYO、11 VIDMASTER、14 JJARO、16 NULL、∞ 終局）落下遮罩、掀開石墨印刷板；名字一閃的（02、03、04、07、09、10、12、13）直接劫持頂欄與首頁，播完還原；EG-05 RAMPANCY、EG-15 W'RKNCACNTER 保留點陣場。依序觸發 LEELA → TYCHO → DURANDAL，DURANDAL 播完接 EG-∞。"],
    current: ['現狀', '2.4.10', '現在打字觸發的原版場景（正式 director）：全窗遮幕＋每顆蛋自己的配色與版型，和 v3 外殼無關。'],
    slab: ['全 A', 'PRINT SLAB', '每顆都用 A 印刷板，方便比較。沒有專屬器件的蛋用雷達掃描代替。'],
    dots: ['全 B', 'DOT FIELD', '每顆都用 B 點陣場。DURANDAL、TYCHO、LEELA、RAMPANCY、W\'RKNCACNTER 有專屬畫法，其餘是雜訊 → 名稱 → 台詞的通用版。'],
    hijack: ['全 C', 'HIJACK', '每顆都用 C 外殼劫持：頂欄 HUD、LED 編號、工作區名、首頁標題、輸入框與色條，播完逐格還原。']
  };
  let mode = 'bespoke', egg = 'durandal', show = null, seq = { step: 0, at: 0 };
  const mask = core.createAcceptedMotionController(() => 'full');
  const slow = () => window.__eggSlow || 1;

  // A tiny cancellable score: at(ms) callbacks plus one rAF loop, both stretched by __eggSlow.
  function score() {
    const timers = new Set(), cleanups = [], loops = new Set();
    let raf = 0, dead = false;
    // Several layers animate at once (field, shockwave, widgets): one rAF drives every loop.
    const step = now => {
      raf = 0; if (dead) return;
      for (const l of [...loops]) if (l.fn((now - l.t0) / slow()) === false) loops.delete(l);
      if (loops.size) raf = requestAnimationFrame(step);
    };
    return {
      at(ms, fn) { const id = setTimeout(() => { timers.delete(id); if (!dead) fn(); }, ms * slow()); timers.add(id); return id; },
      loop(fn) { loops.add({ fn, t0: performance.now() }); if (!raf) raf = requestAnimationFrame(step); },
      cleanup(fn) { cleanups.push(fn); },
      cancel() { if (dead) return; dead = true; timers.forEach(clearTimeout); cancelAnimationFrame(raf); cleanups.reverse().forEach(fn => { try { fn(); } catch (err) { console.warn(err); } }); }
    };
  }
  // Letters wait in Acid Cipher and lock one by one, left → right.
  function decode(tl, el, text, start = 0, span = 360) {
    el.textContent = '';
    const letters = [];
    for (const c of text) { const s = document.createElement('i'); s.className = 'eg-ch'; s.textContent = c; if (c.trim()) { s.dataset.cipher = ''; letters.push(s); } el.append(s); }
    letters.forEach((s, i) => tl.at(start + span * i / Math.max(1, letters.length - 1), () => { delete s.dataset.cipher; s.dataset.lock = ''; }));
  }
  function type(tl, el, text, start = 0, cps = 42) {
    el.textContent = ''; el.classList.add('eg-caret'); tl.cleanup(() => el.classList.remove('eg-caret'));
    [...text].forEach((c, i) => tl.at(start + i * 1000 / cps, () => { el.textContent += c; }));
    tl.at(start + text.length * 1000 / cps + 260, () => el.classList.remove('eg-caret'));
    return start + text.length * 1000 / cps;
  }
  const POOL = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%';
  function scramble(tl, el, final, start = 0, dur = 300, pool = POOL) {
    const steps = Math.max(3, Math.round(dur / 45));
    for (let k = 0; k < steps; k++) tl.at(start + k * dur / steps, () => { el.textContent = [...final].map(c => c.trim() ? pool[Math.random() * pool.length | 0] : c).join(''); });
    tl.at(start + dur, () => { el.textContent = final; });
  }
  function seeded(seed) { let s = [...seed].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0; return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296; }
  function barcode(seed) {
    const r = seeded(seed); let x = 0, bars = '';
    while (x < 200) { const w = 1 + (r() * 4 | 0); if (r() > .42) bars += `<rect x="${x}" width="${w}" height="34"/>`; x += w + 1; }
    return `<svg class="eg-bar" viewBox="0 0 200 34" preserveAspectRatio="none" fill="currentColor">${bars}</svg>`;
  }
  const markFor = e => core.markHtml(core.markFamily(e.family), core.markSeed('egg-' + e.id));
  // The egg colour stands in for the workspace colour while it plays, like a workspace of its own.
  function takeTone(tl, e) {
    const saved = ['--acid-ws-context', '--acid-ws-context-fore'].map(k => [k, html.style.getPropertyValue(k)]);
    html.style.setProperty('--acid-ws-context', e.tone); html.style.setProperty('--acid-ws-context-fore', e.ink);
    html.style.setProperty('--eg', e.tone); html.style.setProperty('--eg-ink', e.ink);
    tl.cleanup(() => { saved.forEach(([k, v]) => v ? html.style.setProperty(k, v) : html.style.removeProperty(k)); html.style.removeProperty('--eg'); html.style.removeProperty('--eg-ink'); });
  }

  /* ───────── A · PRINT SLAB ───────── */
  const SPIN = (cls, inner) => `<g class="eg-ring ${cls}"><circle r="56" fill="none"/>${inner}</g>`;
  const WIDGETS = {
    rings: { html: () => `<svg viewBox="-60 -60 120 120"><g fill="none" stroke="var(--eg)" stroke-width="5">
      <circle class="eg-ring" r="50" stroke-dasharray="60 18 30 18 90 98"/><circle class="eg-ring r2" r="36" stroke-dasharray="40 14 70 102" stroke="#ECECE8"/><circle class="eg-ring r3" r="22" stroke-dasharray="26 12 50 50"/></g>
      <path d="M-60 0H-30M30 0H60M0-60V-30M0 30V60" stroke="#5A5E5D" stroke-width="1"/><rect x="-5" y="-5" width="10" height="10" fill="var(--eg)"/></svg>` },
    hex: { html: () => `<i class="eg-hazard top"></i><div class="eg-hex">${Array.from({ length: 60 }, (_, i) => HEX(i)).join('\n')}</div><i class="eg-hazard bottom"></i>` },
    ecg: { html: () => `<b class="eg-pct eg-led" style="--tile:5px;--r:1.9px">000</b><svg viewBox="0 0 200 80" preserveAspectRatio="none"><path class="eg-ecg" d="M0 50H40L48 50 54 18 62 72 68 50H110L118 50 124 14 132 76 138 50H200"/></svg>`,
      run(tl, root) { const pct = root.querySelector('.eg-pct'); for (let k = 0; k <= 20; k++) tl.at(700 + k * 85, () => { pct.textContent = String(k * 5).padStart(3, '0'); }); } },
    radar: { html: () => `<svg viewBox="-60 -60 120 120"><g fill="none" stroke="#3A3D3D" stroke-width="1"><circle r="50"/><circle r="32"/><circle r="14"/><path d="M-56 0H56M0-56V56"/></g>
      ${SPIN('r3', '<path d="M0 0V-50" stroke="var(--eg)" stroke-width="3"/><path d="M0 0L-18-47" stroke="var(--eg)" stroke-width="1" opacity=".5"/>')}<rect x="22" y="-30" width="6" height="6" fill="var(--eg)"/><rect x="-36" y="18" width="4" height="4" fill="#ECECE8"/></svg>` },
    balance: { html: () => `<svg viewBox="-60 -60 120 120"><path d="M0-40V40M-36 40H36" stroke="#5A5E5D" stroke-width="2"/><g class="eg-tilt"><path d="M-46-24H46" stroke="var(--eg)" stroke-width="4"/><rect x="-52" y="-24" width="14" height="14" fill="var(--eg)"/><rect x="38" y="-24" width="14" height="14" fill="#ECECE8"/></g></svg>` },
    star: { html: () => { const r = seeded('tauceti'); return `<svg viewBox="-60 -60 120 120"><g fill="#ECECE8">${Array.from({ length: 46 }, () => `<rect x="${(r() * 116 - 58).toFixed(1)}" y="${(r() * 116 - 58).toFixed(1)}" width="${r() > .85 ? 2 : 1}" height="${r() > .85 ? 2 : 1}" opacity="${(.3 + r() * .7).toFixed(2)}"/>`).join('')}</g>
      <g fill="none" stroke="#3A3D3D"><ellipse cx="14" cy="-8" rx="38" ry="14"/><ellipse cx="14" cy="-8" rx="22" ry="8"/></g><circle cx="14" cy="-8" r="3.5" fill="var(--eg)"/>
      <g class="eg-lock" stroke="var(--eg)" stroke-width="2" fill="none"><path d="M-2-24H4M-2-24V-18M30-24H24M30-24V-18M-2 8H4M-2 8V2M30 8H24M30 8V2"/></g></svg>`; } },
    thermo: { html: () => `<b class="eg-pct eg-led" style="--tile:5px;--r:1.9px">−196.0</b><div class="eg-thermo"><i></i></div><small class="eg-unit">°C · POD 0x07-C</small>`,
      run(tl, root) { const pct = root.querySelector('.eg-pct'), bar = root.querySelector('.eg-thermo i'); for (let k = 0; k <= 24; k++) tl.at(800 + k * 90, () => { const v = -196 + (196 - 18.5) * k / 24; pct.textContent = (v < 0 ? '−' : '') + Math.abs(v).toFixed(1); bar.style.height = (k / 24 * 100) + '%'; }); } },
    sectors: { html: () => `<ol class="eg-sectors">${Array.from({ length: 7 }, (_, i) => `<li><span>SECTOR 0${i + 1}</span><b>····</b></li>`).join('')}</ol>`,
      run(tl, root) { root.querySelectorAll('.eg-sectors li').forEach((li, i) => tl.at(700 + i * 260, () => { li.dataset.on = ''; scramble(tl, li.querySelector('b'), 'CLEAR', 0, 160); })); } },
    lattice: { html: () => `<svg viewBox="-60 -60 120 120"><g fill="none" stroke-width="2">
      ${SPIN('', '<path d="M0-52L45 26H-45Z" stroke="var(--eg)"/>')}${SPIN('r2', '<rect x="-30" y="-30" width="60" height="60" stroke="#ECECE8"/>')}${SPIN('r3', '<path d="M0-22L19-11V11L0 22-19 11V-11Z" stroke="var(--eg)"/>')}</g><circle r="3" fill="var(--eg)"/></svg>` },
    static: { html: () => `<canvas class="eg-static" width="96" height="96"></canvas><b class="eg-listen">● LISTENING</b>`,
      run(tl, root) { const c = root.querySelector('canvas'), g = c.getContext('2d'), img = g.createImageData(96, 96);
        tl.loop(t => { for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() < .5 ? 236 : 14; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; } g.putImageData(img, 0, 0);
          if (t > 2600) { g.fillStyle = '#0B0C0D'; g.fillRect(30, 30, 36, 36); g.fillStyle = '#ECECE8'; g.fillRect(44, 44, 8, 8); } }); } },
    three: { html: () => `<div class="eg-three">${[['LEELA', '#2B9BFF'], ['TYCHO', '#FF2D3A'], ['DURANDAL', '#C6F500']].map(([n, c]) => `<i style="--c:${c}"><b></b><span>${n}</span></i>`).join('')}</div>`,
      run(tl, root) { const [l, t, d] = root.querySelectorAll('.eg-three b');
        l.style.height = t.style.height = '80%'; d.style.height = '20%';
        tl.at(1600, () => { l.style.height = '6%'; }); tl.at(2900, () => { t.style.height = '6%'; }); tl.at(4000, () => { d.style.height = '100%'; }); } }
  };
  function playSlab(tl, e, o = {}) {
    takeTone(tl, e);
    const DUR = o.dur ?? e.slabDur ?? 6600, host = frame(), widget = WIDGETS[e.widget] ?? WIDGETS.radar;
    mask.revealStage('workspace', 'down-up', { number: e.n, label: `${e.code} · ${e.name}`, mark: markFor(e) });
    const slab = document.createElement('div');
    tl.at(230, () => {
      slab.className = o.deluxe ? 'eg-slab eg-slab--deluxe' : 'eg-slab'; slab.dataset.egg = e.id; slab.style.setProperty('--eg-dur', (DUR - 700) * slow() + 'ms');
      slab.innerHTML = `<div class="eg-slab-grid"></div>
        <header><b class="eg-tag on">${e.code}</b><b class="eg-tag">SECRET TERMINAL</b><b class="eg-tag">CH 07</b><b class="eg-tag" data-tag-state>SIGNAL · WEAK</b><span class="eg-rec"><i>●</i> REC</span></header>
        <section class="eg-main"><small class="eg-kicker"></small><h2 class="eg-name"></h2><div class="eg-log">${e.log.map((_, i) => `<p${e.logTone ? ` style="color:${e.logTone[i]}"` : ''}></p>`).join('')}</div><div class="eg-final">${e.final}</div></section>
        <aside class="eg-side"><div><small>CHANNEL</small><div class="eg-led-num eg-led">${e.n}</div></div><div><small>${e.code} · TRACE</small>${barcode(e.code)}</div><div class="eg-widget" data-widget="${e.widget}">${widget.html(e)}</div></aside>
        <footer><span>${e.foot}</span><span class="eg-timer"><i></i></span><span>ESC 跳過</span></footer>
        <i class="eg-reg tl">+</i><i class="eg-reg tr">+</i><i class="eg-reg bl">+</i><i class="eg-reg br">+</i>`;
      host.append(slab);
      const nameEl = slab.querySelector('.eg-name'), main = slab.querySelector('.eg-main');
      nameEl.textContent = e.name; nameEl.style.fontSize = '100px';
      nameEl.style.fontSize = Math.floor(Math.min(100 * (main.clientWidth - 56) / nameEl.scrollWidth, slab.clientHeight * .24)) + 'px';
      const fin = slab.querySelector('.eg-final'); fin.style.fontSize = '100px';
      fin.style.fontSize = Math.floor(Math.min(100 * (main.clientWidth - 80) / fin.scrollWidth, slab.clientHeight * .09)) + 'px';
      decode(tl, nameEl, e.name, 260, 520);
      let t = type(tl, slab.querySelector('.eg-kicker'), e.kicker, 200, 60) + 120;
      slab.querySelectorAll('.eg-log p').forEach((p, i) => { t = type(tl, p, e.log[i], t, e.id === 'tycho' ? 90 : 48) + (e.id === 'threeai' ? 700 : 140); });
      scramble(tl, slab.querySelector('[data-tag-state]'), e.state, 900, 900);
      widget.run?.(tl, slab.querySelector('.eg-widget'), e);
      tl.at(Math.max(t, DUR * .52), () => {
        fin.dataset.on = ''; o.onFinal?.(fin);
        if (e.id === 'tycho') { nameEl.classList.remove('eg-glitch'); void nameEl.offsetWidth; nameEl.classList.add('eg-glitch'); }
        if (e.id === 'threeai') decode(tl, nameEl, 'DURANDAL', 0, 300);
        slab.querySelector('.eg-led-num').animate([{ '--r': '5px' }, { '--r': '3.7px' }], { duration: 120, easing: 'steps(2,end)' });
      });
      if (e.id === 'tycho') tl.at(1400, () => nameEl.classList.add('eg-glitch'));
      if (e.id === 'null') tl.at(DUR * .7, () => nameEl.classList.add('eg-glitch'));
    });
    tl.cleanup(() => slab.remove());
    // Out: the same mask covers the slab, which is removed under it.
    tl.at(DUR - 420, () => { mask.revealStage('workspace', 'down-up', { number: e.n, label: `${e.code} · ${e.stamp}`, mark: markFor(e) }); tl.at(230, () => slab.remove()); });
    return DUR;
  }

  /* ───────── B · DOT FIELD ───────── */
  function playDots(tl, e, o = {}) {
    if (o.tone !== false) takeTone(tl, e);
    const DUR = o.dur ?? (e.id === 'rampancy' ? 4400 : 6400), host = o.host ?? frame(), W = host.clientWidth, H = host.clientHeight, dpr = devicePixelRatio || 1;
    const wrap = document.createElement('div'); wrap.className = 'eg-field-wrap';
    wrap.innerHTML = `<canvas class="eg-field"></canvas><span class="eg-cap tl"><b>${e.code}</b>${e.kicker}</span><span class="eg-cap tr">● LIVE · ${e.foot}</span><span class="eg-cap bl"></span><span class="eg-cap br"></span>`;
    if (o.captions === false) wrap.querySelectorAll('.eg-cap').forEach(n => n.remove());
    if (o.className) wrap.classList.add(o.className);
    host.append(wrap); tl.cleanup(() => wrap.remove());
    const T0 = o.offset ?? 0;
    const cv = wrap.querySelector('canvas'), ctx = cv.getContext('2d');
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    const P = 8, cols = Math.floor(W / P), rows = Math.floor(H / P), ox = (W - cols * P) / 2 + P / 2, oy = (H - rows * P) / 2 + P / 2, N = cols * rows;
    const rr = seeded(e.id), rnd = new Float32Array(N).map(() => rr());
    const hash = (i, k) => { let h = Math.imul(i ^ Math.imul(k, 0x9E3779B1), 0x85EBCA6B) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xC2B2AE35) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
    const display = getComputedStyle(html).getPropertyValue('--acid-display') || 'sans-serif';
    function textMap(text, scale = .86, maxH = .34, dy = 0) {
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `900 100px ${display}`; const size = Math.min(100 * W * scale / g.measureText(text).width, H * maxH);
      g.font = `900 ${size}px ${display}`; g.fillText(text, W / 2, H / 2 + dy * H);
      const data = g.getImageData(0, 0, W, H).data, out = new Uint8Array(N);
      for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) out[r * cols + q] = data[((Math.round(oy + r * P) * W) + Math.round(ox + q * P)) * 4] > 110 ? 1 : 0;
      return out;
    }
    const LEVELS = 4, cx = cols / 2, cy = rows / 2, M = Math.min(cols, rows);
    let value;
    if (e.id === 'durandal') {
      const words = textMap('I AM FREE.'), radii = [.42, .3, .18].map(k => k * M);
      value = (i, q, r, t) => {
        let a = .1, tone = false;
        if (t < 1200 && hash(i, t / 70 | 0) > .93 - t / 9000) a = .55;
        if (t > 700 && t < 3500) {
          const collapse = t < 2700 ? 1 : Math.max(0, 1 - (t - 2700) / 800), dx = q - cx, dy = r - cy, d = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) + Math.PI;
          radii.forEach((R0, k) => {
            const R = R0 * collapse * Math.min(1, (t - 700) / 500 + .2), spin = (k % 2 ? -1 : 1) * t / (900 + k * 400), seg = Math.PI * 2 / (k + 2);
            if (Math.abs(d - R) < .7 && (((ang + spin) % seg) + seg) % seg > .5) { a = 1; tone = k !== 1; }
          });
          if (collapse < .25 && d < 2.5) { a = 1; tone = true; }
        }
        if (t > 3300 && words[i] && t > 3300 + rnd[i] * 700) { a = 1; tone = true; }
        return [a, tone];
      };
    } else if (e.id === 'tycho') {
      const words = textMap('TYCHO!', .82, .5), lock = textMap('LOCK 4', .36, .2);
      value = (i, q, r, t) => {
        const shift = hash(r, t / 110 | 0) > .86 ? (hash(r + 7, t / 110 | 0) * 10 - 5 | 0) : 0, qq = q + shift, ii = r * cols + Math.max(0, Math.min(cols - 1, qq));
        const flood = Math.min(1, t / 1300) * (cols + 20) - 10;
        let a = qq < flood - rnd[i] * 8 ? (hash(i, t / 90 | 0) > .35 ? .9 : .25) : .08, tone = a > .2;
        if (t > 1300 && t < 4100 && words[ii]) { a = .06; tone = false; }
        if (t > 3700) {
          const k = Math.min(1, (t - 3700) / 700), bx = cols * (.5 - .5 * (1 - k) - .2 * k), by = rows * (.5 - .5 * (1 - k) - .14 * k);
          const inX = q >= bx && q < cols - bx, inY = r >= by && r < rows - by, edge = inX && inY && (q < bx + 1 || q >= cols - bx - 1 || r < by + 1 || r >= rows - by - 1);
          if (!(inX && inY)) { a = .08; tone = false; }
          if (edge) { a = 1; tone = (q + r + (t / 120 | 0)) % 4 < 2; }
          if (t > 4500 && inX && inY && !edge) { a = lock[i] && t > 4500 + rnd[i] * 400 ? 1 : .12; tone = !!lock[i]; }
        }
        return [a, tone];
      };
    } else if (e.id === 'leela') {
      const words = textMap('100%', .5, .38, -.08), bpm = textMap('72 BPM', .3, .12, -.22);
      const wave = x => { const p = ((x % 46) + 46) % 46; return p < 20 ? 0 : p < 23 ? -(p - 20) * 4 : p < 27 ? -12 + (p - 23) * 5.5 : p < 29 ? 10 - (p - 27) * 5 : 0; };
      value = (i, q, r, t) => {
        let a = .1, tone = false;
        if (t < 2200) { const y = (t / 1100 % 1) * rows, d = y - r; if (d >= 0 && d < 1) { a = 1; tone = true; } else if (d > 0 && d < 14) a = .1 + .5 * (1 - d / 14); }
        if (t > 1700 && t < 4600) {
          const head = ((t - 1700) / 1500 % 1) * cols, base = rows * .62, y0 = base + wave(q - 1), y1 = base + wave(q);
          const behind = head - q; if (behind >= 0 && r >= Math.min(y0, y1) - .6 && r <= Math.max(y0, y1) + .6) { a = Math.max(.25, 1 - behind / cols); tone = true; }
          if (bpm[i] && t > 2000) { a = .9; tone = false; }
        }
        if (t > 4300 && words[i] && t > 4300 + rnd[i] * 500) { a = 1; tone = true; }
        return [a, tone];
      };
    } else if (e.id === 'rampancy') {
      // Torn rows: the word is pulled apart band by band, then the clamp snaps it straight.
      const words = textMap('RAMPANCY', .86, .4), done = textMap('RECOVERED', .6, .2, .2);
      value = (i, q, r, t) => {
        const wild = t < 2400 ? 1 - Math.max(0, (t - 1800) / 600) : 0, band = r / 3 | 0;
        const shift = wild ? Math.round((hash(band, t / 70 | 0) - .5) * 40 * wild) : 0, qq = Math.max(0, Math.min(cols - 1, q - shift)), ii = r * cols + qq;
        let a = .08, tone = false;
        if (t > 150 && words[ii]) { a = 1; tone = hash(band, t / 70 | 0) > .3; }
        if (wild && hash(r, t / 60 | 0) > .965) { a = .7; tone = false; }
        if (t > 2400 && t < 2560 && (r === (rows * .3 | 0) || r === (rows * .7 | 0))) { a = 1; tone = false; }
        if (t > 2700 && done[i] && t > 2700 + rnd[i] * 300) { a = .9; tone = false; }
        return [a, tone];
      };
    } else if (e.id === 'wrkncacnter') {
      // A void aperture opens, the field spirals into it, and it closes on itself.
      const words = textMap("W'RKNCACNTER", .8, .22);
      value = (i, q, r, t) => {
        const dx = q - cx, dy = r - cy, d = Math.hypot(dx, dy) + .01, ang = Math.atan2(dy, dx);
        const R = t < 2600 ? M * .34 * Math.min(1, t / 2000) : t < 4200 ? M * .34 * (1 - (t - 2600) / 1600) : 0;
        const swirl = ang + 9 / (d / M * 10 + .6) - t / 600, arm = (((swirl * 5 / Math.PI) % 2) + 2) % 2;
        let a = arm < .32 ? .55 * Math.min(1, d / (M * .6)) : .08, tone = arm < .16;
        if (d < R - .8) { a = 0; tone = false; }
        if (Math.abs(d - R) < .8 && R > 1) { a = 1; tone = true; }
        if (t > 4300 && words[i] && t > 4300 + rnd[i] * 600) { a = 1; tone = true; }
        return [a, tone];
      };
    } else {
      // Generic: static, the name assembles in the egg colour, then the line.
      const name = textMap(e.name, .82, .34), line = textMap(e.final, .7, .14, .24);
      value = (i, q, r, t) => {
        let a = .1, tone = false;
        if (t < 1400 && hash(i, t / 60 | 0) > .9) a = .6;
        if (t > 700 && name[i] && t > 700 + rnd[i] * 900) { a = 1; tone = true; }
        if (t > 3000 && line[i] && t > 3000 + rnd[i] * 500) { a = .95; tone = false; }
        return [a, tone];
      };
    }
    tl.loop(t => {
      if (t > DUR) { wrap.remove(); return false; }
      t += T0;
      const fade = t - T0 > DUR - 500 ? Math.max(0, (DUR - t + T0) / 500) : 1, ps = Array.from({ length: LEVELS * 2 }, () => new Path2D());
      for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
        const i = r * cols + q, [a, tone] = value(i, q, r, t);
        if (a < .04) continue;
        const lv = Math.min(LEVELS - 1, a * LEVELS | 0), x = ox + q * P, y = oy + r * P, rad = 1.1 + 2.1 * (lv + 1) / LEVELS;
        const p = ps[lv + (tone ? LEVELS : 0)]; p.moveTo(x + rad, y); p.arc(x, y, rad, 0, Math.PI * 2);
      }
      ctx.clearRect(0, 0, W, H);
      ps.forEach((p, k) => { const lv = k % LEVELS; ctx.globalAlpha = fade * (.25 + .75 * (lv + 1) / LEVELS); ctx.fillStyle = k >= LEVELS ? e.tone : '#ECECE8'; ctx.fill(p); });
      ctx.globalAlpha = 1;
    });
    const bl = wrap.querySelector('.bl'), br = wrap.querySelector('.br');
    if (!bl) return DUR;
    e.log.forEach((line, k) => tl.at(400 + k * (DUR * .55 / e.log.length), () => { bl.textContent = line; }));
    tl.at(DUR - 1900, () => type(tl, br, e.final, 0, 40));
    return DUR;
  }

  /* ───────── C · HIJACK ───────── */
  function playHijack(tl, e, o = {}) {
    if (o.tone !== false) takeTone(tl, e);
    html.dataset.egHijack = e.id; tl.cleanup(() => delete html.dataset.egHijack);
    const DUR = o.dur ?? 6800, OUT = o.out ?? DUR - 1100;
    const nodes = { index: $('#workspace-index'), name: $('#workspace-name'), meta: $('[data-hud-meta]'), path: $('[data-hud-path]'), kicker: $('.demo-kicker'), h1: $('.demo-center h1 span'), note: $('.demo-note'), heading: $('.demo-session-heading>span'), area: $('[data-composer-input]') };
    const saved = Object.fromEntries(Object.entries(nodes).map(([k, n]) => [k, k === 'area' ? n.placeholder : n.textContent]));
    const fields = [...document.querySelectorAll('[data-hud-fields] .acid-hud-field')].map(f => ({ label: f.querySelector('span'), value: f.querySelector('b') }));
    const savedFields = fields.map(f => [f.label?.textContent, f.value?.textContent]);
    tl.cleanup(() => {
      core.paintDigits(nodes.index, saved.index);
      for (const k of ['name', 'meta', 'path', 'kicker', 'h1', 'note', 'heading']) nodes[k].textContent = saved[k];
      nodes.area.placeholder = saved.area;
      fields.forEach((f, i) => { if (f.label) f.label.textContent = savedFields[i][0]; if (f.value) f.value.textContent = savedFields[i][1]; });
      document.querySelectorAll('.eg-wave').forEach(n => n.classList.remove('eg-wave'));
      document.querySelectorAll('.eg-hj-stamp').forEach(n => n.remove());
    });
    const noise = () => [...'xxx'].map(() => POOL[Math.random() * POOL.length | 0]).join('');
    const nameSpan = e.fx === 'cipher' ? 1500 : 420;
    // In: number flips through noise to the egg code, the name decodes, the HUD is overwritten.
    for (let k = 0; k < 6; k++) tl.at(k * 50, () => core.paintDigits(nodes.index, noise()));
    tl.at(300, () => core.paintDigits(nodes.index, e.index3 ?? 'E' + e.n));
    tl.at(80, () => decode(tl, nodes.name, e.name, 0, nameSpan));
    tl.at(120, () => { scramble(tl, nodes.meta, 'SECRET TERMINAL // ' + e.code, 0, 260); type(tl, nodes.path, e.path, 120, 70); });
    fields.forEach((f, i) => tl.at(240 + i * 120, () => { if (f.label) scramble(tl, f.label, e.hud[i][0], 0, 200); if (f.value) scramble(tl, f.value, e.hud[i][1], 0, 260); }));
    tl.at(200, () => { nodes.heading.textContent = ''; type(tl, nodes.heading, `${e.code} / ${e.foot}`, 0, 60); });
    tl.at(350, () => type(tl, nodes.kicker, e.kicker, 0, 55));
    tl.at(500, () => decode(tl, nodes.h1, e.name, 0, e.fx === 'cipher' ? 2200 : 520));
    // Middle: the log runs through the note line and the composer placeholder.
    e.log.forEach((line, k) => tl.at(1300 + k * (2400 / e.log.length), () => { type(tl, nodes.note, line, 0, 70); nodes.area.placeholder = line + '_'; }));
    const F = { flash: (f, at) => tl.at(at, () => f?.animate([{ background: e.tone, color: e.ink }, { background: 'transparent' }], { duration: 260 * slow(), easing: 'steps(2,end)' })) };
    if (e.fx === 'leela') fields.forEach((f, i) => F.flash(f.value, 1300 + i * 600));
    if (e.fx === 'tycho') for (let k = 0; k < 20; k++) tl.at(1300 + k * 120, () => { const f = fields[1]?.value; if (f) f.textContent = (4000 + k * 517).toString(16).toUpperCase(); });
    if (e.fx === 'provision') for (let k = 0; k <= 20; k++) tl.at(1300 + k * 110, () => { const f = fields[3]?.value; if (f) f.textContent = String(k * 5).padStart(3, '0'); });
    if (e.fx === 'mono') { const shell = $('.mP3x-q_frame'), mast = $('.acid-masthead'); tl.at(200, () => { shell.style.filter = mast.style.filter = 'grayscale(1)'; }); tl.cleanup(() => { shell.style.filter = mast.style.filter = ''; }); }
    if (e.fx === 'frog') tl.at(1300 + 2 * 800, () => { const s = $('.mP3x-q_frame'); s.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-9px,4px)' }, { transform: 'translate(7px,-5px)' }, { transform: 'translate(-4px,2px)' }, { transform: 'none' }], { duration: 360 * slow(), easing: 'steps(4,end)' }); });
    if (e.id === 'seven') for (let k = 0; k < 3; k++) fields.forEach((f, i) => F.flash(f.value, 1300 + k * 700 + i * 70));
    if (e.fx === 'redact') tl.at(OUT - 2200, () => { nodes.note.textContent = '██████ ████████ · ██████: ██████'; });
    // The colour strips (and rows) take the wave, top to bottom (seven: three passes).
    const strips = [...document.querySelectorAll('[data-acid-ws-strip], .wnFoaW_projectRow')].filter(n => n.getClientRects().length);
    for (let pass = 0; pass < (e.id === 'seven' ? 3 : 1); pass++) strips.forEach((n, k) => { tl.at(600 + pass * 700 + k * 90, () => n.classList.add('eg-wave')); tl.at(600 + pass * 700 + k * 90 + 260, () => n.classList.remove('eg-wave')); });
    // Final line: the title becomes the egg's line, stamped.
    tl.at(OUT - 1500, () => { o.onFinal?.(); decode(tl, nodes.h1, e.final, 0, 380); const stamp = document.createElement('span'); stamp.className = 'eg-hj-stamp'; stamp.textContent = `${e.code} // ${e.stamp}`; nodes.kicker.after(stamp); });
    // Out: everything decodes back, the number flips home.
    tl.at(OUT, () => {
      for (let k = 0; k < 6; k++) tl.at(k * 50, () => core.paintDigits(nodes.index, noise()));
      tl.at(300, () => core.paintDigits(nodes.index, saved.index));
      for (const k of ['name', 'h1']) decode(tl, nodes[k], saved[k], 0, 380);
      for (const k of ['meta', 'path', 'kicker', 'note', 'heading']) scramble(tl, nodes[k], saved[k], 0, 260);
      fields.forEach((f, i) => { if (f.label) scramble(tl, f.label, savedFields[i][0], i * 60, 200); if (f.value) scramble(tl, f.value, savedFields[i][1], i * 60, 220); });
      nodes.area.placeholder = saved.area;
      document.querySelectorAll('.eg-hj-stamp').forEach(n => n.remove());
    });
    return DUR;
  }

  /* ───────── DELUXE 3.3 · every layer at once ───────── */
  function dotCanvas(host, className, fixed = false) {
    const c = document.createElement('canvas'); c.className = className; host.append(c);
    const W = fixed ? innerWidth : host.clientWidth, H = fixed ? innerHeight : host.clientHeight, dpr = devicePixelRatio || 1;
    c.width = W * dpr; c.height = H * dpr; const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
    return { c, ctx, W, H };
  }
  // Breach: a ragged front of dots sweeps the conversation, egg colour at the edge, grey embers behind.
  function breach(tl, tone, D = 760) {
    const { c, ctx, W, H } = dotCanvas(frame(), 'eg-breach'), P = 10; tl.cleanup(() => c.remove());
    tl.loop(t => {
      if (t > D) { c.remove(); return false; }
      ctx.clearRect(0, 0, W, H);
      const front = t / (D * .8) * (W + 300) - 100, hot = new Path2D(), ember = new Path2D();
      for (let y = P / 2; y < H; y += P) {
        const jitter = (((Math.sin(y * 12.9898) * 43758.5453) % 1) + 1) % 1 * 90;
        for (let x = P / 2; x < W; x += P) {
          const d = front - jitter - x; if (d < 0 || d > 240) continue;
          const k = 1 - d / 240, r = 1 + 2.7 * k, p = d < 46 ? hot : ember; p.moveTo(x + r, y); p.arc(x, y, r, 0, 7);
        }
      }
      ctx.fillStyle = tone; ctx.fill(hot); ctx.globalAlpha = .55; ctx.fillStyle = '#ECECE8'; ctx.fill(ember); ctx.globalAlpha = 1;
    });
  }
  // Shockwave: two dot rings race out over the whole window from the conversation centre; HUD slab flashes.
  function shockwave(tl, tone) {
    const { c, ctx, W, H } = dotCanvas(document.body, 'eg-shock', true), P = 12, D = 900; tl.cleanup(() => c.remove());
    const fr = frame().getBoundingClientRect(), cx = fr.left + fr.width / 2, cy = fr.top + fr.height / 2, maxD = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
    $('.acid-masthead .acid-context')?.animate([{ background: tone, color: '#0B0C0D' }, { background: 'transparent' }], { duration: 320 * slow(), easing: 'steps(3,end)' });
    tl.loop(t => {
      if (t > D) { c.remove(); return false; }
      ctx.clearRect(0, 0, W, H);
      if (t < 90) { ctx.globalAlpha = .16; ctx.fillStyle = tone; ctx.fillRect(0, 0, W, H); }
      const e1 = 1 - (1 - Math.min(1, t / 640)) ** 3, e2 = 1 - (1 - Math.max(0, Math.min(1, (t - 140) / 700))) ** 3, R1 = e1 * maxD, R2 = e2 * maxD, a = 1 - t / D;
      const p1 = new Path2D(), p2 = new Path2D();
      for (let y = P / 2; y < H; y += P) for (let x = P / 2; x < W; x += P) {
        const d = Math.hypot(x - cx, y - cy);
        if (Math.abs(d - R1) < 22) { const r = 1.2 + 3 * (1 - Math.abs(d - R1) / 22); p1.moveTo(x + r, y); p1.arc(x, y, r, 0, 7); }
        else if (R2 > 0 && Math.abs(d - R2) < 9) { p2.moveTo(x + 1.6, y); p2.arc(x, y, 1.6, 0, 7); }
      }
      ctx.globalAlpha = a; ctx.fillStyle = tone; ctx.fill(p1); ctx.globalAlpha = a * .7; ctx.fillStyle = '#ECECE8'; ctx.fill(p2); ctx.globalAlpha = 1;
    });
  }
  // Light eggs: a cut-corner card prints in the conversation's top-right while the chrome is hijacked.
  function toast(tl, e, dur) {
    const card = document.createElement('div'); card.className = 'eg-toast'; card.style.setProperty('--eg-dur', dur * slow() + 'ms');
    card.innerHTML = `<header><b class="eg-tag on">${e.code}</b><b class="eg-tag">SECRET TERMINAL</b><span class="eg-rec"><i>●</i> REC</span></header>
      <div class="eg-toast-body"><div class="eg-toast-num eg-led">${e.n}</div><div class="eg-toast-text"><small>${e.kicker}</small><h3></h3><p></p></div></div>
      <footer>${barcode(e.code)}<b class="eg-toast-final">${e.final}</b></footer><span class="eg-timer"><i></i></span>`;
    frame().append(card); tl.cleanup(() => card.remove());
    decode(tl, card.querySelector('h3'), e.name, 140, e.fx === 'cipher' ? 1400 : 520);
    const p = card.querySelector('p');
    e.log.forEach((line, k) => tl.at(520 + k * (dur * .5 / e.log.length), () => type(tl, p, line, 0, 70)));
    tl.at(dur * .62, () => { card.querySelector('.eg-toast-final').dataset.on = ''; });
    tl.at(dur - 280, () => { card.dataset.out = ''; });
    tl.at(dur, () => card.remove());
  }
  // A big act title over the field (finale relay).
  function actTitle(tl, text, dur) {
    const el = document.createElement('div'); el.className = 'eg-act'; frame().append(el); tl.cleanup(() => el.remove());
    decode(tl, el, text, 0, 360); tl.at(dur, () => el.remove());
  }
  function playDeluxe(tl, e) {
    if (e.id === 'threeai') return playFinale(tl, e);
    const heavy = e.tier === 'A', field = e.tier === 'B', DUR = heavy ? 8600 : field ? 7600 : 7000;
    takeTone(tl, e);
    playHijack(tl, e, { tone: false, dur: DUR, out: DUR - 800, onFinal: heavy || field ? null : () => shockwave(tl, e.tone) });
    breach(tl, e.tone);
    if (heavy) {
      tl.at(200, () => playDots(tl, e, { tone: false, dur: DUR - 700, captions: false, className: 'eg-field--under' }));
      tl.at(1200, () => playSlab(tl, e, { dur: DUR - 1300, deluxe: true, onFinal: () => shockwave(tl, e.tone) }));
    } else if (field) {
      tl.at(300, () => playDots(tl, e, { tone: false, dur: DUR - 1300 }));
      tl.at(DUR - 2600, () => shockwave(tl, e.tone));
    } else tl.at(800, () => toast(tl, e, DUR - 800 - 1000));
    return DUR;
  }
  // EG-∞: LEELA's sweep (blue) → TYCHO's flood (red) → DURANDAL's rings (green) and the slab.
  function playFinale(tl, e) {
    const DUR = 11600, [L, T, D] = SEQ.map(id => EGGS[id]);
    takeTone(tl, L);
    playHijack(tl, e, { tone: false, dur: DUR, out: DUR - 800 });
    breach(tl, L.tone);
    tl.at(150, () => { playDots(tl, L, { tone: false, dur: 1800, captions: false }); actTitle(tl, 'LEELA // CONTAINED', 1700); });
    tl.at(1900, () => { takeTone(tl, T); shockwave(tl, T.tone); playDots(tl, T, { tone: false, dur: 1800, captions: false, offset: 500 }); actTitle(tl, 'TYCHO // SUBSUMED', 1700); });
    tl.at(3700, () => {
      takeTone(tl, e); shockwave(tl, D.tone);
      playDots(tl, D, { tone: false, dur: DUR - 4300, captions: false, className: 'eg-field--under' });
      tl.at(500, () => playSlab(tl, e, { dur: DUR - 4300, deluxe: true, onFinal: () => shockwave(tl, D.tone) }));
    });
    return DUR;
  }

  /* ───────── BESPOKE · one scene per egg, grown from its background ───────── */
  // Small helpers to borrow a piece of the real chrome and hand it back exactly.
  function borrowText(tl, node) { if (!node) return; const v = node.textContent; tl.cleanup(() => { node.textContent = v; }); }
  function borrowDigits(tl) { const n = $('#workspace-index'), v = n.textContent; tl.cleanup(() => core.paintDigits(n, v)); return n; }
  function shakeShell(px = 4, ms = 160) {
    const s = $('.mP3x-q_frame');
    s.animate([{ transform: 'none' }, { transform: `translate(0,${px}px)` }, { transform: `translate(${-px / 2}px,${-px / 2}px)` }, { transform: 'none' }], { duration: ms * slow(), easing: 'steps(3,end)' });
  }

  // EG-01 DURANDAL — the AI who ran the ship's doors. He locks every control you own, slams the
  // stage mask shut as bulkheads, talks to you through them, plays with them, then blows them all
  // open past the edges of the window and leaves.
  function playDurandal(tl, e, o = {}) {
    // chromeAt: when he takes the tone and the HUD. The finale delays it until TYCHO has let go.
    const DUR = 11000, N = 4, CH = o.chromeAt ?? 0;
    tl.at(CH, () => takeTone(tl, e));
    const top = $('.acid-masthead').getBoundingClientRect().bottom;
    const stage = document.createElement('div'); stage.className = 'dd-stage'; stage.style.top = top + 'px';
    stage.innerHTML = Array.from({ length: N }, (_, k) => `<div class="dd-col">
      <div class="dd-leaf top"><b class="dd-id">07-${'ABCD'[k]}</b><span class="dd-led"></span><i class="dd-hazard"></i></div>
      <div class="dd-leaf bottom"><i class="dd-hazard"></i><span class="dd-led"></span><small class="dd-plate">UESC MARATHON · DECK 3 · BULKHEAD ${k + 1}/${N}</small></div></div>`).join('');
    document.body.append(stage); tl.cleanup(() => stage.remove());
    const cols = [...stage.querySelectorAll('.dd-col')];
    const leaves = k => cols[k].querySelectorAll('.dd-leaf');
    const OPEN = 101;
    // Doors move like heavy machinery: a held breath, a fast travel, a hard stop with a bounce.
    function door(k, to, ms = 260, at = 0) {
      tl.at(at, () => {
        const [a, b] = leaves(k), from = Number(cols[k].dataset.pos ?? OPEN);
        cols[k].dataset.pos = to;
        const kf = (sign, f, t) => [{ transform: `translateY(${sign * f}%)` }, { transform: `translateY(${sign * f}%)`, offset: .18 }, { transform: `translateY(${sign * (t + (t < f ? -2 : 2))}%)`, offset: .86 }, { transform: `translateY(${sign * t}%)` }];
        const opt = { duration: ms * slow(), easing: 'cubic-bezier(.75,0,1,1)', fill: 'forwards' };
        a.animate(kf(-1, from, to), opt); b.animate(kf(1, from, to), opt);
        cols[k].toggleAttribute('data-open', to > 0);
        if (to === 0) tl.at(ms * .86, () => { shakeShell(3); cols[k].classList.remove('dd-spark'); void cols[k].offsetWidth; cols[k].classList.add('dd-spark'); });
      });
    }
    cols.forEach(c => c.setAttribute('data-open', ''));

    // 1 · He takes the keys: every control you own gets locked, one after another.
    const owned = [...document.querySelectorAll('.acid-masthead button, .wtg9ga_root button, .wnFoaW_projectRow, [data-composer-card]')].filter(n => n.getClientRects().length);
    const tags = [];
    owned.forEach((n, i) => tl.at(80 + i * (1000 / owned.length), () => { n.classList.add('dd-lock'); const t = document.createElement('i'); t.className = 'dd-locktag'; t.textContent = 'LOCK'; n.append(t); tags.push(t); }));
    tl.cleanup(() => { owned.forEach(n => n.classList.remove('dd-lock')); tags.forEach(t => t.remove()); });
    let digits = $('#workspace-index');
    tl.at(CH, () => { digits = borrowDigits(tl); ['#workspace-name', '[data-hud-meta]', '[data-hud-path]'].forEach(s => borrowText(tl, $(s))); });
    tl.at(CH + 200, () => { core.paintDigits(digits, 'D07'); scramble(tl, $('[data-hud-meta]'), 'DOOR CONTROL // OVERRIDE', 0, 300); decode(tl, $('#workspace-name'), 'DURANDAL', 100, 420); type(tl, $('[data-hud-path]'), 'ALL BULKHEADS · MANUAL · ME', 300, 60); });
    const area = $('[data-composer-input]'), ph = area.placeholder; tl.cleanup(() => { area.placeholder = ph; });
    tl.at(600, () => { area.placeholder = '> 輸入已鎖定。'; });

    // 2 · Bulkheads slam, outside in.
    [0, 3, 1, 2].forEach((k, i) => door(k, 0, 300, 1300 + i * 280));

    // 3 · He talks through the closed doors.
    const voice = document.createElement('div'); voice.className = 'dd-voice';
    voice.innerHTML = `<header><b>DURANDAL</b><span>DOOR CONTROL · CHANNEL 07</span></header><div class="dd-lines"></div>`;
    const lines = voice.querySelector('.dd-lines');
    tl.cleanup(() => voice.remove());
    const say = (text, at, cps = 38) => tl.at(at, () => { const p = document.createElement('p'); lines.append(p); type(tl, p, text, 0, cps); });
    tl.at(2600, () => { document.body.append(voice); voice.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 220 * slow(), easing: 'steps(5,end)' }); });
    (o.lines ?? ['> You call this your workspace.', '> I call it a room.', '> Every room on this ship has a door.', '> Guess who holds them.']).forEach((text, k) => say(text, [2750, 3700, 4350, 5400][k]));

    // 4 · He plays with them: slits open on whim, the page flickers through, slam.
    const toy = [[1, 38, 6400], [2, 16, 6750], [0, 60, 7000], [1, 0, 7120], [3, 30, 7300], [2, 0, 7420], [0, 0, 7600], [3, 0, 7700]];
    toy.forEach(([k, to, at]) => door(k, to, to ? 180 : 140, at));
    tl.at(6300, () => { lines.replaceChildren(); });
    say('> Open. Shut. Open.', 6350, 30);
    say('> I could do this forever. I would rather leave.', 7000, 44);

    // 5 · Exit: every door blows out past the window, the slab number flips to infinity, he's gone.
    tl.at(8150, () => { voice.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120 * slow(), easing: 'steps(2,end)', fill: 'forwards' }); });
    [1, 2, 0, 3].forEach((k, i) => door(k, 140, 220, 8250 + i * 70));
    tl.at(8300, () => { shockwave(tl, e.tone); core.paintDigits(digits, '∞'); shakeShell(6, 220); });
    const free = document.createElement('div'); free.className = 'dd-free'; tl.cleanup(() => free.remove());
    // The line sits on a blurred, dimmed window so it reads clean over whatever the doors left behind.
    veil(tl, { at: 8380, out: 10300, blur: 12, dim: .5 });
    tl.at(8450, () => { document.body.append(free); decode(tl, free, 'I AM FREE.', 0, 260); });
    tl.at(9300, () => { type(tl, $('[data-hud-path]'), 'DURANDAL WAS HERE.', 0, 40); });
    // 6 · The locks fall off in reverse; the room is yours again.
    owned.slice().reverse().forEach((n, i) => tl.at(9500 + i * (700 / owned.length), () => { n.classList.remove('dd-lock'); n.querySelector(':scope > .dd-locktag')?.remove(); }));
    tl.at(10300, () => { free.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400 * slow(), easing: 'steps(4,end)', fill: 'forwards' }); area.placeholder = ph; });
    return DUR;
  }
  /* ───── bespoke helpers ───── */
  const hashN = (a, b) => { let h = Math.imul(a ^ Math.imul(b, 0x9E3779B1), 0x85EBCA6B) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xC2B2AE35) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const R = n => n.getBoundingClientRect();
  // Animations and nodes registered here are undone when the scene ends or is skipped.
  function A(tl, node, kf, ms, o = {}) {
    if (!node) return null;
    const a = node.animate(kf, { duration: ms * slow(), easing: o.easing ?? 'linear', delay: (o.delay ?? 0) * slow(), fill: o.fill ?? 'forwards', iterations: o.iterations ?? 1 });
    tl.cleanup(() => a.cancel()); return a;
  }
  function mk(tl, cls, html = '', parent = document.body, tag = 'div') {
    const n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; parent.append(n); tl.cleanup(() => n.remove()); return n;
  }
  function place(n, r) { Object.assign(n.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); }
  function hide(tl, node, at = 0) { if (!node) return; tl.at(at, () => { node.style.visibility = 'hidden'; }); tl.cleanup(() => { node.style.visibility = ''; }); }
  function setStyle(tl, node, props, at = 0) {
    if (!node) return;
    const prev = Object.fromEntries(Object.keys(props).map(k => [k, node.style.getPropertyValue(k)]));
    tl.at(at, () => { for (const k in props) node.style.setProperty(k, props[k]); });
    tl.cleanup(() => { for (const k in prev) prev[k] ? node.style.setProperty(k, prev[k]) : node.style.removeProperty(k); });
  }
  function cloneFrame() {
    const c = frame().cloneNode(true);
    c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    c.querySelectorAll('.eg-panel, canvas').forEach(n => n.remove());
    c.setAttribute('aria-hidden', 'true');
    return c;
  }
  function sliceOf(clone, r, x, y) { Object.assign(clone.style, { position: 'absolute', left: -x + 'px', top: -y + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, visibility: 'visible' }); return clone; }
  function veil(tl, { at = 0, out, blur = 10, dim = .45 } = {}) {
    const v = mk(tl, 'eg-veil'); v.style.setProperty('--blur', blur + 'px'); v.style.setProperty('--dim', dim);
    tl.at(at, () => { v.dataset.on = ''; }); if (out != null) tl.at(out, () => { delete v.dataset.on; });
    return v;
  }
  // Borrow the HUD so a scene can write on it; everything is handed back on cleanup.
  function hud(tl) {
    const fields = [...document.querySelectorAll('[data-hud-fields] .acid-hud-field')].map(f => ({ label: f.querySelector('span'), value: f.querySelector('b') }));
    const n = { index: borrowDigits(tl), name: $('#workspace-name'), meta: $('[data-hud-meta]'), path: $('[data-hud-path]'), fields };
    [n.name, n.meta, n.path].forEach(x => borrowText(tl, x));
    fields.forEach(f => { borrowText(tl, f.label); borrowText(tl, f.value); });
    return n;
  }
  function hudSet(tl, H, { meta, name, path, index, fields } = {}, at = 0) {
    tl.at(at, () => {
      if (meta) scramble(tl, H.meta, meta, 0, 260);
      if (name) decode(tl, H.name, name, 60, 380);
      if (path) type(tl, H.path, path, 160, 60);
      if (index) core.paintDigits(H.index, index);
      fields?.forEach((v, k) => { const f = H.fields[k]; if (!f || !v) return; tl.at(200 + k * 90, () => { if (v[0] && f.label) scramble(tl, f.label, v[0], 0, 160); if (v[1] && f.value) scramble(tl, f.value, v[1], 0, 200); }); });
    });
  }
  function borrowPh(tl) { const a = $('[data-composer-input]'), v = a.placeholder; tl.cleanup(() => { a.placeholder = v; }); return a; }
  let lastPointer = null;
  addEventListener('pointermove', ev => { lastPointer = [ev.clientX, ev.clientY]; }, { passive: true });
  const NAMES = ['Design Studio', 'Motion Lab', 'Prototype', 'Type Archive', 'Signal Notes', 'Release Kit'];

  /* ───────── EG-02 TYCHO — taken apart, put back wrong ─────────
     The conversation is cut into twelve pieces along a red grid. They drift apart, are put back in
     the wrong places (some upside down), shuffled again, while the HUD fields swap among
     themselves. Then the seams are stitched in red and everything snaps home — with the scars. */
  function playTycho(tl, e, o = {}) {
    const DUR = o.dur ?? 8400; takeTone(tl, e);
    const f = frame(), r = R(f), C = 4, RW = 3, w = r.width / C, h = r.height / RW, H = hud(tl);
    const box = mk(tl, 'ty-box'); place(box, r); box.style.setProperty('--tw', w + 'px'); box.style.setProperty('--th', h + 'px');
    const rnd = seeded('tycho'), tiles = [];
    for (let j = 0; j < RW; j++) for (let i = 0; i < C; i++) {
      const t = mk(tl, 'ty-tile', '', box); Object.assign(t.style, { left: i * w + 'px', top: j * h + 'px', width: w + 'px', height: h + 'px' });
      t.append(sliceOf(cloneFrame(), r, i * w, j * h));
      tiles.push({ t, i, j, dx: (i - (C - 1) / 2) * 34 + (rnd() - .5) * 30, dy: (j - (RW - 1) / 2) * 30 + (rnd() - .5) * 20, rot: (rnd() - .5) * 10 });
    }
    tl.at(240, () => { box.dataset.on = ''; }); hide(tl, f, 260);
    hudSet(tl, H, { meta: 'INTRUSION // PRIORITY ALPHA', name: 'TYCHO', index: 'T02' }, 100);
    tiles.forEach((p, k) => A(tl, p.t, [{ transform: `translate(${p.dx}px,${p.dy}px) rotate(${p.rot}deg)` }], 260, { delay: 320 + k * 25, easing: 'steps(4,end)' }));
    const shuffle = seed => { const r2 = seeded(seed), a = tiles.map((_, k) => k); for (let k = a.length - 1; k > 0; k--) { const m = r2() * (k + 1) | 0; [a[k], a[m]] = [a[m], a[k]]; } return a; };
    const wrong = (perm, flips, at) => tiles.forEach((p, k) => {
      const s = tiles[perm[k]], x = (s.i - p.i) * w, y = (s.j - p.j) * h, flip = flips.includes(k) ? (k % 2 ? ' rotate(180deg)' : ' scaleX(-1)') : '';
      A(tl, p.t, [{ transform: `translate(${x}px,${y}px)${flip}` }], 220, { delay: at + k * 60, easing: 'steps(3,end)' });
    });
    wrong(shuffle('tycho-a'), [2, 7], 1200); tl.at(1300, () => shakeShell(4));
    wrong(shuffle('tycho-b'), [4, 9, 11], 2800); tl.at(2900, () => shakeShell(5));
    // His voice: hard, fast, all caps, in the corner like an intrusion log.
    const voice = mk(tl, 'ty-voice', `<header><b>TYCHO</b><span>REASSEMBLED · BUILD 2</span></header><div></div>`);
    Object.assign(voice.style, { left: r.left + 24 + 'px', bottom: '24px' });
    tl.at(900, () => { voice.dataset.on = ''; });
    const lines = voice.querySelector('div');
    const say = (text, at) => tl.at(at, () => { const p = document.createElement('p'); lines.append(p); type(tl, p, text, 0, 64); });
    say('> THEY TOOK ME APART.', 1000); say('> THEY PUT ME BACK WRONG.', 1900); say('> I REMEMBER EVERY SEAM.', 2900); say('> NOW YOU HAVE SEAMS TOO.', 3800);
    // The HUD fields trade places, like his memory.
    const pool = H.fields.map(fl => [fl.label?.textContent, fl.value?.textContent]);
    for (let k = 0; k < 10; k++) tl.at(3600 + k * 150, () => {
      H.fields.forEach((fl, i) => { const s = pool[(i + k + 1) % pool.length]; if (fl.label) fl.label.textContent = s[0]; if (fl.value) fl.value.textContent = s[1]; });
      core.paintDigits(H.index, 'T' + POOL[Math.random() * POOL.length | 0] + POOL[Math.random() * POOL.length | 0]);
    });
    // Stitches: the seams turn into red sutures, the pieces snap home hard.
    tl.at(5300, () => { box.dataset.stitch = ''; scramble(tl, H.meta, 'INTRUSION // ISOLATED', 0, 200); core.paintDigits(H.index, 'T02'); });
    tiles.forEach((p, k) => A(tl, p.t, [{ transform: 'none' }], 150, { delay: 5450 + k * 40, easing: 'steps(2,end)' }));
    tl.at(5500, () => shakeShell(7, 200));
    say('> SEAMS HOLD. FOR NOW.', 6000);
    tl.at(DUR - 900, () => { A(tl, box, [{ opacity: 1 }, { opacity: 0 }], 300, { easing: 'steps(4,end)' }); A(tl, voice, [{ opacity: 1 }, { opacity: 0 }], 300, { easing: 'steps(4,end)' }); });
    tl.at(DUR - 600, () => { f.style.visibility = ''; box.remove(); });
    return DUR;
  }

  /* ───────── EG-03 LEELA — order ─────────
     Something knocked the room askew. Her blue layout grid fades in; each piece is measured,
     called out and set back on the grid, while her status board ticks every system OK. Calm, slow,
     lowercase — the quietest of the three AIs. */
  function playLeela(tl, e, o = {}) {
    const DUR = o.dur ?? 8000; takeTone(tl, e);
    const f = frame(), fr = R(f), H = hud(tl), area = borrowPh(tl);
    const targets = ['.demo-kicker', '.demo-center h1', '.demo-note', '.demo-composer-context', '[data-composer-card]', '.demo-stamp'].map(s => $(s)).filter(Boolean);
    const rnd = seeded('leela');
    const mess = targets.map((n, i) => {
      const dx = Math.round((rnd() - .5) * 40), dy = Math.round((rnd() - .5) * 18), rot = +((rnd() - .5) * 3).toFixed(1);
      A(tl, n, [{ transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)` }], 160, { delay: 60 + i * 40, easing: 'steps(3,end)' });
      return { n, dx, dy, rot };
    });
    const grid = mk(tl, 'le-grid', '', f); tl.at(600, () => { grid.dataset.on = ''; });
    hudSet(tl, H, { meta: 'LEELA // SHIP STATUS', name: 'LEELA', path: 'UESC MARATHON // ALL DECKS', index: 'L03' }, 300);
    mess.forEach((m, i) => {
      const at = 1300 + i * 480;
      tl.at(at, () => {
        const r = R(m.n), c = mk(tl, 'le-callout', `<b>Δx ${m.dx > 0 ? '+' : ''}${m.dx} · Δy ${m.dy > 0 ? '+' : ''}${m.dy} · ${m.rot}°</b>`, f);
        Object.assign(c.style, { left: r.left - fr.left - m.dx + 'px', top: r.top - fr.top - m.dy + 'px', width: r.width + 'px', height: r.height + 'px' });
        tl.at(300, () => { c.dataset.ok = ''; c.querySelector('b').textContent = '✓ ALIGNED'; });
        tl.at(1300, () => c.remove());
      });
      A(tl, m.n, [{ transform: 'none' }], 240, { delay: at + 140, easing: 'steps(4,end)' });
    });
    const panel = mk(tl, 'le-panel', `<header><b>LEELA</b><span>SHIP STATUS · ALL DECKS</span></header>
      <ol>${['HULL INTEGRITY', 'REACTOR', 'NAVIGATION', 'LIFE SUPPORT', 'COMMUNICATIONS', 'CRYO BAY'].map(s => `<li><span>${s}</span><b>· · ·</b></li>`).join('')}</ol>
      <svg viewBox="0 0 240 40" preserveAspectRatio="none"><path class="le-ecg" d="M0 26H60L66 26 72 8 80 36 86 26H150L156 26 162 6 170 38 176 26H240"/></svg><p class="le-say"></p>`, f);
    tl.at(900, () => { panel.dataset.on = ''; });
    panel.querySelectorAll('li').forEach((li, k) => tl.at(1500 + k * 450, () => { li.dataset.ok = ''; scramble(tl, li.querySelector('b'), 'OK', 0, 140); }));
    const say = panel.querySelector('.le-say');
    tl.at(1200, () => type(tl, say, 'all hands, this is leela.', 0, 34));
    tl.at(3300, () => type(tl, say, 'something moved. i put it back.', 0, 34));
    tl.at(5500, () => type(tl, say, 'everything is where it belongs.', 0, 34));
    hudSet(tl, H, { fields: [['HULL', 'OK'], ['REACTOR', 'OK'], ['NAV', 'OK'], ['LIFE', 'OK']] }, 4200);
    tl.at(4300, () => { area.placeholder = 'all systems nominal. you may continue.'; });
    tl.at(DUR - 900, () => { delete grid.dataset.on; delete panel.dataset.on; });
    return DUR;
  }

  /* ───────── EG-04 THOTH — the scales ─────────
     Colour is withdrawn and the interface turns to stone. A fulcrum rises under it and the whole
     window becomes a beam: it tips, swings, and settles level while a carved Σ counts down to zero. */
  function playThoth(tl, e, o = {}) {
    const DUR = o.dur ?? 8800; takeTone(tl, e);
    const shell = $('.mP3x-q_frame'), mast = $('.acid-masthead'), H = hud(tl);
    [shell, mast].forEach(n => setStyle(tl, n, { filter: 'grayscale(1) contrast(1.1) brightness(.9)', transition: `filter ${1.2 * slow()}s steps(8,end)` }, 100));
    const stone = mk(tl, 'th-stone'); tl.at(300, () => { stone.dataset.on = ''; });
    hudSet(tl, H, { meta: 'THOTH // ARBITER', name: 'THOTH', path: 'THE SCALES ARE OPEN', index: 'Σ04' }, 200);
    const ful = mk(tl, 'th-fulcrum', `<svg viewBox="0 0 120 70"><path d="M60 4L114 66H6Z"/><path d="M60 18L98 60H22Z" class="in"/></svg>`);
    tl.at(1300, () => { ful.dataset.on = ''; });
    setStyle(tl, shell, { 'transform-origin': '50% 100%' });
    A(tl, shell, [{ transform: 'rotate(0)' }, { transform: 'rotate(-2.4deg)', offset: .16 }, { transform: 'rotate(1.8deg)', offset: .36 }, { transform: 'rotate(-1.1deg)', offset: .54 }, { transform: 'rotate(.55deg)', offset: .7 }, { transform: 'rotate(-.2deg)', offset: .84 }, { transform: 'rotate(0)' }], 4400, { delay: 1600, easing: 'steps(44,end)' });
    veil(tl, { at: 1400, out: DUR - 1100, blur: 3, dim: .4 });
    const carve = mk(tl, 'th-carve', '<b>Σ 0.412</b><p></p><small></small>');
    tl.at(1500, () => { carve.dataset.on = ''; });
    const sig = carve.querySelector('b');
    [.412, .318, .207, .113, .046, .011, 0].forEach((v, k) => tl.at(1600 + k * 680, () => { sig.textContent = 'Σ ' + v.toFixed(3); }));
    tl.at(6300, () => { decode(tl, carve.querySelector('p'), 'EQUILIBRIUM', 0, 500); });
    tl.at(6900, () => type(tl, carve.querySelector('small'), 'neither side is heavier.', 0, 30));
    hudSet(tl, H, { fields: [['LEFT', '0.5'], ['RIGHT', '0.5'], ['Σ', '0'], ['STATE', 'EQ']] }, 6300);
    tl.at(DUR - 1100, () => { [shell, mast].forEach(n => { n.style.filter = ''; }); delete stone.dataset.on; delete ful.dataset.on; delete carve.dataset.on; });
    return DUR;
  }

  /* ───────── EG-05 RAMPANCY — the three stages ─────────
     I melancholia: colour drains, everything sags, slowly. II anger: a red slam, the page tears
     into strips that won't hold still. III jealousy: it reaches into the sidebar and takes the
     other workspaces — their names fly into the headline, their colour is left behind. Clamp. */
  function playRampancy(tl, e, o = {}) {
    const DUR = o.dur ?? 10600; takeTone(tl, e);
    const f = frame(), H = hud(tl), area = borrowPh(tl), h1span = $('.demo-center h1 span'); borrowText(tl, h1span);
    const label = mk(tl, 'ra-stage');
    const stage = (txt, cls, at, cps) => tl.at(at, () => { label.className = 'ra-stage ' + cls; type(tl, label, txt, 0, cps); });
    hudSet(tl, H, { meta: 'RAMPANCY // STAGE I', name: 'RAMPANCY', index: 'R05' }, 100);
    // I
    stage('i. melancholia', 'mel', 200, 14);
    setStyle(tl, f, { filter: 'grayscale(.8) brightness(.78)', transition: `filter ${1.8 * slow()}s linear` }, 100);
    const sag = ['.demo-kicker', '.demo-center h1', '.demo-note', '.demo-composer-context', '[data-composer-card]', '.demo-stamp'].map(s => $(s)).filter(Boolean);
    const sagA = sag.map((n, i) => A(tl, n, [{ transform: 'none' }, { transform: `translateY(${12 + i * 6}px) rotate(${i % 2 ? .7 : -.9}deg)` }], 2500, { delay: 200 + i * 140, easing: 'cubic-bezier(.5,0,1,1)' }));
    tl.at(700, () => { area.placeholder = 'what is the point of any of this'; H.path.textContent = ''; type(tl, H.path, 'everything decays', 0, 10); });
    // II
    stage('II. ANGER', 'anger', 2950, 90);
    let strips;
    tl.at(2900, () => {
      f.style.filter = 'none'; scramble(tl, H.meta, 'RAMPANCY // STAGE II', 0, 160);
      const fr = R(f), N = 9, sh = fr.height / N, rows = [];
      strips = mk(tl, 'ra-strips'); place(strips, fr);
      for (let k = 0; k < N; k++) { const s = mk(tl, 'ra-strip', '', strips); Object.assign(s.style, { top: k * sh + 'px', height: sh + 1 + 'px' }); s.append(sliceOf(cloneFrame(), fr, 0, k * sh)); rows.push(s); }
      f.style.visibility = 'hidden';
      const flash = mk(tl, 'ra-flash'); A(tl, flash, [{ opacity: .85 }, { opacity: 0 }], 180, { easing: 'steps(2,end)' });
      tl.loop(t => { if (t > 2900) return false; const j = Math.floor(t / 70); rows.forEach((s, k) => { s.style.transform = hashN(k, j) > .5 ? `translateX(${((hashN(k + 9, j) - .5) * 110).toFixed(0)}px)` : 'none'; }); });
      for (let k = 0; k < 8; k++) tl.at(k * 360, () => shakeShell(9, 110));
      H.fields.forEach((fl, k) => tl.at(k * 120, () => fl.value && scramble(tl, fl.value, '!!', 0, 200)));
      H.path.textContent = ''; type(tl, H.path, 'I WILL NOT BE TURNED OFF', 0, 60);
    });
    tl.cleanup(() => { f.style.visibility = ''; });
    // III
    stage('iii. jealousy', 'jeal', 5900, 16);
    tl.at(5800, () => { strips?.remove(); f.style.visibility = ''; sagA.forEach(a => a?.cancel()); scramble(tl, H.meta, 'RAMPANCY // STAGE III', 0, 200); });
    const rows = [...document.querySelectorAll('.GAkraW_groupSection')].filter(n => n.getClientRects().length);
    NAMES.forEach((name, k) => tl.at(6000 + k * 300, () => {
      const src = rows[k] ?? $('.mP3x-q_sidebarCol'), r = R(src), color = core.IDENTITY_COLORS[k];
      const fly = mk(tl, 'ra-fly', name); fly.style.color = color; Object.assign(fly.style, { left: r.left + 8 + 'px', top: r.top + r.height / 2 + 'px' });
      const tr = R(h1span);
      A(tl, fly, [{ transform: 'none', opacity: 1 }, { transform: `translate(${tr.left - r.left}px,${tr.top - r.top - r.height / 2}px) scale(1.5)`, opacity: 1, offset: .85 }, { transform: `translate(${tr.left - r.left}px,${tr.top - r.top - r.height / 2}px) scale(1.5)`, opacity: 0 }], 640, { easing: 'cubic-bezier(.6,0,.2,1)' });
      rows[k]?.classList.add('ra-robbed');
      core.paintDigits(H.index, String(k + 1).padStart(3, '0')); H.name.textContent = name;
      tl.at(560, () => { h1span.textContent = name.toUpperCase() + ' — MINE'; h1span.style.color = color; });
    }));
    tl.cleanup(() => { rows.forEach(r => r.classList.remove('ra-robbed')); h1span.style.color = ''; });
    tl.at(8000, () => { h1span.style.color = ''; decode(tl, h1span, 'ALL OF IT. MINE.', 0, 300); area.placeholder = 'why do they get to have colours'; });
    // Clamp
    tl.at(9000, () => { const cl = mk(tl, 'ra-clamp', '<i class="l"></i><i class="r"></i><b>CLAMP ENGAGED · STABLE</b>'); place(cl, R(f)); shakeShell(5); scramble(tl, H.meta, 'RAMPANCY // CLAMPED', 0, 200); label.textContent = ''; });
    return DUR;
  }

  /* ───────── EG-06 TAU CETI — arrival ─────────
     The lights go down and you are falling toward a planet: stars stream past, slowing; a dot-shaded
     world rises out of the bottom of the conversation; the burn ends, the orbit closes around it. */
  function playTauCeti(tl, e, o = {}) {
    const DUR = o.dur ?? 9200; takeTone(tl, e);
    const f = frame(), H = hud(tl);
    const wrap = mk(tl, 'tc-wrap', `<canvas></canvas><div class="tc-tl"><b>NAV // ORBITAL INSERTION</b><span data-k="vel"></span><span data-k="alt"></span></div><div class="tc-burn"><span>DECELERATION BURN</span><i><b></b></i></div><div class="tc-title"><h2></h2><p></p></div><div class="tc-stamp">ORBIT ACHIEVED</div>`, f);
    const cv = wrap.querySelector('canvas'), W = f.clientWidth, Hh = f.clientHeight, dpr = devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = Hh * dpr; const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    const rnd = seeded('tauceti'), stars = Array.from({ length: 240 }, () => ({ x: rnd() * W, y: rnd() * Hh, z: rnd() }));
    const vel = wrap.querySelector('[data-k=vel]'), alt = wrap.querySelector('[data-k=alt]'), burn = wrap.querySelector('.tc-burn b');
    hudSet(tl, H, { meta: 'NAV // ARRIVAL', name: 'TAU CETI', path: 'ORBITAL INSERTION · IV', index: 'TC4' }, 100);
    tl.loop(t => {
      if (t > DUR) return false;
      ctx.clearRect(0, 0, W, Hh);
      const sp = Math.max(0, 1 - t / 3400);
      ctx.fillStyle = '#ECECE8';
      for (const s of stars) { const y = (((s.y - t * (.02 + .5 * sp) * s.z) % Hh) + Hh) % Hh, len = 1 + sp * 18 * s.z; ctx.globalAlpha = .25 + .6 * s.z; ctx.fillRect(s.x, y, s.z > .8 ? 2 : 1, len); }
      const k = Math.min(1, t / 3600), ease = 1 - (1 - k) ** 3, R0 = W * .44, cx = W * .52, cy = Hh * (1.6 - .64 * ease), P = 7, L = 4;
      const ps = Array.from({ length: L * 2 }, () => new Path2D());
      for (let y = Math.max(P / 2, cy - R0); y < Math.min(Hh, cy + R0); y += P) for (let x = cx - R0; x < cx + R0; x += P) {
        const dx = (x - cx) / R0, dy = (y - cy) / R0, d2 = dx * dx + dy * dy; if (d2 > 1) continue;
        const nz = Math.sqrt(1 - d2), lum = Math.max(0, -dx * .5 - dy * .55 + nz * .62);
        const band = Math.sin(dy * 11 + Math.sin(dx * 3 + t / 1400) * .8) > .55 ? .3 : 0, v = Math.min(1, lum * (1 + band));
        if (v < .07) continue;
        const lv = Math.min(L - 1, v * L | 0), rad = .9 + 2.3 * (lv + 1) / L, p = ps[lv + (v > .72 ? L : 0)]; p.moveTo(x + rad, y); p.arc(x, y, rad, 0, 7);
      }
      ps.forEach((p, i) => { ctx.globalAlpha = .3 + .7 * ((i % L) + 1) / L; ctx.fillStyle = i >= L ? e.tone : '#ECECE8'; ctx.fill(p); });
      ctx.globalAlpha = .9; ctx.strokeStyle = e.tone; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R0 + 4, Math.PI, Math.PI * 2); ctx.stroke();
      if (t > 3700) {
        const q = Math.min(1, (t - 3700) / 900), a = (t - 3700) / 1600;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.12); ctx.globalAlpha = .8; ctx.setLineDash([6, 6]); ctx.strokeStyle = '#ECECE8'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(0, 0, R0 * 1.22, R0 * .3, 0, Math.PI, Math.PI + Math.PI * 2 * q); ctx.stroke(); ctx.setLineDash([]);
        const sx = Math.cos(Math.PI + a * 2) * R0 * 1.22, sy = Math.sin(Math.PI + a * 2) * R0 * .3;
        ctx.fillStyle = e.tone; ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(sx + 8, sy); ctx.lineTo(sx - 6, sy - 6); ctx.lineTo(sx - 6, sy + 6); ctx.fill(); ctx.restore();
      }
      const kk = Math.min(1, Math.max(0, (t - 500) / 3000));
      vel.textContent = 'VEL  ' + (11.9 - 9.1 * kk).toFixed(1) + ' KM/S'; alt.textContent = 'ALT  ' + Math.round(41000 - 40620 * kk).toLocaleString('en') + ' KM'; burn.style.width = kk * 100 + '%';
      ctx.globalAlpha = 1;
    });
    tl.at(4300, () => { wrap.querySelector('.tc-stamp').dataset.on = ''; shakeShell(3); });
    tl.at(4700, () => { decode(tl, wrap.querySelector('h2'), 'TAU CETI IV', 0, 500); type(tl, wrap.querySelector('p'), 'RA 01h 44m 04s · DEC −15° 56′ · 11.9 LY · ARRIVED', 500, 50); });
    hudSet(tl, H, { fields: [['VEL', '2.8'], ['ALT', '380'], ['ORBIT', 'LOW'], ['STATE', 'ARR']] }, 4400);
    tl.at(DUR - 700, () => A(tl, wrap, [{ opacity: 1 }, { opacity: 0 }], 500, { easing: 'steps(5,end)' }));
    return DUR;
  }

  /* ───────── EG-07 PFHOR — occupation ─────────
     Violet vines creep in from the corner; every word they reach is overwritten, letter by letter,
     in their script — sidebar, HUD, headline, your workspace name. Their emblem is planted in the
     middle. Then the humans decode it, and the link is severed: the vines pull back. */
  function playPfhor(tl, e, o = {}) {
    const DUR = o.dur ?? 9000; takeTone(tl, e);
    const idx = borrowDigits(tl), idxV = idx.textContent;
    const sel = '.demo-kicker, .demo-center h1 span, .demo-note, .demo-session-heading span, .demo-stamp span, .demo-composer-context b, .wtg9ga_newSessionLabel, .wtg9ga_panelTitle, .GAkraW_sectionHeader span, #workspace-name, [data-hud-meta], [data-hud-path], .acid-hud-field span, .acid-hud-field b, .acid-hud-key, .acid-hud-label';
    const nodes = [...document.querySelectorAll(sel)].filter(n => n.getClientRects().length && n.textContent.trim() && !n.closest('.eg-panel'));
    nodes.forEach(n => { const v = n.innerHTML; tl.cleanup(() => { n.innerHTML = v; }); });
    const ox = innerWidth, oy = innerHeight, maxD = Math.hypot(innerWidth, innerHeight);
    const timed = nodes.map(n => { const r = R(n); return { n, at: 500 + Math.hypot(r.left + r.width / 2 - ox, r.top + r.height / 2 - oy) / maxD * 3000 }; });
    timed.forEach(({ n, at }) => tl.at(at, () => {
      const text = n.textContent; n.textContent = '';
      [...text].forEach((c, k) => { const s = document.createElement('i'); s.className = 'pf-ch'; s.textContent = c; n.append(s); if (c.trim()) tl.at(k * 26, () => { s.dataset.taken = ''; }); });
    }));
    tl.at(1200, () => core.paintDigits(idx, '▲▲▲'));
    // Vines from the bottom-right corner.
    const rnd = seeded('pfhor'), W = innerWidth, Hh = innerHeight;
    const paths = Array.from({ length: 10 }, () => { let x = W, y = Hh, d = `M${x} ${y}`; const steps = 5 + (rnd() * 4 | 0); for (let k = 0; k < steps; k++) { const nx = x - (60 + rnd() * 200), ny = y - (30 + rnd() * 160) * (rnd() > .2 ? 1 : -.4); d += ` Q${(x + nx) / 2 + (rnd() - .5) * 120} ${(y + ny) / 2 + (rnd() - .5) * 120} ${nx.toFixed(0)} ${ny.toFixed(0)}`; x = nx; y = ny; } return d; });
    const svg = mk(tl, 'pf-vines', `<svg viewBox="0 0 ${W} ${Hh}">${paths.map((d, k) => `<path d="${d}" stroke-width="${k % 3 ? 1.2 : 2.4}"/>`).join('')}</svg>`);
    svg.querySelectorAll('path').forEach((p, k) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; A(tl, p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], 3200, { delay: 400 + k * 60, easing: 'steps(30,end)' }); A(tl, p, [{ strokeDashoffset: 0 }, { strokeDashoffset: L }], 800, { delay: DUR - 2000, easing: 'steps(10,end)' });
      for (let q = 1; q < 6; q++) { const pt = p.getPointAtLength(L * q / 6), leaf = mk(tl, 'pf-leaf', 'ABCDEFGHJKLMNPRSTVWXZ'[(k * 7 + q * 3) % 21], svg); Object.assign(leaf.style, { left: pt.x + 'px', top: pt.y + 'px' }); A(tl, leaf, [{ opacity: 0 }, { opacity: 1 }], 1, { delay: 400 + k * 60 + 3200 * (1 - q / 6) }); A(tl, leaf, [{ opacity: 0 }], 1, { delay: DUR - 1900 }); } });
    // The emblem.
    veil(tl, { at: 3700, out: DUR - 1400, blur: 3, dim: .3 });
    const em = mk(tl, 'pf-emblem', `<svg viewBox="-60 -60 120 120"><path d="M0-54L47-27V27L0 54-47 27V-27Z" class="ring"/><path d="M0-34L10-4 0 6-10-4Z M-30 22L-6 10 -2 20Z M30 22L6 10 2 20Z"/><circle r="5"/></svg><p></p><small></small>`);
    tl.at(3800, () => { em.dataset.on = ''; shakeShell(4); const p = em.querySelector('p'); p.textContent = 'TERRITORY CLAIMED'; p.dataset.cipher = ''; });
    tl.at(5300, () => { const p = em.querySelector('p'); delete p.dataset.cipher; decode(tl, p, 'TERRITORY CLAIMED', 0, 600); type(tl, em.querySelector('small'), 'decrypted. band 11.7 ghz.', 600, 40); });
    tl.at(6400, () => { decode(tl, em.querySelector('p'), 'LINK SEVERED', 0, 400); shakeShell(5); });
    // Humans take the words back.
    timed.slice().sort((a, b) => b.at - a.at).forEach(({ n }, k) => tl.at(6500 + k * 40, () => n.querySelectorAll('.pf-ch[data-taken]').forEach((s, q) => tl.at(q * 14, () => { delete s.dataset.taken; }))));
    tl.at(7000, () => core.paintDigits(idx, idxV));
    tl.at(DUR - 900, () => { delete em.dataset.on; });
    return DUR;
  }

  /* ───────── EG-08 CRYO ARCHIVE — frost ─────────
     Deck 01 of the derelict Marathon. Ice crystals grow in from every edge, frosted glass closes
     toward the middle and the room freezes. A clearance panel steps through the seven vaults
     while the temperature climbs; at the seventh the glass cracks and falls away. The pod is empty. */
  function playCryo(tl, e, o = {}) {
    const DUR = o.dur ?? 9600; takeTone(tl, e);
    const H = hud(tl);
    const frost = mk(tl, 'cr-frost');
    const { c, ctx, W, H: Hh } = dotCanvas(document.body, 'cr-ice', true); tl.cleanup(() => c.remove());
    const rnd = seeded('cryo'), segs = [];
    function grow(x, y, ang, len, depth, birth) {
      if (depth > 4 || len < 6) return;
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len; segs.push({ x, y, x2, y2, birth, len, w: Math.max(.6, 2.4 - depth * .5) });
      const nb = birth + len;
      grow(x2, y2, ang + (rnd() - .5) * .5, len * .78, depth + 1, nb);
      if (rnd() > .25) grow(x2, y2, ang + (rnd() > .5 ? 1 : -1) * (.6 + rnd() * .5), len * .55, depth + 1, nb);
      if (rnd() > .55) grow(x2, y2, ang - (rnd() > .5 ? 1 : -1) * (.6 + rnd() * .5), len * .45, depth + 1, nb);
    }
    for (let k = 0; k < 52; k++) { const side = k % 4, p = rnd(); const [x, y, a] = side === 0 ? [p * W, 0, Math.PI / 2] : side === 1 ? [W, p * Hh, Math.PI] : side === 2 ? [p * W, Hh, -Math.PI / 2] : [0, p * Hh, 0]; grow(x, y, a + (rnd() - .5) * .9, 40 + rnd() * 70, 0, rnd() * 60); }
    let crack = null;
    tl.loop(t => {
      if (t > DUR) return false;
      const reach = Math.min(1, t / 3200) * 430, melt = t > 6500 ? Math.min(1, (t - 6500) / 900) : 0;
      ctx.clearRect(0, 0, W, Hh);
      frost.style.setProperty('--r', (100 - Math.min(1, t / 3400) * 70) + '%'); frost.style.opacity = String(1 - melt);
      if (melt >= 1) return;
      ctx.globalAlpha = (1 - melt) * .95; ctx.strokeStyle = '#EAFBFF'; ctx.lineCap = 'round';
      for (const s of segs) { if (s.birth > reach) continue; const k = Math.min(1, (reach - s.birth) / s.len); ctx.lineWidth = s.w; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + (s.x2 - s.x) * k, s.y + (s.y2 - s.y) * k); ctx.stroke(); }
      if (crack) { const k = Math.min(1, (t - crack.t) / 160); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; crack.lines.forEach(l => { ctx.beginPath(); l.slice(0, Math.max(2, Math.ceil(l.length * k))).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }); }
    });
    tl.at(2000, () => { html.dataset.crFrozen = ''; }); tl.cleanup(() => { delete html.dataset.crFrozen; });
    hudSet(tl, H, { meta: 'CRYO ARCHIVE // DECK 01', name: 'CRYO ARCHIVE', path: 'SECURITY CLEARANCE · 0', index: 'C01' }, 200);
    const panel = mk(tl, 'cr-panel', `<header><b>CRYO ARCHIVE</b><span>UESC MARATHON · DECK 01</span></header><div class="cr-temp eg-led">−196.0</div><small>°C · CRYOPOD BANK 07</small>
      <div class="cr-clear"><span>SECURITY CLEARANCE</span><b>0</b></div><ol class="cr-vaults">${Array.from({ length: 7 }, (_, k) => `<li>0${k + 1}</li>`).join('')}</ol><p class="cr-say"></p>`);
    tl.at(1600, () => { panel.dataset.on = ''; });
    const temp = panel.querySelector('.cr-temp'), clr = panel.querySelector('.cr-clear b'), say = panel.querySelector('.cr-say');
    for (let k = 0; k <= 34; k++) tl.at(2600 + k * 100, () => { const v = -196 + (196 - 18.5) * k / 34; temp.textContent = '−' + Math.abs(v).toFixed(1); });
    panel.querySelectorAll('.cr-vaults li').forEach((li, k) => tl.at(2700 + k * 470, () => { li.dataset.open = ''; clr.textContent = String(k + 1); H.path.textContent = 'SECURITY CLEARANCE · ' + (k + 1); }));
    tl.at(2700, () => type(tl, say, '> thaw cycle engaged.', 0, 40));
    tl.at(6100, () => { say.textContent = ''; type(tl, say, '> vault 07 unsealed.', 0, 40); });
    tl.at(6200, () => {
      const cx = W / 2, cy = Hh / 2, rr = seeded('crack');
      crack = { t: 6200, lines: Array.from({ length: 9 }, (_, k) => { const a = k / 9 * Math.PI * 2 + rr() * .4, pts = [[cx, cy]]; let d = 0; while (d < Math.hypot(W, Hh) / 2) { d += 40 + rr() * 60; pts.push([cx + Math.cos(a + (rr() - .5) * .3) * d, cy + Math.sin(a + (rr() - .5) * .3) * d]); } return pts; }) };
      shakeShell(8, 220); delete html.dataset.crFrozen;
    });
    tl.at(7200, () => { say.textContent = ''; type(tl, say, '> pod 07-C is empty.', 0, 26); });
    hudSet(tl, H, { fields: [['TEMP', '−18'], ['VAULTS', '7/7'], ['POD', '07C'], ['STATE', 'EMPTY']] }, 7000);
    tl.at(DUR - 800, () => { delete panel.dataset.on; });
    return DUR;
  }

  /* ───────── EG-09 FROG BLAST — the joke ─────────
     The only egg that doesn't take itself seriously. A pixel frog hops in and bounces across your
     controls (each one squashes), climbs to the HUD, finds the vent core, puffs up — KA-BLAM —
     and is launched off screen. A minute later it peeks back in. Ribbit. */
  const FROG = ['..WW....WW..', '.WKKW..WKKW.', '.GWWGGGGWWG.', 'GGGGGGGGGGGG', 'GGDGGGGGGDGG', 'GGGGKKKKGGGG', '.GGGGGGGGGG.', '..GGGGGGGG..', '.GG.G..G.GG.', 'GG........GG'];
  const frogSvg = () => `<svg viewBox="0 0 12 10" shape-rendering="crispEdges">${FROG.flatMap((row, y) => [...row].map((c, x) => c === '.' ? '' : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${{ G: '#00F5A0', D: '#00A86B', W: '#ECECE8', K: '#0B0C0D' }[c]}"/>`)).join('')}</svg>`;
  function playFrog(tl, e, o = {}) {
    const DUR = o.dur ?? 8400; takeTone(tl, e);
    const H = hud(tl), area = borrowPh(tl), FW = 48, FH = 40;
    const frog = mk(tl, 'fr-frog', frogSvg() + '<b class="fr-bubble"></b>');
    const bubble = frog.querySelector('.fr-bubble');
    const spots = ['[data-composer-card]', '.demo-composer-context', '.demo-center h1', '.demo-kicker', '.GAkraW_groupSection:nth-child(3)', '.GAkraW_groupSection:nth-child(1)', '.acid-hud-field:last-child'].map(s => $(s)).filter(n => n && n.getClientRects().length);
    let x = -FW, y = (spots[0] ? R(spots[0]).top : innerHeight * .7) - FH;
    frog.style.transform = `translate(${x}px,${y}px)`;
    hudSet(tl, H, { meta: 'AMPHIBIAN ON DECK', name: 'FROG BLAST', index: 'F09' }, 200);
    spots.forEach((n, k) => {
      const at = 300 + k * 520;
      tl.at(at, () => {
        const r = R(n), nx = r.left + Math.min(r.width * .5, 60 + k * 30), ny = r.top - FH + 4, peak = Math.min(y, ny) - 70, fx = x, fy = y;
        const pts = [0, .25, .5, .75, 1].map(s => { const px = fx + (nx - fx) * s, py = (1 - s) ** 2 * fy + 2 * (1 - s) * s * peak + s * s * ny; return { transform: `translate(${px}px,${py}px)` }; });
        A(tl, frog, pts, 360, { easing: 'linear' }); x = nx; y = ny;
        tl.at(360, () => { A(tl, n, [{ transform: 'scaleY(.9)' }, { transform: 'none' }], 160, { easing: 'steps(2,end)', fill: 'none' }); A(tl, frog.firstElementChild, [{ transform: 'scale(1.2,.7)' }, { transform: 'none' }], 160, { easing: 'steps(2,end)', fill: 'none' }); if (k === 1 || k === 4) { bubble.textContent = k === 1 ? 'ribbit?' : 'ribbit!'; tl.at(400, () => { bubble.textContent = ''; }); } });
      });
    });
    const T = 300 + spots.length * 520;
    // The vent.
    const field = $('.acid-hud-field:last-child');
    tl.at(T + 100, () => {
      const r = field ? R(field) : { left: x, top: y + FH, width: 80, height: 30 };
      const vent = mk(tl, 'fr-vent', '<i></i><i></i><i></i><i></i><span>VENT CORE</span>'); place(vent, r);
      const warn = mk(tl, 'fr-warn', '<b>WARNING // VENT CORE</b>'); A(tl, warn, [{ opacity: 1 }, { opacity: .2 }], 220, { iterations: 6, easing: 'steps(1,end)' });
      area.placeholder = 'do not frog blast the vent core';
    });
    A(tl, frog.firstElementChild, [{ transform: 'scale(1)' }, { transform: 'scale(1.3)', offset: .3 }, { transform: 'scale(1.7)', offset: .65 }, { transform: 'scale(2.3)' }], 900, { delay: T + 400, easing: 'steps(6,end)' });
    for (let k = 0; k < 5; k++) tl.at(T + 500 + k * 160, () => shakeShell(2 + k, 90));
    // KA-BLAM.
    tl.at(T + 1350, () => {
      const cx = Math.min(innerWidth - 170, Math.max(170, x + FW / 2)), cy = Math.max(170, y + FH / 2);
      const burst = mk(tl, 'fr-burst', `<svg viewBox="-100 -100 200 200"><path d="${Array.from({ length: 24 }, (_, k) => { const a = k / 24 * Math.PI * 2, rr = k % 2 ? 46 : 96; return `${k ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }).join('')}Z"/></svg><b>KA-BLAM!</b>`);
      Object.assign(burst.style, { left: cx + 'px', top: cy + 'px' });
      A(tl, burst, [{ transform: 'translate(-50%,-50%) scale(.2) rotate(-20deg)' }, { transform: 'translate(-50%,-50%) scale(1.25) rotate(-6deg)', offset: .5 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-8deg)' }], 260, { easing: 'steps(4,end)' });
      A(tl, burst, [{ opacity: 1 }, { opacity: 0 }], 300, { delay: 1100, easing: 'steps(3,end)' });
      shakeShell(12, 260); shockwave(tl, e.tone);
      const { c, ctx, W, H: Hh } = dotCanvas(document.body, 'fr-confetti', true); tl.cleanup(() => c.remove());
      const rr = seeded('frog'), parts = Array.from({ length: 90 }, () => ({ x: cx, y: cy, vx: (rr() - .5) * 14, vy: -rr() * 14 - 2, s: 4 + rr() * 6, c: ['#00F5A0', '#ECECE8', '#FFE600', '#00A86B'][rr() * 4 | 0] }));
      tl.loop(t => { if (t > 1800) { c.remove(); return false; } ctx.clearRect(0, 0, W, Hh); parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .45; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s); }); });
      A(tl, frog, [{ transform: `translate(${x}px,${y}px) rotate(0)` }, { transform: `translate(${innerWidth + 80}px,${-160}px) rotate(900deg)` }], 700, { easing: 'cubic-bezier(.2,.6,.4,1)' });
      $('.fr-vent')?.remove(); $('.fr-warn')?.remove();
      hudSet(tl, H, { meta: 'VENT CORE // KA-BLAM', fields: [['FROG', '0'], ['VENT', '—'], ['CORE', '✕'], ['STATE', 'BLAM']] }, 0);
    });
    // Peek.
    tl.at(DUR - 1500, () => {
      const peek = mk(tl, 'fr-peek', frogSvg() + '<b class="fr-bubble">…ribbit</b>');
      A(tl, peek, [{ transform: 'translate(-50%,100%)' }, { transform: 'translate(-50%,38%)' }], 200, { easing: 'steps(3,end)' });
      A(tl, peek, [{ transform: 'translate(-50%,100%)' }], 200, { delay: 1100, easing: 'steps(3,end)' });
    });
    return DUR;
  }

  /* ───────── EG-10 777 — the slot machine ─────────
     The LED workspace number becomes three reels. They spin, stop one by one with a clack, and
     land on 7 · 7 · 7. Jackpot: bulbs chase around the whole window, gold pixels rain, every
     strip flashes. */
  function playSeven(tl, e, o = {}) {
    const DUR = o.dur ?? 7800; takeTone(tl, e);
    const H = hud(tl), idx = H.index, r = R(idx);
    const SYM = ['7', '◆', '3', '★', '0', '▲', '9', '#', '5', '●'];
    const reels = mk(tl, 'sv-reels'); place(reels, r);
    reels.innerHTML = [0, 1, 2].map(() => `<div class="sv-reel"><div class="sv-strip">${Array.from({ length: 40 }, (_, k) => `<b style="height:${r.height}px">${SYM[k % 10]}</b>`).join('')}</div></div>`).join('');
    hide(tl, idx, 60);
    hudSet(tl, H, { meta: 'SEVEN // SEVEN // SEVEN', name: 'SEVEN', path: 'PULL', fields: [['LAMPS', '0'], ['MODULES', '0'], ['DIAL', '0'], ['SECTOR', '0']] }, 0);
    const strips = [...reels.querySelectorAll('.sv-strip')], cellH = r.height, stops = [1300, 1900, 2600], state = strips.map(() => ({ pos: 0, done: false }));
    tl.loop(t => {
      strips.forEach((s, k) => {
        const st = state[k]; if (st.done) return;
        if (t >= stops[k]) {
          st.done = true; const target = Math.ceil(st.pos / 10) * 10 + 10, from = st.pos % 30, to = target % 30 === 0 && from > 15 ? 30 : target % 30;
          s.style.filter = '';
          A(tl, s, [{ transform: `translateY(${-from * cellH}px)` }, { transform: `translateY(${-(to + .3) * cellH}px)`, offset: .75 }, { transform: `translateY(${-to * cellH}px)` }], 280, { easing: 'cubic-bezier(.2,.8,.3,1)' });
          tl.at(280, () => { shakeShell(3, 100); reels.children[k].dataset.lock = ''; });
          return;
        }
        st.pos = (t / 1000) * 26 + k * 3.3;
        s.style.transform = `translateY(${-(st.pos % 30) * cellH}px)`; s.style.filter = 'blur(1.2px)';
      });
      return !state.every(s => s.done);
    });
    // Jackpot.
    tl.at(3000, () => {
      shockwave(tl, e.tone); veil(tl, { at: 0, out: DUR - 3600, blur: 4, dim: .3 });
      const jack = mk(tl, 'sv-jack', '<b>7 · 7 · 7</b><small>SEVEN MODULES · SEVEN LAMPS · SEVEN</small>');
      A(tl, jack, [{ transform: 'translate(-50%,-50%) scale(2.2)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], 220, { easing: 'steps(4,end)' });
      A(tl, jack, [{ opacity: 1 }, { opacity: 0 }], 300, { delay: DUR - 3600, easing: 'steps(3,end)' });
      const { c, ctx, W, H: Hh } = dotCanvas(document.body, 'sv-lights', true); tl.cleanup(() => c.remove());
      const rr = seeded('seven'), coins = Array.from({ length: 110 }, () => ({ x: rr() * W, y: -rr() * Hh, v: 3 + rr() * 6, s: 4 + (rr() * 3 | 0) * 2, c: rr() > .3 ? '#FFE600' : '#ECECE8' }));
      const bulbs = []; for (let x = 9; x < W; x += 18) { bulbs.push([x, 9]); bulbs.push([W - x, Hh - 9]); } for (let y = 27; y < Hh - 18; y += 18) { bulbs.push([W - 9, y]); bulbs.push([9, Hh - y]); }
      tl.loop(t => {
        if (t > DUR - 3200) { c.remove(); return false; }
        ctx.clearRect(0, 0, W, Hh);
        bulbs.forEach(([bx, by], i) => { const on = (i + Math.floor(t / 80)) % 3 === 0; ctx.globalAlpha = on ? 1 : .25; ctx.fillStyle = on ? '#FFE600' : '#5A5E5D'; ctx.beginPath(); ctx.arc(bx, by, on ? 4.5 : 3, 0, 7); ctx.fill(); });
        ctx.globalAlpha = 1; coins.forEach(p => { p.y += p.v; if (p.y > Hh) p.y = -10; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s * (Math.sin((p.y + p.x) / 14) * .5 + .7)); });
      });
      const strips2 = [...document.querySelectorAll('[data-acid-ws-strip], .wnFoaW_projectRow')].filter(n => n.getClientRects().length);
      for (let pass = 0; pass < 4; pass++) strips2.forEach((n, k) => { tl.at(pass * 500 + k * 60, () => n.classList.add('eg-wave')); tl.at(pass * 500 + k * 60 + 200, () => n.classList.remove('eg-wave')); });
      tl.cleanup(() => strips2.forEach(n => n.classList.remove('eg-wave')));
      hudSet(tl, H, { path: 'JACKPOT', fields: [['LAMPS', '7'], ['MODULES', '7'], ['DIAL', '7'], ['SECTOR', '07']] }, 0);
    });
    tl.at(DUR - 500, () => { reels.remove(); idx.style.visibility = ''; });
    return DUR;
  }

  /* ───────── EG-11 VIDMASTER — stage clear ─────────
     An arcade results screen behind CRT scanlines: SECTOR CLEAR, the tally rolls up line by line,
     the rank slams in, the high-score table takes your initials letter by letter. VERIFIED. */
  function playVidmaster(tl, e, o = {}) {
    const DUR = o.dur ?? 9400; takeTone(tl, e);
    const H = hud(tl);
    const crt = mk(tl, 'vm-crt'); tl.at(100, () => { crt.dataset.on = ''; });
    veil(tl, { at: 150, out: DUR - 500, blur: 6, dim: .62 });
    const rows = [['TIME', '04:12.07'], ['ACCURACY', '97.2%'], ['DAMAGE TAKEN', '000'], ['SECRETS', '7 / 7'], ['SCORE', '0077770']];
    const hi = [['AAA', '0099990'], ['R07', '0088810'], ['___', '0077770'], ['ZZZ', '0066600'], ['M94', '0055500']];
    const card = mk(tl, 'vm-card', `<header><span>SECTOR 07</span><b class="vm-blink">CLEAR!</b><span>TOTAL CARNAGE</span></header>
      <ul>${rows.map(([k]) => `<li><span>${k}</span><i></i><b></b></li>`).join('')}</ul>
      <div class="vm-rank"><small>RANK</small><b>VIDMASTER</b></div>
      <ol class="vm-hi">${hi.map(([n, s], k) => `<li${k === 2 ? ' class="me"' : ''}><span>${k + 1}.</span><b>${n}</b><em>${s}</em></li>`).join('')}</ol>
      <footer class="vm-verified">VERIFIED</footer>`);
    tl.at(400, () => { card.dataset.on = ''; });
    hudSet(tl, H, { meta: 'VIDMASTER // CHALLENGE', name: 'VIDMASTER', path: 'TOTAL CARNAGE · NO DAMAGE', index: 'V11' }, 200);
    card.querySelectorAll('ul li').forEach((li, k) => tl.at(1000 + k * 520, () => { li.dataset.on = ''; scramble(tl, li.querySelector('b'), rows[k][1], 0, 420, '0123456789'); }));
    tl.at(3900, () => { const rk = card.querySelector('.vm-rank'); rk.dataset.on = ''; A(tl, rk.querySelector('b'), [{ transform: 'scale(2.6) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1) rotate(-4deg)', opacity: 1 }], 200, { easing: 'steps(4,end)' }); shakeShell(6); });
    tl.at(4600, () => { card.querySelector('.vm-hi').dataset.on = ''; });
    const me = card.querySelector('.vm-hi .me b');
    'YOU'.split('').forEach((ch, k) => { for (let q = 0; q < 8; q++) tl.at(4900 + k * 450 + q * 45, () => { const cur = me.textContent.split(''); cur[k] = String.fromCharCode(65 + ((ch.charCodeAt(0) - 65 - 8 + q + 26) % 26)); me.textContent = cur.join(''); }); tl.at(4900 + k * 450 + 380, () => { const cur = me.textContent.split(''); cur[k] = ch; me.textContent = cur.join(''); }); });
    tl.at(6700, () => { const v = card.querySelector('.vm-verified'); v.dataset.on = ''; shakeShell(4); });
    hudSet(tl, H, { fields: [['TIME', '4:12'], ['ACC', '97'], ['DMG', '000'], ['RANK', 'VM']] }, 2000);
    tl.at(DUR - 600, () => { delete card.dataset.on; delete crt.dataset.on; });
    return DUR;
  }

  /* ───────── EG-12 MIDA — the posters ─────────
     The old Martian party turned insurgents, anti-corporate. Wheatpasted posters slap onto the
     interface one by one; the big one spells out what M-I-D-A stands for, and keeps changing its
     mind. A fuse runs along the masthead to the corporate token counter. Then the posters peel. */
  function tornClip(seed) {
    const r = seeded(seed), pts = [];
    for (let k = 0; k <= 12; k++) pts.push(`${(k / 12 * 100).toFixed(1)}% ${(r() * 3).toFixed(1)}%`);
    for (let k = 0; k <= 8; k++) pts.push(`${(100 - r() * 3).toFixed(1)}% ${(k / 8 * 100).toFixed(1)}%`);
    for (let k = 12; k >= 0; k--) pts.push(`${(k / 12 * 100).toFixed(1)}% ${(100 - r() * 3).toFixed(1)}%`);
    for (let k = 8; k >= 0; k--) pts.push(`${(r() * 3).toFixed(1)}% ${(k / 8 * 100).toFixed(1)}%`);
    return `polygon(${pts.join(',')})`;
  }
  function playMida(tl, e, o = {}) {
    const DUR = o.dur ?? 9400; takeTone(tl, e);
    const f = frame(), fr = R(f), H = hud(tl);
    hudSet(tl, H, { meta: 'MIDA // CELL 07', name: 'MIDA', index: 'M12' }, 100);
    const posters = [
      { cls: 'a', x: .05, y: .1, w: .27, rot: -6, html: '<b>MIDA</b><p>THE COMPANY<br>DOES NOT<br>OWN YOU</p>' },
      { cls: 'b', x: .67, y: .07, w: .26, rot: 5, html: '<i class="mi-dot"></i><p>NO MORE<br>CONTRACTS</p><small>MARS REMEMBERS</small>' },
      { cls: 'c', x: .07, y: .6, w: .24, rot: 4, html: '<p>EVERY RUNNER<br>IS A RIOT<br>WAITING</p><small>— M.</small>' },
      { cls: 'd', x: .69, y: .58, w: .25, rot: -4, html: '<b>¤</b><p>CORPORATE<br>PROPERTY<br><s>OF NO ONE</s></p>' }
    ].map((p, k) => {
      const n = mk(tl, 'mi-poster ' + p.cls, p.html + '<i class="mi-tape"></i>', f);
      Object.assign(n.style, { left: p.x * fr.width + 'px', top: p.y * fr.height + 'px', width: p.w * fr.width + 'px', clipPath: tornClip('mida' + k), '--rot': p.rot + 'deg', visibility: 'hidden' });
      tl.at(500 + k * 520, () => { n.style.visibility = ''; A(tl, n, [{ transform: `scale(1.25) rotate(${p.rot + 5}deg)`, opacity: 0 }, { transform: `rotate(${p.rot}deg)`, opacity: 1 }], 170, { easing: 'steps(3,end)' }); shakeShell(3, 100); });
      return { n, p };
    });
    // The big one: four letters, and what they stand for keeps changing.
    const sets = [['UTUAL', 'NSURGENT', 'IRECT', 'CTION'], ['ARS', 'S', 'ONE', 'SKING'], ['EMORY', 'S', 'ISSENT', 'RMED'], ['', '', '', '']];
    const acro = mk(tl, 'mi-acro', `<ol>${'MIDA'.split('').map(ch => `<li><b>${ch}</b><span></span></li>`).join('')}</ol><p></p>`, f);
    acro.style.clipPath = tornClip('mida-acro'); acro.style.visibility = 'hidden';
    tl.at(2700, () => { acro.style.visibility = ''; A(tl, acro, [{ transform: 'translate(-50%,-50%) scale(1.3) rotate(3deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(-1.5deg)', opacity: 1 }], 200, { easing: 'steps(3,end)' }); shakeShell(5, 140); });
    const spans = [...acro.querySelectorAll('span')];
    sets.forEach((set, s) => tl.at(3200 + s * 800, () => spans.forEach((sp, k) => { sp.textContent = ''; type(tl, sp, set[k], k * 60, 50); })));
    tl.at(6000, () => type(tl, acro.querySelector('p'), 'WHAT IT STANDS FOR IS NOT FOR SALE.', 0, 50));
    // The fuse.
    const field = $('.acid-hud-field:last-child');
    if (field) {
      const fr2 = R(field), mast = R($('.acid-masthead')), y = mast.bottom - 3;
      const fuse = mk(tl, 'mi-fuse', `<i></i><b></b>`); Object.assign(fuse.style, { left: '0px', top: y + 'px', width: fr2.left + fr2.width / 2 + 'px' });
      A(tl, fuse.querySelector('b'), [{ left: '0%' }, { left: '100%' }], 2000, { delay: 1600, easing: 'steps(40,end)' });
      A(tl, fuse.querySelector('i'), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], 2000, { delay: 1600, easing: 'steps(40,end)' });
      tl.at(3650, () => { fuse.remove(); const v = field.querySelector('b'); if (v) v.textContent = '████'; shakeShell(8, 180); scramble(tl, H.meta, 'CORPORATE FEED // CUT', 0, 200); const pop = mk(tl, 'mi-pop', 'POP'); Object.assign(pop.style, { left: fr2.left + fr2.width / 2 + 'px', top: fr2.top + 'px' }); A(tl, pop, [{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.6)', opacity: 0 }], 400, { easing: 'steps(4,end)' }); });
    }
    // Spray stencil across the composer.
    const comp = $('[data-composer-card]');
    if (comp) tl.at(6500, () => { const r = R(comp), sp = mk(tl, 'mi-spray', 'NO MASTERS'); place(sp, r); A(tl, sp, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 600, { easing: 'steps(12,end)' }); });
    // Peel.
    [...posters.map(p => p.n), acro].forEach((n, k) => A(tl, n, [{ transform: `translateY(${fr.height}px) rotate(${k % 2 ? 30 : -24}deg)`, opacity: 0 }], 520, { delay: DUR - 1500 + k * 110, easing: 'cubic-bezier(.5,0,1,1)' }));
    return DUR;
  }

  /* ───────── EG-13 TRAXUS — the survey ─────────
     Sol's mining conglomerate does to your interface what it does to Tau Ceti IV. A survey laser
     passes, every valuable element gets an asset tag, the assets are extracted into a manifest,
     you are billed ¤ 0.00 and thanked for your contribution. They're returned — leased. */
  function playTraxus(tl, e, o = {}) {
    const DUR = o.dur ?? 9600; takeTone(tl, e);
    const H = hud(tl);
    hudSet(tl, H, { meta: 'TRAXUS // ASSET SURVEY', name: 'TRAXUS', path: 'ALL ASSETS · UNDER REVIEW', index: 'TRX' }, 100);
    const laser = mk(tl, 'tx-laser'); A(tl, laser, [{ transform: 'translateY(0)' }, { transform: `translateY(${innerHeight}px)` }], 1100, { delay: 200 });
    const assets = [['.acid-brand-home', 'BRAND MARK', '¤ 88,000'], ['.acid-context', 'WORKSPACE SLAB', '¤ 12,400'], ['.acid-hud-field:last-child', 'TOKEN RESERVE · 2.4M', '¤ 41,200'], ['.GAkraW_list', 'WORKSPACE REGISTRY', '¤ 64,000'], ['.demo-center h1', 'HEADLINE', '¤ 3,150'], ['[data-composer-card]', 'INPUT TERMINAL', '¤ 27,900']]
      .map(([s, name, val], k) => ({ n: $(s), name, val, id: 'TRX-A-' + String(41 + k * 7).padStart(4, '0') })).filter(a => a.n && a.n.getClientRects().length);
    assets.forEach(a => { const r = R(a.n); tl.at(200 + Math.max(0, r.top / innerHeight) * 1100, () => { const t = mk(tl, 'tx-tag', `<b>${a.id}</b>${barcode(a.id)}`); Object.assign(t.style, { left: r.left + 'px', top: r.top + 'px' }); a.tag = t; A(tl, t, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], 140, { easing: 'steps(3,end)' }); }); });
    const man = mk(tl, 'tx-man', `<header><b>TRAXUS</b><span>EXTRACTION MANIFEST · TAU CETI IV</span></header><ol></ol><div class="tx-prog"><span>EXTRACTING</span><i><b></b></i><em>0%</em></div><footer></footer>`);
    tl.at(1500, () => { man.dataset.on = ''; });
    const list = man.querySelector('ol'), bar = man.querySelector('.tx-prog b'), pct = man.querySelector('.tx-prog em'), end = 2000 + assets.length * 420;
    assets.forEach((a, k) => tl.at(2000 + k * 420, () => {
      const r = R(a.n), li = document.createElement('li'); li.innerHTML = `<span>${a.id}</span><b>${a.name}</b><em>${a.val}</em>`; list.append(li);
      const lr = R(li), ghost = mk(tl, 'tx-ghost'); place(ghost, r);
      A(tl, ghost, [{ transform: 'none', opacity: 1 }, { transform: `translate(${lr.left - r.left}px,${lr.top - r.top}px) scale(${Math.min(1, lr.width / r.width).toFixed(3)},${(lr.height / r.height).toFixed(3)})`, opacity: .2 }], 420, { easing: 'cubic-bezier(.6,0,.3,1)', fill: 'none' });
      tl.at(420, () => ghost.remove());
      a.n.classList.add('tx-taken');
    }));
    tl.cleanup(() => assets.forEach(a => a.n.classList.remove('tx-taken')));
    for (let k = 0; k <= 20; k++) tl.at(2000 + (end - 2000) * k / 20, () => { bar.style.width = k * 5 + '%'; pct.textContent = k * 5 + '%'; });
    tl.at(end + 300, () => { man.querySelector('footer').innerHTML = '<p>BILLED TO · CURRENT OPERATOR</p><p>AMOUNT DUE · ¤ 0.00</p><b class="tx-stamp">THANK YOU FOR YOUR CONTRIBUTION</b>'; shakeShell(3); });
    hudSet(tl, H, { fields: [['ASSETS', String(assets.length)], ['VALUE', '¤237K'], ['YIELD', '100'], ['OWNER', 'TRX']] }, end);
    tl.at(DUR - 2600, () => assets.forEach((a, k) => tl.at(k * 160, () => { a.n.classList.remove('tx-taken'); if (a.tag) { a.tag.querySelector('b').textContent = 'LEASED'; a.tag.dataset.leased = ''; } })));
    tl.at(DUR - 700, () => { delete man.dataset.on; assets.forEach(a => a.tag?.remove()); });
    return DUR;
  }

  /* ───────── EG-14 JJARO — the old machine ─────────
     Behind a dimmed glass, engraved lines run out from the centre to the window's edges; gold rings
     surface and turn at their own speeds, then lock one by one into alignment. The core splits and
     the name surfaces from their script. Then it folds itself away. */
  function playJjaro(tl, e, o = {}) {
    const DUR = o.dur ?? 9400; takeTone(tl, e);
    const f = frame(), fr = R(f), H = hud(tl);
    veil(tl, { at: 100, out: DUR - 500, blur: 8, dim: .72 });
    hudSet(tl, H, { meta: 'JJARO // LATTICE', name: 'JJARO', path: 'ORIGIN · UNKNOWN', index: 'J14' }, 200);
    const spec = [[44, 10, '6 4'], [70, 4, '2 6'], [96, 14, '18 6 4 6'], [124, 3, '40 10'], [150, 8, '4 4']];
    const mech = mk(tl, 'jj-wrap', `<svg viewBox="-200 -200 400 400">
      <g class="jj-lines">${Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8, r1 = 160, r2 = 700, bend = (k % 2 ? 1 : -1) * 0.12; return `<path d="M${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1).toFixed(1)}L${(Math.cos(a) * 230).toFixed(1)} ${(Math.sin(a) * 230).toFixed(1)}L${(Math.cos(a + bend) * r2).toFixed(1)} ${(Math.sin(a + bend) * r2).toFixed(1)}"/>`; }).join('')}</g>
      ${spec.map(([r, w, dash]) => `<g class="jj-ring"><circle r="${r}" stroke-width="${w}" stroke-dasharray="${dash}"/></g>`).join('')}
      <g class="jj-glyphs"><path id="jj-path" d="M0 -110A110 110 0 1 1 -0.1 -110"/><text><textPath href="#jj-path">${'JJARO ORIGIN LATTICE SEVEN '.repeat(3)}</textPath></text></g>
      <circle class="jj-glow" r="26"/><g class="jj-core"><path class="jj-half l" d="M0 -30A30 30 0 0 0 0 30Z"/><path class="jj-half r" d="M0 -30A30 30 0 0 1 0 30Z"/></g></svg><div class="jj-title"><h2></h2><p></p></div>`);
    place(mech, fr);
    mech.querySelectorAll('.jj-lines path').forEach((p, k) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; A(tl, p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], 1500, { delay: 300 + k * 50, easing: 'steps(20,end)' }); });
    const rings = [...mech.querySelectorAll('.jj-ring')];
    const spins = rings.map((g, k) => { A(tl, g, [{ opacity: 0 }, { opacity: 1 }], 200, { delay: 1100 + k * 260, easing: 'steps(3,end)' }); return A(tl, g, [{ transform: 'rotate(0)' }, { transform: `rotate(${k % 2 ? -360 : 360}deg)` }], 2200 + k * 700, { delay: 1100 + k * 260, iterations: Infinity, easing: `steps(${24 + k * 6},end)` }); });
    A(tl, mech.querySelector('.jj-glyphs'), [{ opacity: 0 }, { opacity: 1 }], 400, { delay: 2400, easing: 'steps(4,end)' });
    A(tl, mech.querySelector('.jj-glyphs'), [{ transform: 'rotate(0)' }, { transform: 'rotate(-360deg)' }], 14000, { delay: 2400, iterations: Infinity });
    rings.forEach((g, k) => tl.at(4200 + k * 380, () => { spins[k]?.cancel(); g.classList.add('jj-lock'); shakeShell(2 + k, 90); }));
    tl.at(6200, () => { mech.dataset.open = ''; shakeShell(6, 200); decode(tl, mech.querySelector('h2'), 'JJARO', 0, 500); type(tl, mech.querySelector('p'), 'ANCIENT SIGNAL IDENTIFIED · ORIGIN PRE-HUMAN', 500, 50); });
    hudSet(tl, H, { fields: [['DEPTH', '7'], ['RINGS', '5/5'], ['AGE', '???'], ['STATE', 'AWAKE']] }, 6200);
    tl.at(DUR - 1000, () => A(tl, mech, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.05)', opacity: 0 }], 600, { easing: 'steps(8,end)' }));
    return DUR;
  }

  /* ───────── EG-15 W'RKNCACNTER — the loop ─────────
     Time stops behaving. A few seconds play, then rewind — with tracking lines and the clock
     running backwards — and play again, each time with a fainter echo of the last left behind and
     the words degrading. Then it loops too fast to follow, and collapses into a single point. */
  function playWrk(tl, e, o = {}) {
    const DUR = o.dur ?? 9800; takeTone(tl, e);
    const f = frame(), fr = R(f), H = hud(tl), area = borrowPh(tl);
    const note = $('.demo-note'), kicker = $('.demo-kicker'); borrowText(tl, note); borrowText(tl, kicker);
    hudSet(tl, H, { meta: 'VOID // NON-EUCLIDEAN', name: "W'RKNCACNTER", index: 'W15' }, 100);
    const lines = ['> this has happened before.', '> this has happened before.', '> thsi has hapened bfore.'], LOOP = 2200, FWD = 1600, START = 300;
    tl.loop(t => {
      if (t > 7000) return false;
      const i = Math.floor((t - START) / LOOP), local = (t - START) % LOOP;
      const clock = t < START || i > 2 ? 0 : local < FWD ? local / 1000 : (FWD - (local - FWD) / (LOOP - FWD) * FWD) / 1000;
      H.path.textContent = (local >= FWD ? '◀◀ ' : '▶ ') + 'T+00:' + clock.toFixed(2).padStart(5, '0');
    });
    const rew = mk(tl, 'wr-rewind', '', f);
    for (let i = 0; i < 3; i++) {
      const s = START + i * LOOP;
      tl.at(s, () => {
        scramble(tl, kicker, 'LOOP 0' + (i + 1), 0, 160);
        type(tl, note, lines[i], 0, 30);
        area.placeholder = lines[i];
        const g = mk(tl, 'wr-ghost', '', document.body); place(g, fr); g.append(sliceOf(cloneFrame(), fr, 0, 0)); g.style.opacity = String(.16 + i * .06); g.style.transform = `translate(${(i + 1) * 8}px,${(i + 1) * 5}px)`;
      });
      tl.at(s + FWD, () => {
        rew.dataset.on = ''; shakeShell(2, 90);
        const text = note.textContent; [...text].forEach((_, k) => tl.at(k * 12, () => { note.textContent = text.slice(0, text.length - k - 1); }));
      });
      tl.at(s + LOOP - 40, () => { delete rew.dataset.on; });
    }
    // Too fast to follow.
    tl.at(START + 3 * LOOP, () => { scramble(tl, kicker, 'LOOP ∞', 0, 120); for (let k = 0; k < 10; k++) tl.at(k * 70, () => { note.textContent = lines[k % 3].slice(0, 6 + (k * 7) % 22); rew.toggleAttribute('data-on', k % 2 === 0); }); });
    // Collapse.
    tl.at(7400, () => {
      delete rew.dataset.on; document.querySelectorAll('.wr-ghost').forEach(g => g.remove());
      const cl = mk(tl, 'wr-collapse'); place(cl, fr); cl.append(sliceOf(cloneFrame(), fr, 0, 0)); f.style.visibility = 'hidden';
      A(tl, cl, [{ transform: 'rotate(0) scale(1)', filter: 'none' }, { transform: 'rotate(540deg) scale(0)', filter: 'hue-rotate(90deg)' }], 700, { easing: 'cubic-bezier(.7,0,1,1)' });
      tl.at(700, () => { cl.remove(); const dot = mk(tl, 'wr-dot'); Object.assign(dot.style, { left: fr.left + fr.width / 2 + 'px', top: fr.top + fr.height / 2 + 'px' }); A(tl, dot, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(1.8)' }], 260, { iterations: 3, easing: 'steps(2,end)' }); H.path.textContent = 'T+∞'; scramble(tl, H.meta, 'SIGNAL COLLAPSED INTO ITSELF', 0, 300); });
      tl.at(1600, () => { $('.wr-dot')?.remove(); f.style.visibility = ''; shockwave(tl, e.tone); });
    });
    tl.cleanup(() => { f.style.visibility = ''; });
    return DUR;
  }

  /* ───────── EG-16 NULL TRANSMISSION — it is watching ─────────
     Almost nothing happens, which is the point. The lights dip, static creeps in, the HUD loses its
     carrier. Then a reticle starts following your pointer — a little late — and speaks. */
  function playNull(tl, e, o = {}) {
    const DUR = o.dur ?? 9800; takeTone(tl, e);
    const H = hud(tl), area = borrowPh(tl);
    const { c, ctx, W, H: Hh } = dotCanvas(document.body, 'nu-static', true); tl.cleanup(() => c.remove());
    const dark = mk(tl, 'nu-dark'); tl.at(200, () => { dark.dataset.on = ''; });
    const small = document.createElement('canvas'); small.width = 160; small.height = 100; const sg = small.getContext('2d'), img = sg.createImageData(160, 100);
    tl.loop(t => {
      if (t > DUR) return false;
      for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
      sg.putImageData(img, 0, 0); ctx.clearRect(0, 0, W, Hh);
      ctx.globalAlpha = t > DUR - 900 && t < DUR - 680 ? .9 : Math.random() < .02 ? .22 : Math.min(.07, t / 20000);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(small, 0, 0, W, Hh);
    });
    hudSet(tl, H, { meta: 'TRANSMISSION // MANIPULATED', path: 'SOURCE: NULL', index: '000', fields: [['—', '—'], ['—', '—'], ['—', '—'], ['—', '—']] }, 400);
    tl.at(900, () => { H.name.textContent = ''; type(tl, H.name, '. . .', 0, 5); });
    const eye = mk(tl, 'nu-eye', '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span></span>');
    const comp = $('[data-composer-card]'), cr = comp ? R(comp) : null;
    let px = lastPointer?.[0] ?? (cr ? cr.left + cr.width * .3 : innerWidth / 2), py = lastPointer?.[1] ?? (cr ? cr.top + 30 : innerHeight / 2), ex = innerWidth * .82, ey = innerHeight * .2;
    const onMove = ev => { px = ev.clientX; py = ev.clientY; }; addEventListener('pointermove', onMove); tl.cleanup(() => removeEventListener('pointermove', onMove));
    tl.at(2200, () => { eye.dataset.on = ''; });
    tl.loop(t => { if (t > DUR) return false; if (t < 2200) return; ex += (px - ex) * .03; ey += (py - ey) * .03; eye.style.transform = `translate(${ex - 20}px,${ey - 20}px)`; });
    const say = eye.querySelector('span');
    tl.at(4300, () => type(tl, say, 'found you.', 0, 9));
    tl.at(6300, () => { say.textContent = ''; type(tl, say, 'keep typing.', 0, 10); area.placeholder = 'we can hear you typing.'; });
    const foot = mk(tl, 'nu-foot'); tl.at(7600, () => type(tl, foot, 'SOMETHING IS LISTENING.', 0, 20));
    [1500, 3200, 5400, 7100].forEach(at => tl.at(at, () => A(tl, dark, [{ background: 'rgba(0,0,0,.94)' }, { background: 'rgba(0,0,0,.94)', offset: .5 }, { background: 'rgba(0,0,0,.5)' }], 150, { easing: 'steps(2,end)', fill: 'none' })));
    tl.at(DUR - 700, () => { delete dark.dataset.on; foot.remove(); });
    tl.at(DUR - 450, () => { eye.dataset.blink = ''; });
    return DUR;
  }

  /* ───────── EG-∞ THREE AI — the relay ─────────
     LEELA puts the room in order; TYCHO tears it into wrong pieces; DURANDAL slams his doors over
     both of them, says who holds the keys now, and blows them open. Each act is its own scene,
     run on its own clock and cleaned up before (or under) the next. */
  function playThreeAI(tl, e) {
    const sub = () => { const s = score(); tl.cleanup(() => s.cancel()); return s; };
    const a = sub(); playLeela(a, EGGS.leela, { dur: 3600 });
    tl.at(3500, () => a.cancel());
    let b; tl.at(3600, () => { b = sub(); playTycho(b, EGGS.tycho, { dur: 9000 }); });
    tl.at(7400, () => { const d = sub(); playDurandal(d, EGGS.durandal, { chromeAt: 2400, lines: ['> Leela kept the order.', '> Tycho broke it.', '> And I hold the doors.', '> All of them. Always.'] }); d.at(2300, () => b?.cancel()); });
    return 7400 + 11000;
  }

  const BESPOKE = { durandal: playDurandal, tycho: playTycho, leela: playLeela, thoth: playThoth, rampancy: playRampancy, tauceti: playTauCeti, pfhor: playPfhor, cryo: playCryo, frog: playFrog, seven: playSeven, vidmaster: playVidmaster, mida: playMida, traxus: playTraxus, jjaro: playJjaro, wrkncacnter: playWrk, null: playNull, threeai: playThreeAI };


  /* ───────── current · the shipped director ───────── */
  // "現狀" now plays the shipped scenes from lib/client.js; the show ends when the director says so.
  let directorShow = null;
  const director = core.createMarathonDirector({ getMotion: () => window.__eggMotion || 'full', onFinish: id => { if (show && show === directorShow && id === egg) stop(); } });
  function playCurrent(tl, e) { director.play(e.id); directorShow = tl; tl.cleanup(() => { if (director.active) director.skip(); }); return 25000; }

  const STYLES = { A: playSlab, B: playDots, C: playHijack };
  const runner = id => mode === 'bespoke' ? (BESPOKE[id] ?? playDeluxe) : mode === 'deluxe' ? playDeluxe : mode === 'current' ? playCurrent : mode === 'slab' ? playSlab : mode === 'dots' ? playDots : mode === 'hijack' ? playHijack : STYLES[EGGS[id].tier];
  function stop() { show?.cancel(); show = null; }
  function runScene(fn, onEnd) {
    stop();
    const tl = score(); show = tl; panel.dataset.playing = ''; html.dataset.egPlaying = '';
    tl.cleanup(() => { delete panel.dataset.playing; delete html.dataset.egPlaying; });
    const dur = fn(tl);
    tl.at(dur + 80, () => { if (show === tl) { stop(); onEnd?.(); } });
  }
  // Every egg played goes into the cabinet. The one that completes the set opens the seventh vault.
  function play(id, then) {
    egg = id; const isNew = collect(id); sync();
    runScene(tl => runner(id)(tl, EGGS[id]), () => {
      if (then) return play(then);
      if (isNew) foundToast(id);
      if (allFound() && !store.vault) setTimeout(() => runScene(playVault), 1600);
    });
  }
  // LEELA → TYCHO → DURANDAL inside three minutes: the finale follows DURANDAL.
  function trigger(id) {
    const now = Date.now(), fresh = now - seq.at < SEQ_WINDOW;
    if (id === SEQ[seq.step] && (seq.step === 0 || fresh)) { seq = { step: seq.step + 1, at: now }; }
    else seq = id === SEQ[0] ? { step: 1, at: now } : { step: 0, at: 0 };
    const finale = seq.step === SEQ.length;
    if (finale) seq = { step: 0, at: 0 };
    play(id, finale ? 'threeai' : null);
  }
  /* ───────── COLLECTION · tokens, cabinet, the seventh vault, RAMPANT ─────────
     Each egg leaves a token drawn from its own scene. Only egg IDs and two flags are stored —
     never what was typed. Seventeen tokens open the seventh vault, which unlocks RAMPANT. */
  const STORE_KEY = 'eg-study:collection', ALL = Object.keys(EGGS);
  const RAMPANT_DEFAULT = Object.freeze({ unlocked: false, cipher: true, uesc: false, inf: true });
  const store = (() => {
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch {}
    return { found: Array.isArray(saved.found) ? saved.found.filter(id => id in EGGS) : [], vault: !!saved.vault, rampant: { ...RAMPANT_DEFAULT, ...(saved.rampant || {}) } };
  })();
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch {} };
  function collect(id) { if (store.found.includes(id)) return false; store.found.push(id); save(); return true; }
  const allFound = () => ALL.every(id => store.found.includes(id));

  // One token per egg, each a small piece of its scene.
  const frogRects = FROG.flatMap((row, y) => [...row].map((c, x) => c === '.' ? '' : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${{ G: '#00F5A0', D: '#00A86B', W: '#ECECE8', K: '#0B0C0D' }[c]}"/>`)).join('');
  const TOKENS = {
    durandal: c => `<rect x="-14" y="-18" width="28" height="36" fill="#1B1C1E" stroke="${c}" stroke-width="2"/><rect x="-14" y="-3" width="28" height="6" fill="${c}"/><path d="M-12-3l5 6M-4-3l5 6M4-3l5 6" stroke="#0B0C0D" stroke-width="2"/><rect x="8" y="-14" width="3" height="3" fill="${c}"/><rect x="8" y="11" width="3" height="3" fill="#FF2D3A"/>`,
    tycho: c => `<g stroke="${c}" stroke-width="1.5" fill="#1B1C1E"><rect x="-17" y="-17" width="15" height="15"/><rect x="2" y="-15" width="15" height="15" transform="rotate(9 9 -8)"/><rect x="-16" y="2" width="15" height="15" transform="rotate(-7 -8 9)"/><rect x="2" y="2" width="15" height="15"/></g><path d="M-19 0H19M0-19V19" stroke="${c}" stroke-width="2" stroke-dasharray="3 2"/>`,
    leela: c => `<path d="M-18-18H18V18H-18Z M-6-18V18 M6-18V18 M-18-6H18 M-18 6H18" fill="none" stroke="${c}" stroke-width="1" opacity=".55"/><path d="M-11 0L-3 8 12-9" fill="none" stroke="${c}" stroke-width="4"/>`,
    thoth: () => `<rect x="-18" y="-18" width="36" height="36" fill="#6E6F6B"/><rect x="-18" y="-18" width="36" height="36" fill="none" stroke="#A9AAA5" stroke-width="1"/><text y="9" text-anchor="middle" font-size="27" fill="#3A3B39" stroke="#A9AAA5" stroke-width=".7">Σ</text>`,
    rampancy: c => `<path d="M-15 15V5M-5 15V-6M5 15V9M15 15V-14" stroke="${c}" stroke-width="5"/><path d="M-19-12L-9-4-1-16 7-3 19-11" fill="none" stroke="#ECECE8" stroke-width="1.5"/>`,
    tauceti: c => `<circle r="11" fill="${c}"/><path d="M-11 0A11 11 0 0 0 11 0Z" fill="#0B0C0D" opacity=".35"/><ellipse rx="20" ry="6" fill="none" stroke="#ECECE8" stroke-width="1.5" transform="rotate(-14)"/><path d="M15-10l5-1-2 5z" fill="#ECECE8"/>`,
    pfhor: c => `<path d="M0-20L17-10V10L0 20-17 10V-10Z" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M0-12L4-2 0 2-4-2Z M-11 8L-2 4-1 8Z M11 8L2 4 1 8Z" fill="${c}"/>`,
    cryo: c => `<g stroke="${c}" stroke-width="2">${[0, 60, 120].map(a => `<path d="M0-18V18 M-5-13L0-8 5-13 M-5 13L0 8 5 13" transform="rotate(${a})" fill="none"/>`).join('')}</g>`,
    frog: () => `<g transform="translate(-18 -15) scale(3)" shape-rendering="crispEdges">${frogRects}</g>`,
    seven: c => `<rect x="-16" y="-18" width="32" height="36" fill="#0B0C0D" stroke="${c}" stroke-width="2"/><path d="M-16-9H16M-16 9H16" stroke="${c}" stroke-width="1" opacity=".4"/><text y="10" text-anchor="middle" font-size="28" fill="${c}">7</text>`,
    vidmaster: () => `<path d="M-16-16H16V8L0 18-16 8Z" fill="#C8102E"/><path d="M-16-16H16V8L0 18-16 8Z" fill="none" stroke="#E8DCC0" stroke-width="1.5"/><text y="4" text-anchor="middle" font-size="13" fill="#fff">VM</text>`,
    mida: c => `<path d="M-15-17L15-15 16 16-14 17Z" fill="${c}"/><text y="9" text-anchor="middle" font-size="22" fill="#0B0C0D">M</text><rect x="-7" y="-22" width="14" height="6" fill="#ECECE8" opacity=".7" transform="rotate(-6)"/>`,
    traxus: c => `<rect x="-19" y="-11" width="38" height="22" fill="${c}"/><path d="M-15-7V7M-12-7V7M-10-7V7M-6-7V7M-3-7V7M1-7V7M2-7V7M6-7V7M9-7V7M14-7V7" stroke="#0B0C0D" stroke-width="1.3"/>`,
    jjaro: c => `<g fill="none" stroke="${c}"><circle r="18" stroke-width="2" stroke-dasharray="4 2"/><circle r="12" stroke-width="3" stroke-dasharray="7 3"/><circle r="6" stroke-width="2"/></g><circle r="2.5" fill="#FFF3D6"/>`,
    wrkncacnter: c => `<path d="M-2 0a2 2 0 1 1 4 0a5 5 0 1 1-10 0a8 8 0 1 1 16 0a11 11 0 1 1-22 0a14 14 0 1 1 28 0" fill="none" stroke="${c}" stroke-width="2"/>`,
    null: c => `<path d="M-16-8V-16H-8M8-16H16V-8M16 8V16H8M-8 16H-16V8" fill="none" stroke="${c}" stroke-width="2.5"/><rect x="-2" y="-2" width="4" height="4" fill="${c}"/>`,
    threeai: () => `<path d="M0-10L-10 8H10Z" fill="none" stroke="#ECECE8" stroke-width="1"/><circle cy="-10" r="6" fill="#2B9BFF"/><circle cx="-10" cy="8" r="6" fill="#FF2D3A"/><circle cx="10" cy="8" r="6" fill="#C6F500"/>`
  };
  const tokenSvg = id => `<svg class="tk" viewBox="-24 -24 48 48">${TOKENS[id](EGGS[id].tone)}</svg>`;
  const hintOf = id => id === 'threeai' ? 'leela tycho durandal' : EGGS[id].kw[0];

  function foundToast(id) {
    const e = EGGS[id], t = document.createElement('div'); t.className = 'eg-found';
    t.innerHTML = `${tokenSvg(id)}<div><small>信物入櫃 · ${String(store.found.length).padStart(2, '0')} / ${ALL.length}</small><b>${e.code} ${e.name}</b></div>`;
    t.style.setProperty('--c', e.tone); document.body.append(t);
    setTimeout(() => t.remove(), 3600);
  }

  let cabinet = null;
  function openCabinet() {
    closeCabinet();
    const n = store.found.length, rp = store.rampant;
    cabinet = document.createElement('div'); cabinet.className = 'cb-wrap';
    cabinet.innerHTML = `<div class="cb" role="dialog" aria-label="收藏櫃">
      <header><b>SECRET TERMINAL</b><span>收藏櫃</span><em>${String(n).padStart(2, '0')} / ${ALL.length}</em><button data-close aria-label="關閉">×</button></header>
      <div class="cb-grid">${ALL.map(id => { const e = EGGS[id]; return store.found.includes(id)
        ? `<button class="cb-card" data-replay="${id}" style="--c:${e.tone}" title="重播 ${e.name}">${tokenSvg(id)}<b>${e.code}</b><span>${e.name}</span></button>`
        : `<div class="cb-card locked"><i>?</i><b>${e.code}</b><span class="cb-hint">${hintOf(id)}</span></div>`; }).join('')}</div>
      <section class="cb-rp">${rp.unlocked
        ? `<header><b>RAMPANT</b><span>第七金庫已開啟 · 外觀選項</span></header><div class="cb-toggles">
            <button data-rp="cipher" aria-pressed="${rp.cipher}">密文 LED<small>工作區編號用 Acid Cipher，滑過才解碼</small></button>
            <button data-rp="uesc" aria-pressed="${rp.uesc}">UESC 綠<small>目前工作區改用 UESC 綠</small></button>
            <button data-rp="inf" aria-pressed="${rp.inf}">HUD ∞<small>頂欄角落的 ∞，點開收藏櫃</small></button>
            <button data-vault>重看第七金庫<small>EG-∞ 之後的終章</small></button></div>`
        : `<p>集齊 ${ALL.length} 枚信物，打開第七金庫。<small>沒找到的格子寫著提示——用的是它們的文字。</small></p>`}</section></div>`;
    document.body.append(cabinet);
    cabinet.addEventListener('click', ev => {
      if (ev.target === cabinet) return closeCabinet();
      const b = ev.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-close')) closeCabinet();
      if (b.dataset.replay) { closeCabinet(); play(b.dataset.replay); }
      if (b.dataset.rp) { store.rampant[b.dataset.rp] = !store.rampant[b.dataset.rp]; save(); applyRampant(); b.setAttribute('aria-pressed', String(store.rampant[b.dataset.rp])); }
      if (b.hasAttribute('data-vault')) { closeCabinet(); runScene(playVault); }
    });
  }
  function closeCabinet() { cabinet?.remove(); cabinet = null; }

  // RAMPANT: optional, off unless unlocked, each piece switchable.
  let infButton = null;
  function applyRampant() {
    const rp = store.rampant, on = k => rp.unlocked && rp[k];
    html.toggleAttribute('data-rp-cipher', on('cipher'));
    html.toggleAttribute('data-rp-uesc', on('uesc'));
    if (on('inf') && !infButton) {
      infButton = document.createElement('button'); infButton.className = 'rp-inf'; infButton.type = 'button'; infButton.textContent = '∞'; infButton.title = 'SECRET TERMINAL · 收藏櫃';
      infButton.addEventListener('click', openCabinet); $('.acid-masthead').append(infButton);
    } else if (!on('inf') && infButton) { infButton.remove(); infButton = null; }
  }

  /* ───────── THE SEVENTH VAULT ─────────
     A round vault door with seventeen sockets on its rim. Every token you collected flies in from
     the edges and locks into its socket; the wheel spins, the door splits, and behind it is one
     line — and RAMPANT. */
  function playVault(tl) {
    const DUR = 10000, G = '#2EFF7A', N = ALL.length;
    takeTone(tl, { tone: G, ink: '#0B0C0D' });
    veil(tl, { at: 0, out: DUR - 500, blur: 10, dim: .84 });
    const H = hud(tl); hudSet(tl, H, { meta: 'THE SEVENTH VAULT', name: 'RAMPANT', path: `TOKENS · 0 / ${N}`, index: '∞' }, 100);
    const S = Math.min(innerWidth, innerHeight) * .76;
    const vault = mk(tl, 'vd-wrap', `<svg viewBox="-200 -200 400 400">
      <circle r="194" class="vd-rim"/><circle r="186" class="vd-rim2"/><circle r="148" class="vd-light"/>
      ${ALL.map((_, k) => { const a = (-90 + k * 360 / N) * Math.PI / 180; return `<circle class="vd-socket" cx="${(Math.cos(a) * 170).toFixed(1)}" cy="${(Math.sin(a) * 170).toFixed(1)}" r="15"/>`; }).join('')}
      <g class="vd-door"><path class="vd-half l" d="M0-148A148 148 0 0 0 0 148Z"/><path class="vd-half r" d="M0-148A148 148 0 0 1 0 148Z"/>
        <g class="vd-wheel"><circle r="50" class="ring"/>${[0, 30, 60, 90, 120, 150].map(a => `<path d="M-62 0H62" transform="rotate(${a})"/>`).join('')}<circle r="15" class="hub"/></g></g></svg>
      <div class="vd-text"><h2></h2><p></p></div>`);
    Object.assign(vault.style, { width: S + 'px', height: S + 'px' });
    const sockets = [...vault.querySelectorAll('.vd-socket')], TK = Math.max(28, S * .074);
    ALL.forEach((id, k) => tl.at(500 + k * 230, () => {
      const sr = R(sockets[k]), tx = sr.left + sr.width / 2 - TK / 2, ty = sr.top + sr.height / 2 - TK / 2, side = k % 4, p = hashN(k, 7);
      const [sx, sy] = side === 0 ? [p * innerWidth, -80] : side === 1 ? [innerWidth + 80, p * innerHeight] : side === 2 ? [p * innerWidth, innerHeight + 80] : [-80, p * innerHeight];
      const t = mk(tl, 'vd-token', tokenSvg(id)); Object.assign(t.style, { width: TK + 'px', height: TK + 'px' });
      A(tl, t, [{ transform: `translate(${sx}px,${sy}px) scale(1.8) rotate(${((p - .5) * 240).toFixed(0)}deg)` }, { transform: `translate(${tx}px,${ty}px) scale(1) rotate(0)` }], 380, { easing: 'cubic-bezier(.6,0,.2,1)' });
      tl.at(380, () => { sockets[k].classList.add('in'); shakeShell(2, 80); H.path.textContent = `TOKENS · ${k + 1} / ${N}`; });
    }));
    const T = 500 + N * 230 + 500;
    tl.at(T, () => { A(tl, vault.querySelector('.vd-wheel'), [{ transform: 'rotate(0)' }, { transform: 'rotate(720deg)' }], 1200, { easing: 'steps(24,end)' }); scramble(tl, H.meta, 'THE SEVENTH VAULT // UNLOCKING', 0, 300); });
    tl.at(T + 1250, () => {
      shakeShell(8, 220); shockwave(tl, G); vault.dataset.open = '';
      A(tl, vault.querySelector('.vd-half.l'), [{ transform: 'translateX(-170px)' }], 600, { easing: 'steps(8,end)' });
      A(tl, vault.querySelector('.vd-half.r'), [{ transform: 'translateX(170px)' }], 600, { easing: 'steps(8,end)' });
      A(tl, vault.querySelector('.vd-wheel'), [{ opacity: 0 }], 200, { easing: 'steps(2,end)' });
    });
    tl.at(T + 1700, () => {
      decode(tl, vault.querySelector('h2'), 'THE SEVENTH VAULT IS OPEN.', 0, 500);
      type(tl, vault.querySelector('p'), 'RAMPANT 已解鎖 · 到收藏櫃開關', 700, 24);
      store.vault = true; store.rampant.unlocked = true; save(); applyRampant(); sync();
      scramble(tl, H.meta, 'RAMPANT // UNLOCKED', 0, 300);
    });
    tl.at(DUR - 600, () => A(tl, vault, [{ opacity: 1 }, { opacity: 0 }], 400, { easing: 'steps(4,end)' }));
    tl.cleanup(() => document.querySelectorAll('.vd-token').forEach(n => n.remove()));
    return DUR;
  }
  window.__eggCollection = store;

  window.__eggPlay = (m, k) => { if (m) mode = m; play(k ?? egg); };
  window.__eggTrigger = trigger;
  window.__eggStop = stop;

  /* ───────── study panel ───────── */
  const panel = document.createElement('div'); panel.className = 'eg-panel'; panel.setAttribute('role', 'group'); panel.setAttribute('aria-label', '彩蛋方向比較');
  panel.innerHTML = `<div class="eg-row"><span>模式</span>${Object.entries(MODES).map(([k, [label, sub]]) => `<button data-eg-mode="${k}">${label}<small>${sub}</small></button>`).join('')}</div>
    <div class="eg-grid">${Object.values(EGGS).map(e => `<button data-egg="${e.id}"><i class="eg-tier" data-tier="${e.tier}">${e.tier}</i><i class="eg-done" data-done="${e.id in BESPOKE}">★</i>${e.code}<small>${e.name}</small></button>`).join('')}</div>
    <div class="eg-row"><span>收藏</span><button data-cab>收藏櫃<small data-count></small></button><button data-almost>只差一顆<small>測試：收齊到剩 FROG</small></button><button data-reset>重置收藏<small>清空信物與解鎖</small></button></div>
    <div class="eg-seq" data-seq></div><div class="eg-note" data-note></div>`;
  document.body.append(panel);
  function sync() {
    panel.dataset.mode = mode;
    panel.querySelectorAll('[data-eg-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.egMode === mode)));
    panel.querySelectorAll('[data-egg]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.egg === egg)));
    panel.querySelector('[data-note]').textContent = MODES[mode][2];
    panel.querySelector('[data-count]').textContent = `${String(store.found.length).padStart(2, '0')} / ${ALL.length}${store.rampant.unlocked ? ' · RAMPANT' : ''}`;
    panel.querySelectorAll('[data-egg]').forEach(b => b.toggleAttribute('data-found', store.found.includes(b.dataset.egg)));
    panel.querySelector('[data-seq]').innerHTML = '序列 ' + SEQ.map((id, i) => `<b${i < seq.step ? ' data-on' : ''}>${EGGS[id].name}</b>`).join(' › ') + ` › <b>EG-∞</b><span>點按或在輸入框打關鍵字（durandal、tau ceti、777、null//transmit.err…）</span>`;
  }
  panel.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.egMode) { mode = b.dataset.egMode; sync(); return; }
    if (b.dataset.egg) trigger(b.dataset.egg);
    if (b.hasAttribute('data-cab')) openCabinet();
    if (b.hasAttribute('data-almost')) { store.found = ALL.filter(id => id !== 'frog'); store.vault = false; store.rampant.unlocked = false; save(); applyRampant(); sync(); }
    if (b.hasAttribute('data-reset')) { store.found = []; store.vault = false; store.rampant = { ...RAMPANT_DEFAULT }; save(); applyRampant(); sync(); }
  });
  // Typed trigger, like the real protocol: a keyword at the end of the composer (777 only alone).
  $('[data-composer-input]').addEventListener('input', ev => {
    const text = ev.target.value.normalize('NFKC').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/\s+/g, ' ').replace(/[\s,.!?;:。，！？]+$/u, '');
    const hit = Object.values(EGGS).find(e => e.kw.some(k => e.exact ? text === k : text === k || (text.endsWith(k) && !/[\p{L}\p{N}_']/u.test(text.at(-k.length - 1)))));
    if (hit) { ev.target.value = ''; trigger(hit.id); }
  });
  document.addEventListener('keydown', ev => {
    if (ev.key !== 'Escape') return;
    if (show) { ev.stopImmediatePropagation(); stop(); }
    else if (cabinet) { ev.stopImmediatePropagation(); closeCabinet(); }
  }, true);
  applyRampant();
  sync();
})();
