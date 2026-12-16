const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');
let api;
vm.runInNewContext(source, { window: { __ModuleLoader__: { load: module => { api = module.factory(() => ({})); } } }, Path2D: class { constructor(d) { this.d = d; } }, setTimeout, clearTimeout, performance });
const css = JSON.parse(source.match(/const CSS = ("(?:[^"\\]|\\.)*")/)?.[1] ?? '""');
const at = (h, m) => new Date(2026, 11, 13, h, m);

test('the opening runs card, map, push, colour, break, reveal and ends at eleven seconds', () => {
  const Z = api.ZONE, order = ['logo', 'signature', 'title', 'map', 'push', 'marks', 'jump', 'solid', 'hide', 'breakAt', 'dissolve', 'orange', 'reveal', 'end'];
  for (let i = 1; i < order.length; i++) assert.ok(Z[order[i - 1]] < Z[order[i]], `${order[i - 1]} comes before ${order[i]}`);
  assert.equal(Z.end, 11);
});

test('the DSH logo precedes the contract card and lights a different region on each note', () => {
  const S = api.zoneIntroSet({ faction: 'mida' });
  const text = [], paths = [], clips = [];
  const g = new Proxy({
    fill: path => paths.push(path.d),
    fillText: letter => text.push(letter),
    rect: (x, y) => clips.push([x, y])
  }, { get: (target, key) => target[key] ?? (() => {}) });
  for (const at of [0, .6, .9]) api.zoneIntroFrame(g, 1280, 720, api.ZONE.signature + at, S);
  assert.equal(text.slice(0, 7).join(''), 'HARNESS');
  assert.ok(paths[0].includes(api.zoneIntroSet({}).emblem.paths[0]));
  assert.equal(paths[1].split('M').length - 1, 'DEEPSEEK'.length);
  assert.equal(clips.length, 3);
  assert.equal(new Set(clips.map(pair => pair.join(','))).size, 3);
});

test('the mark tears vertically, stabilizes, then individual letters blink back before blackout', () => {
  const S = api.zoneIntroSet({});
  function exposure(t) {
    const paths = [], strips = [], outlines = [];
    const g = new Proxy({
      fill: path => paths.push(path.d), stroke: path => outlines.push(path.d),
      rect: (x, y, w, h) => strips.push([y, h])
    }, { get: (target, key) => target[key] ?? (() => {}) });
    api.zoneIntroFrame(g, 1280, 720, t, S);
    return { paths, strips, outlines };
  }
  assert.equal(exposure(.14).strips.length, 2);
  assert.equal(exposure(.21).strips[0][0], 65);
  assert.equal(exposure(.29).strips[1][0], 74);
  assert.equal(exposure(.39).strips.length, 1);
  assert.equal(exposure(.43).strips.length, 0);
  assert.notDeepEqual(exposure(2).paths, exposure(2.04).paths);
  assert.deepEqual(exposure(2).paths, exposure(2.07).paths);
  assert.equal(exposure(2.48).paths.length, 0);
  assert.equal(exposure(2.48).outlines.length, 1);
  assert.equal(exposure(2.6).outlines.length, 0);
});

test('a slow desktop first paint cannot consume the glitch or start sound early', () => {
  let skin, frame, now = 0, strips = 0;
  const noop = () => {}, played = [];
  const g = new Proxy({ canvas: {}, rect: () => strips++ }, { get: (target, key) => target[key] ?? noop });
  const canvas = { getContext: () => g, style: {}, addEventListener: noop, setAttribute: noop, remove: noop };
  vm.runInNewContext(source, {
    window: { __ModuleLoader__: { load: module => { skin = module.factory(() => ({})); } } },
    document: { body: { append: noop }, documentElement: { hasAttribute: () => false }, createElement: () => canvas },
    innerWidth: 1280, innerHeight: 720, Path2D: class {}, performance: { now: () => now },
    requestAnimationFrame: fn => { frame = fn; }, cancelAnimationFrame: noop,
    addEventListener: noop, removeEventListener: noop, setTimeout: noop, clearTimeout: noop
  });
  const stop = skin.playZoneIntro({ read: () => ({}), sound: { bus: () => ({ fade: noop }), play: name => played.push(name) } });
  for (const ms of [80, 200, 900, 917, 934, 951]) frame(now = ms);
  assert.deepEqual(played, []);
  frame(now = 968);
  frame(now = 1108);
  assert.deepEqual(played, ['logo', 'signature', 'entry']);
  assert.equal(strips, 2);
  stop();
});

test('each workspace gets its own zone, and the same workspace always gets the same one', () => {
  const a = api.zoneIntroSet({ name: 'Prototype', ordinal: 3, now: at(18, 29) }), b = api.zoneIntroSet({ name: 'Prototype', ordinal: 3, now: at(18, 29) });
  const c = api.zoneIntroSet({ name: 'Signal Notes', ordinal: 5, now: at(9, 5) });
  assert.deepEqual([a.seed, a.coords, a.lines], [b.seed, b.coords, b.lines]);
  assert.notEqual(a.seed, c.seed);
  assert.deepEqual([...api.zoneMap(a, 1280, 720).on], [...api.zoneMap(b, 1280, 720).on]);
  assert.notDeepEqual([...api.zoneMap(a, 1280, 720).on], [...api.zoneMap(c, 1280, 720).on]);
  assert.deepEqual([...a.clock], ['PM', '1829']);
  assert.deepEqual([...c.clock], ['AM', '0905']);
  assert.equal(a.lines[0], 'DSH | LOCAL HARNESS | WS 003');
  assert.equal(api.zoneIntroSet({ name: '  ' }).name, 'HARNESS', 'a missing name still opens a zone');
});

test('the zone is an island: land in the middle, open sides, and the push ends on land', () => {
  for (const name of ['Prototype', 'Signal Notes', 'Design Studio', '设计工作室', 'Ops']) {
    const S = api.zoneIntroSet({ name }), map = api.zoneMap(S, 1280, 720);
    const at = (i, j) => map.on[j * map.cols + i];
    let edge = 0, edgeCells = 0, middle = 0, middleCells = 0;
    for (let j = 0; j < map.rows; j++) for (let i = 0; i < map.cols; i++) {
      if (i === 0 || i === map.cols - 1) { edge += at(i, j); edgeCells++; }
      if (Math.abs(i - map.cols / 2) < map.cols / 6 && Math.abs(j - map.rows / 2) < map.rows / 6) { middle += at(i, j); middleCells++; }
    }
    assert.ok(middle / middleCells > .7, `${name}: the middle is mostly land`);
    assert.ok(edge / edgeCells < .15, `${name}: the left and right edges are open water`);
    assert.equal(at(Math.floor(map.fx / map.cell), Math.floor(map.fy / map.cell)), 1, `${name}: the focus is a filled cell`);
  }
});

test('the break is a snake: three rows, left to right, back from the right, left to right again', () => {
  for (const [W, H] of [[1280, 720], [1282, 823], [1920, 1080], [800, 1200]]) {
    const S = api.zoneIntroSet({ name: `WS ${W}` }), { path, bits, marks } = api.zoneBreak(S, W, H), Z = api.ZONE;
    assert.equal(path.reduce((sum, c) => sum + c.w * c.h, 0), W * H, `${W}x${H}: the path covers the screen exactly`);
    for (const row of [0, 1, 2]) {
      const chunks = path.filter(c => c.row === row);
      assert.ok(chunks.length >= 1 && chunks.length <= 5, `${W}x${H}: row ${row} comes in a few chunks`);
      assert.equal(chunks[0].x, row === 1 ? W - chunks[0].w : 0, `${W}x${H}: row ${row} starts at its own edge`);
      chunks.slice(1).forEach((c, i) => assert.equal(row === 1 ? c.x + c.w : c.x, row === 1 ? chunks[i].x : chunks[i].x + chunks[i].w, `${W}x${H}: row ${row} runs on without gaps`));
      for (const c of chunks.slice(0, -1)) assert.ok(Math.abs(c.w / (H / 6) - Math.round(c.w / (H / 6))) < .02, 'chunks are whole squares of a sixth of the height');
    }
    path.forEach((c, k) => {
      assert.equal(c.k, k);
      if (k) assert.ok(c.on > path[k - 1].on && c.orange > path[k - 1].orange && c.reveal > path[k - 1].reveal, 'one path, in order');
      assert.ok(c.on >= Z.breakAt && c.on < Z.dissolve && c.white < Z.dissolve, 'the snake is done before the crumble');
      assert.ok(c.orange >= Z.orange && c.reveal > c.orange && c.reveal < Z.end - .5, 'the wipe runs ahead of the app');
    });
    assert.ok(path.every((c, k) => !k || c.row >= path[k - 1].row), 'rows go top to bottom');
    assert.equal(bits.reduce((sum, b) => sum + b.w * b.h, 0), W * H, `${W}x${H}: the crumble covers the screen`);
    assert.ok(bits.every(b => b.clear >= Z.dissolve && b.clear < Z.orange), 'the mosaic has crumbled before the orange');
    for (const r of api.zoneTalk(S, W, H)) assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.w <= W + .01 && r.y + r.h <= H + .01 && r.w > 0 && r.h > 0, 'the conversation sits inside the screen');
    for (const m of marks) {
      const under = path.filter(c => m.x < c.x + c.w && c.x < m.x + m.w && m.y < c.y + c.h && c.y < m.y + m.h);
      assert.ok(m.from >= Math.max(...under.map(c => c.reveal)) && m.until > m.from && m.until <= Z.end, 'halftones only on cleared ground, gone by the end');
    }
  }
});

test('the two tones follow the app: green for the HUD and workspaces, black where the conversation is', () => {
  const S = api.zoneIntroSet({ name: 'Prototype', talk: [[113 / 1282, 128 / 823, 1169 / 1282, 695 / 823]] });
  const [r] = api.zoneTalk(S, 1282, 823), q = Math.round(823 / 69) ;
  assert.ok(Math.abs(r.x - 113) <= q && Math.abs(r.y - 128) <= q && Math.abs(r.x + r.w - 1282) <= q && Math.abs(r.y + r.h - 823) <= q, 'snapped to the conversation');
  assert.deepEqual([...api.zoneIntroSet({}).talk[0]], [.155, .12, .845, .88], 'without a reading, the usual place');
  for (const bad of [null, 'x', [[1, 2]], [[NaN, 0, 1, 1]], [[.5, .5, 0, 0]]]) assert.equal(api.zoneIntroSet({ talk: bad }).talk.length, 1);
  assert.deepEqual([...api.zoneIntroSet({ talk: [[-1, .1, 3, .5]] }).talk[0]], [0, .1, 1, .5], 'clamped to the window');
});

test('the three caption buttons take the colour of whatever the intro shows behind them, then the app again', () => {
  const S = api.zoneIntroSet({ name: 'Prototype' }), W = 1282, H = 823, Z = api.ZONE;
  const corner = api.zoneBreak(S, W, H).path.filter(c => c.row === 0).at(-1);
  assert.equal(api.zoneCaptionColor(1, S, W, H), '#000000', 'black under the card and the map');
  assert.equal(api.zoneCaptionColor(6.5, S, W, H), S.colors.field, 'the zone colour once the screen is solid');
  assert.notEqual(api.zoneCaptionColor((corner.orange + corner.reveal) / 2, S, W, H), null, 'covered while the corner is orange');
  assert.equal(api.zoneCaptionColor(corner.reveal + .01, S, W, H), null, 'the app is back in the corner');
  assert.equal(api.zoneCaptionColor(Z.end, S, W, H), null);
});

test('with a contract the card is in the company colours and stays readable on black and on the field', () => {
  for (const key of [...api.FACTION_ORDER, ...api.FACTION_HIDDEN]) {
    const S = api.zoneIntroSet({ name: 'Prototype', faction: key }), { field, ink } = S.colors;
    assert.ok(api.contrast(ink, '#000000') >= 2.5 && api.contrast(ink, field) >= 2.5, `${key}: ${ink} on ${field}`);
    assert.match(S.lines[0], new RegExp(`${api.FACTIONS[key].short.toUpperCase()} CONTRACT`));
    assert.deepEqual([...S.emblem.paths], [api.FACTIONS[key].logo], `${key}: the company's own mark`);
  }
  assert.equal(api.zoneIntroSet({ faction: 'toString' }).faction, null);
  assert.equal(api.zoneIntroSet({ faction: 'mida' }).colors.ink, api.FACTIONS.mida.palette.accent, 'MIDA keeps its acid yellow');
});

test('after eleven seconds a frame leaves the screen clear', () => {
  const calls = [];
  const g = new Proxy({}, { get: (_, key) => key === 'canvas' ? {} : (...args) => calls.push(key), set: () => true });
  api.zoneIntroFrame(g, 1280, 720, 11.2, api.zoneIntroSet({}));
  assert.deepEqual(calls, ['setTransform', 'clearRect']);
});

test('the opening sequence is the zone intro, and the old lime wipe is gone', () => {
  assert.match(source, /ctx\.effect\(\(\)=>playZoneIntro\(\{getMotion,sound:skinSound\}\),`\$\{ID\}: opening sequence`\)/);
  assert.doesNotMatch(css, /\.acid-intro\b/);
  assert.match(css, /\.acid-zone-intro\{position:fixed/);
  assert.match(css, /html\[data-industrial-motion=off\] \.acid-fx,html\[data-industrial-motion=off\] \.acid-zone-intro\{display:none\}/);
});
