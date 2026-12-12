const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');
let api;
vm.runInNewContext(source, { window: { __ModuleLoader__: { load: module => { api = module.factory(() => ({})); } } }, setTimeout, clearTimeout, performance });
const css = JSON.parse(source.match(/const CSS = ("(?:[^"\\]|\\.)*")/)?.[1] ?? '""');
const faction = fs.readFileSync(path.join(root, 'src', 'faction.css'), 'utf8');

test('six contracts, in the order of the game, each with a mark, a handler and a line in both languages', () => {
  assert.deepEqual([...api.FACTION_ORDER], ['cyac', 'traxus', 'nucal', 'mida', 'arachne', 'seki']);
  for (const key of api.FACTION_ORDER) {
    const f = api.FACTIONS[key];
    assert.match(f.logo, /^M[\d .MLHVCQAZ-]+$/, `${key} mark is a plain path`);
    assert.ok(f.handler && f.name, `${key} has a name and a handler`);
    assert.ok(f.line.zh && f.line.en, `${key} has its line in both languages`);
    assert.ok(f.slogan.zh && f.slogan.en, `${key} has its own headline in both languages`);
    assert.ok(['day', 'night'].includes(f.mode), `${key} fixes its own canvas`);
  }
  assert.deepEqual([...api.FACTION_ORDER.filter(key => api.factionMode(key) === 'day')], ['nucal', 'seki'], 'only the printed factions are day');
});

test('a contract is either one of the six or nothing', () => {
  for (const key of api.FACTION_ORDER) assert.equal(api.normalizeFaction(key), key);
  for (const value of [null, undefined, '', 'custom', 'toString', '__proto__', 'CYAC']) assert.equal(api.normalizeFaction(value), null);
});

test('each contract palette is stable and keeps its text readable on its own canvas', () => {
  for (const key of api.FACTION_ORDER) {
    const palettes = api.factionPalettes(key);
    assert.equal(api.factionPalettes(key), palettes, `${key} palette is memoised`);
    assert.equal(palettes.day, palettes.night, `${key} uses one palette for both slots`);
    const scheme = api.makeScheme(api.factionMode(key), palettes[api.factionMode(key)]);
    assert.ok(scheme.contrast >= 4.5, `${key} text contrast ${scheme.contrast.toFixed(2)}`);
    assert.equal(scheme.adjusted, false, `${key} text needs no correction`);
  }
  assert.equal(api.factionPalettes('custom'), null);
});

test('contract styles ship after PAPER, and every themed rule is keyed on its faction', () => {
  assert.ok(css.indexOf('html[data-acid-chrome=marathon][data-acid-faction=cyac]{') > css.indexOf('html[data-acid-chrome=marathon][data-industrial-mode=day]{'), 'faction.css follows paper.css');
  for (const key of api.FACTION_ORDER) assert.ok(faction.includes(`[data-acid-faction=${key}]`), `${key} has its own rules`);
});

test('a hidden seventh contract: the council, off the board until clearance', () => {
  assert.deepEqual([...api.FACTION_HIDDEN], ['uesc']);
  assert.ok(!api.FACTION_ORDER.includes('uesc'), 'the board of six stays six');
  const f = api.FACTIONS.uesc;
  assert.equal(f.hidden, true);
  assert.equal(api.normalizeFaction('uesc'), 'uesc', 'a stored council contract survives a reload');
  assert.match(f.logo, /^M[\d .MLHVCQAZ-]+$/);
  assert.ok(f.view, 'the wordmark carries its own crop');
  assert.ok(f.slogan.zh && f.slogan.en && f.line.zh && f.line.en);
  assert.equal(api.factionMode('uesc'), 'day');
  assert.equal(api.factionRamp('uesc').length, 10);
  const scheme = api.makeScheme('day', api.factionPalettes('uesc').day);
  assert.ok(scheme.contrast >= 4.5 && scheme.adjusted === false, `uesc contrast ${scheme.contrast.toFixed(2)}`);
  assert.ok(faction.includes('[data-acid-faction=uesc]'), 'the council has its own rules');
});

test('every company lays a line from the workspace to the chat box, wherever the two stand', () => {
  const places = [
    { from: [62, 430], seam: 113, to: [246, 555], top: 478, bottom: 632 }, // the desk
    { from: [113, 325], seam: 113, to: [316, 760], top: 700, bottom: 820 }, // a conversation
    { from: [18, 600], seam: 18, to: [160, 300], top: 240, bottom: 360 }, // a folded rail, upwards
    { from: [62, 500], seam: 113, to: [130, 502], top: 440, bottom: 560 }, // hardly any room
  ];
  for (const key of [...api.FACTION_ORDER, ...api.FACTION_HIDDEN]) for (const place of places) {
    const { run, markup } = api.houseRoute(key, place), [sx, sy] = run[0], [ex] = run.at(-1);
    assert.deepEqual([sx, sy], [...place.from], `${key} starts at the workspace`);
    assert.ok(place.to[0] - ex <= 10 && ex <= place.to[0] + .01, `${key} ends at the box`);
    assert.doesNotMatch(markup, /NaN|undefined|Infinity/, `${key} draws a real path`);
    const { frames } = api.lineKeyframes(run);
    assert.ok(frames.every((f, i) => f.offset >= 0 && f.offset <= 1 && (!i || f.offset >= frames[i - 1].offset)), `${key} travels forwards`);
  }
});

test('a company names the state of a workspace in its own words, and the skin keeps its own', () => {
  for (const state of ['attention', 'working', 'done', 'quiet']) {
    const words = [null, ...api.FACTION_ORDER, ...api.FACTION_HIDDEN].map(key => api.hudOpLabel(state, key));
    assert.equal(new Set(words).size, words.length, `${state}: ${words}`);
  }
  assert.equal(api.hudOpLabel('working', null), 'RUNNING');
});

// A drawing context that accepts anything but a number that is not one.
function drawingApi() {
  const calls = { count: 0 };
  const context = new Proxy({ canvas: { width: 100, height: 100 } }, {
    get: (target, name) => name in target ? target[name] : (...args) => {
      calls.count++;
      for (const value of args) if (typeof value === 'number') assert.ok(Number.isFinite(value), `${String(name)}(${args})`);
      if (name === 'measureText') return { width: String(args[0]).length * 8 };
      if (name === 'getTransform') return { a: 1 };
      if (name === 'createImageData') return { data: new Uint8ClampedArray(args[0] * args[1] * 4) };
      return { addColorStop() {} };
    },
    set: (target, name, value) => { if (typeof value === 'number') assert.ok(Number.isFinite(value), `${String(name)} = ${value}`); target[name] = value; return true; },
  });
  const frames = [], listeners = {}, body = [];
  const element = tag => ({ tag, style: {}, dataset: {}, classList: { add() {} }, setAttribute() {}, append() {}, addEventListener() {}, remove() { body.splice(body.indexOf(this), 1); }, getContext: () => context });
  let exported;
  const world = { window: { __ModuleLoader__: { load: module => { exported = module.factory(() => ({})); } } }, setTimeout: () => 0, clearTimeout() {}, performance };
  vm.createContext(world); vm.runInContext(source, world);
  Object.assign(world, { Path2D: class {}, innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1, getComputedStyle: () => ({ getPropertyValue: () => '' }), document: { createElement: element, documentElement: {}, body: { append: node => body.push(node) } }, requestAnimationFrame: fn => frames.push(fn), cancelAnimationFrame() {}, addEventListener: (name, fn) => { listeners[name] = fn; }, removeEventListener: name => { delete listeners[name]; } });
  let clock = 0;
  return { api: exported, context, calls, listeners, body, run(ms) { for (const end = clock + ms; clock < end && frames.length;) { clock += 16; frames.shift()(clock); } } };
}

test('every company has its own film and its own way to fill a card, drawable at any moment and size', () => {
  const { api: own, context, calls } = drawingApi();
  const keys = [...own.FACTION_ORDER, ...own.FACTION_HIDDEN];
  assert.deepEqual(Object.keys(own.HOUSE_FILMS), keys); assert.deepEqual(Object.keys(own.HOUSE_CARDS), keys);
  for (const key of keys) {
    const set = own.linkSet(key, 'zh');
    for (const [w, h] of [[1280, 800], [640, 900], [2560, 1080]]) for (let t = 0; t <= own.LINK.end; t += 47) { const before = calls.count; own.linkFrame(context, w, h, t, set); assert.ok(calls.count > before); }
    for (const [w, h] of [[300, 96], [920, 84], [480, 38]]) for (let k = 0; k <= 1; k += .05) own.HOUSE_CARDS[key](context, w, h, Math.min(1, k), 900, set);
  }
});

test('signing changes the skin once, behind the closed seal, and leaves nothing on the page', () => {
  for (const how of ['watch', 'escape']) {
    const { api: own, body, listeners, run } = drawingApi(); let swaps = 0;
    own.playFactionLink('seki', { getMotion: () => 'full', onSwap: () => swaps++ });
    assert.equal(body.length, 1); run(400);
    if (how === 'escape') { listeners.keydown({ key: 'Escape', preventDefault() {}, stopPropagation() {} }); run(own.LINK.swap - own.LINK.seal + 80); }
    else { run(own.LINK.swap - 800); assert.equal(swaps, 0, 'not before the seal'); run(500); }
    assert.equal(swaps, 1, how); run(2000);
    assert.equal(swaps, 1); assert.equal(body.length, 0, `${how} leaves the page clean`); assert.ok(!listeners.keydown);
  }
  const { api: own, body } = drawingApi(); let swaps = 0;
  own.playFactionLink('mida', { getMotion: () => 'off', onSwap: () => swaps++ });
  assert.equal(swaps, 1, 'without motion it is immediate'); assert.equal(body.length, 0);
});

