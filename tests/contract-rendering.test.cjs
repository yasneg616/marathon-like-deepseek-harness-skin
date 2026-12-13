const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Exercise the shipped code without publishing internals as part of the plugin API.
const source = fs.readFileSync(path.join(__dirname, '../lib/client.js'), 'utf8')
  .replace("return { inject: ['slots'", "return { HOUSE_WAVES, houseWaveEnergy, dotAt, contractBoard, createFactionGround, GROUND_SCENES, createHouseLine, inject: ['slots'");
function load() {
  let api;
  const world = { Math, window: { __ModuleLoader__: { load: mod => { api = mod.factory(() => ({})); } } } };
  vm.runInNewContext(source, world);
  return { api, world };
}

// The original full-grid loop, including the interior of the council cross-hair.
function reference(energy, cols, rows, wave, radius, band, fade, house, at) {
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const dx = at(x) - wave.x, dy = at(y) - wave.y, d = house.span(dx, dy) - radius;
    let v = 0;
    if (d > -band && d < band * .35) v = house.lit(x, y, 1 - Math.abs(d) / band) * fade;
    if (house.axis && d < 0 && (Math.abs(dx) < 8 || Math.abs(dy) < 8)) v = Math.max(v, .5 * fade);
    const i = y * cols + x;
    if (v > energy[i]) energy[i] = v;
  }
}

test('all seven contract wave fronts match the full scan, including overlapping waves and off-grid centres', () => {
  const { api } = load();
  const waves = [{ x: 6, y: 6 }, { x: 216, y: 146 }, { x: 401.25, y: 492.5 }, { x: -30, y: 580 }, { x: 933, y: -48 }];
  for (const key of [...api.FACTION_ORDER, ...api.FACTION_HIDDEN]) {
    const house = api.HOUSE_WAVES[key];
    for (const [cols, rows] of [[1, 1], [51, 35], [88, 49]]) for (const wave of waves) {
      for (const r of [0, 1, 14, 45, 69, 70, 132, 225.85, 360, 577, 815, 1250, 2000, 2100]) {
        const expected = new Float32Array(cols * rows);
        for (let i = 0; i < expected.length; i += 5) expected[i] = .42;
        const actual = expected.slice(), args = [cols, rows, wave, r, 69, 1 - r / 2000, house];
        reference(expected, ...args, api.dotAt);
        api.houseWaveEnergy(actual, ...args);
        const diff = actual.findIndex((v, i) => v !== expected[i]);
        assert.equal(diff, -1, `${key}, ${cols}×${rows}, ${wave.x},${wave.y}, r=${r}, cell=${diff}`);
      }
    }
  }
});

test('contract waves skip most distance evaluations over a complete send', t => {
  const { api } = load();
  const cols = 138, rows = 78, wave = { x: 960, y: 960 }, energy = new Float32Array(cols * rows);
  let total = 0, full = 0;
  for (const [key, house] of Object.entries(api.HOUSE_WAVES)) {
    const span = house.span;
    let calls = 0;
    house.span = (x, y) => { calls++; return span(x, y); };
    for (let r = 0; r < 2205; r += 15) api.houseWaveEnergy(energy, cols, rows, wave, r, 69, 1 - r / 2000, house);
    const baseline = cols * rows * 147;
    assert.ok(calls > 0 && calls < baseline / 2, `${key}: ${calls} / ${baseline}`);
    total += calls; full += baseline;
  }
  t.diagnostic(`distance evaluations: ${total} / ${full}`);
});

// Deterministic frame/observer probes. No wall-clock timing assertions.
function controls() {
  const { world, api } = load();
  const frames = new Map(), mutations = [], sizes = [], listeners = new Map(), timers = new Set();
  let id = 0, now = 0;
  const events = {
    addEventListener: (type, fn) => listeners.set(type, fn),
    removeEventListener(type, fn) { if (listeners.get(type) === fn) listeners.delete(type); },
  };
  function observer(all) {
    return class {
      nodes = new Set();
      constructor(fn) { this.fire = fn; all.push(this); }
      observe(node) { this.nodes.add(node); }
      unobserve(node) { this.nodes.delete(node); }
      disconnect() { this.nodes.clear(); }
    };
  }
  const attrs = new Map([['data-acid-chrome', 'marathon']]);
  const html = { dataset: {}, getAttribute: k => attrs.get(k) ?? null, hasAttribute: k => attrs.has(k),
    setAttribute: (k, v) => attrs.set(k, v), removeAttribute: k => attrs.delete(k) };
  const canvas = { setTransform() {}, clearRect() {}, fillRect() {} };
  const element = () => ({ dataset: {}, style: {}, setAttribute() {}, append() {}, remove() { this.isConnected = false; },
    getContext: () => canvas, getBoundingClientRect: () => ({ left: 0, top: 0, width: 500, height: 400 }) });
  const document = { ...events, documentElement: html, createElement: element, querySelector: () => null };
  Object.assign(world.window, events);
  Object.assign(world, events, { document, devicePixelRatio: 1, Path2D: class {}, performance: { now: () => now },
    MutationObserver: observer(mutations), ResizeObserver: observer(sizes),
    requestAnimationFrame(fn) { frames.set(++id, fn); return id; }, cancelAnimationFrame: n => frames.delete(n),
    setInterval(fn) { timers.add(fn); return fn; }, clearInterval: fn => timers.delete(fn), clearTimeout() {} });
  function tick(ms = 40) {
    now += ms;
    const pending = [...frames.values()]; frames.clear();
    for (const fn of pending) fn(now);
  }
  return { api, world, document, html, element, events, listeners, frames, mutations, sizes, timers, tick, canvas };
}

test('the board sleeps when settled, wakes on input, selection and resize, and releases the ref', () => {
  const { api, document, html, events, listeners, frames, mutations, sizes, tick } = controls();
  const canvas = { clientWidth: 240, clientHeight: 96, getContext: () => null };
  let selected = false, hover = false;
  const card = { dataset: { faction: 'cyac' }, querySelector: () => canvas, getAttribute: () => String(selected),
    matches: () => hover, toggleAttribute(name, on) { this[name] = on; } };
  const root = { ...events, isConnected: true, querySelector: () => null,
    querySelectorAll: selector => selector === '.acid-contract-card' ? [card] : [canvas] };
  api.contractBoard(root); tick();
  assert.equal(frames.size, 0);
  hover = true; listeners.get('pointerover')(); tick();
  assert.equal(frames.size, 1, 'full motion keeps the texture live');
  hover = false; listeners.get('pointerout')(); tick();
  assert.equal(frames.size, 0);
  const select = () => mutations[0].fire([{ target: card, attributeName: 'aria-selected' }]);
  selected = true; html.dataset.industrialMotion = 'quiet'; select();
  for (let i = 0; i < 16; i++) tick();
  assert.equal(card['data-set'], true); assert.equal(frames.size, 0);
  html.dataset.industrialMotion = 'off'; selected = false; select(); tick();
  mutations[0].fire([{ target: html, oldValue: 'off', attributeName: 'data-industrial-motion' }]);
  assert.equal(card['data-filled'], false); assert.equal(frames.size, 0);
  canvas.clientWidth = 300; sizes[0].fire(); tick(); assert.equal(canvas.width, 300);
  document.hidden = true; listeners.get('focusin')(); assert.equal(frames.size, 0);
  document.hidden = false; listeners.get('visibilitychange')(); assert.equal(frames.size, 1);
  api.contractBoard(null);
  assert.equal(frames.size + listeners.size + sizes[0].nodes.size + mutations[0].nodes.size, 0);
});

test('ground tracks only the current composer, backs off empty queries and sleeps while hidden', () => {
  const { api, document, html, element, listeners, sizes, mutations, timers, tick } = controls();
  let paints = 0, queries = 0, card = { ...element(), isConnected: true };
  const root = { dataset: { phase: 'chat' }, isConnected: true, clientWidth: 500, clientHeight: 400,
    prepend(layer) { layer.isConnected = true; }, querySelector() { queries++; return card; } };
  api.GROUND_SCENES.seki = () => ({ box: true, talk() { paints++; } });
  html.setAttribute('data-acid-faction', 'seki');
  const ground = api.createFactionGround({ findRoot: () => root });
  const size = sizes[0]; size.fire();
  assert.deepEqual(size.nodes, new Set([root, card]));
  card.isConnected = false; card = { ...element(), isConnected: true }; tick();
  assert.deepEqual(size.nodes, new Set([root, card]));
  card.isConnected = false; card = null; queries = 0;
  for (let i = 0; i < 9; i++) tick();
  assert.equal(queries, 2); assert.deepEqual(size.nodes, new Set([root]));
  card = { ...element(), isConnected: true }; tick(); assert.ok(size.nodes.has(card));
  document.hidden = true; const before = paints; tick(); size.fire(); tick(); assert.equal(paints, before);
  document.hidden = false; listeners.get('visibilitychange')(); tick(); assert.ok(paints > before);
  const change = oldValue => mutations[1].fire([{ attributeName: 'data-acid-faction', oldValue }]);
  html.removeAttribute('data-acid-faction'); change('seki'); assert.equal(size.nodes.size, 0);
  html.setAttribute('data-acid-faction', 'seki'); change(null); size.fire(); tick();
  assert.ok(size.nodes.has(card), 'even a still-connected card must be observed again');
  ground.dispose(); assert.equal(size.nodes.size + timers.size + listeners.size, 0);
});

test('the rate meter shares line reads across ticks but invalidates on contract changes', () => {
  const { api, world, html, element, tick, canvas } = controls();
  let reads = 0, line = '#123456';
  world.getComputedStyle = () => ({ getPropertyValue() { reads++; return line; } });
  html.dataset.acidFaction = 'cyac';
  const statusSource = { getSnapshot: () => new Map([['s', { running: true }]]), subscribe: () => () => {} };
  const dots = api.createDotMotion({ getMotion: () => 'full', statusSource });
  dots.attachRate(element());
  for (let i = 0; i < 5; i++) tick(90);
  assert.equal(reads, 1); assert.equal(canvas.fillStyle, line);
  html.dataset.acidFaction = 'traxus'; line = '#654321'; tick(90);
  assert.equal(reads, 2); assert.equal(canvas.fillStyle, line);
  line = '#112233'; tick(540);
  assert.equal(reads, 3); assert.equal(canvas.fillStyle, line);
  dots.dispose();
});

test('the line ignores identical root writes and releases its observers on exit', () => {
  const { api, document, html, element, frames, tick, mutations, timers, listeners } = controls();
  document.createElementNS = element; document.body = element();
  document.createElement = () => ({ ...element(), children: [element(), element(), element()] });
  document.querySelectorAll = () => [];
  const line = api.createHouseLine();
  assert.equal(frames.size, 0);
  const change = oldValue => mutations[0].fire([{ attributeName: 'data-acid-faction', oldValue }]);
  html.setAttribute('data-acid-faction', 'mida'); change(null);
  assert.equal(frames.size, 1);
  for (let i = 0; i < 15; i++) tick();
  change('mida'); assert.equal(frames.size, 0);
  html.removeAttribute('data-acid-faction'); change('mida'); tick(); assert.equal(frames.size, 0);
  line.dispose(); assert.equal(timers.size + listeners.size, 0);
  assert.ok(mutations.every(observer => observer.nodes.size === 0));
});
