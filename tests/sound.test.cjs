const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');
let api;
vm.runInNewContext(source, { window: { __ModuleLoader__: { load: module => { api = module.factory(() => ({})); } } }, setTimeout, clearTimeout, performance });

// Arrays made inside the sandbox have its own prototype; compare them as plain data.
const plain = value => JSON.parse(JSON.stringify(value));

// A Web Audio stand-in that keeps every node and every start, enough to see what a sound builds.
function fakeAudio() {
  const made = [], started = [];
  const param = value => ({ value, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime(v) { if (!(v > 0)) throw new RangeError('exponential ramp to ' + v); }, setTargetAtTime() {} });
  const node = kind => { const n = { kind, connected: [], connect(to) { n.connected.push(to); return to; }, disconnect() {} }; made.push(n); return n; };
  class Context {
    constructor() { this.currentTime = 1; this.sampleRate = 8000; this.state = 'running'; this.destination = node('destination'); Context.count = (Context.count ?? 0) + 1; }
    createGain() { return Object.assign(node('gain'), { gain: param(1) }); }
    createOscillator() { return Object.assign(node('osc'), { type: 'sine', frequency: param(440), detune: param(0), start: t => started.push(['osc', t]), stop() {} }); }
    createBiquadFilter() { return Object.assign(node('filter'), { type: 'lowpass', Q: param(1), frequency: param(350) }); }
    createWaveShaper() { return Object.assign(node('shaper'), { curve: null }); }
    createBufferSource() { return Object.assign(node('noise'), { buffer: null, loop: false, start: t => started.push(['noise', t]), stop() {} }); }
    createBuffer(ch, length) { const data = new Float32Array(length); return { getChannelData: () => data }; }
    createDynamicsCompressor() { return Object.assign(node('limit'), { threshold: param(0), knee: param(0), ratio: param(1), attack: param(0), release: param(0) }); }
    resume() { return Promise.resolve(); }
    close() { return Promise.resolve(); }
  }
  return { Context, made, started };
}

test('the level setting reads only its three values', () => {
  assert.equal(api.normalizeSound('quiet'), 'quiet');
  assert.equal(api.normalizeSound('off'), 'off');
  for (const bad of [undefined, null, 'loud', 'toString', 3]) assert.equal(api.normalizeSound(bad), 'full');
  assert.ok(api.SOUND_LEVEL.full > api.SOUND_LEVEL.quiet && api.SOUND_LEVEL.quiet > 0 && api.SOUND_LEVEL.off === 0);
});

test('every sound builds a graph that ends at the speakers, through the limiter', () => {
  for (const name of api.SFX_NAMES) {
    const audio = fakeAudio(), bank = api.createSoundBank({ Context: audio.Context });
    assert.equal(bank.play(name, { variation: .4 }), true, name);
    assert.ok(audio.started.length > 0, `${name} starts something`);
    assert.ok(audio.started.every(([, t]) => t >= 1), `${name} never starts in the past`);
    const limit = audio.made.find(n => n.kind === 'limit');
    assert.equal(limit.connected[0].kind, 'destination');
    bank.dispose();
  }
});

test('off opens no audio at all; quiet and full do, once', () => {
  const audio = fakeAudio();
  let level = 'off';
  const bank = api.createSoundBank({ Context: audio.Context, getLevel: () => level });
  assert.equal(bank.play('send'), false);
  assert.equal(bank.bus(), null);
  assert.equal(audio.Context.count ?? 0, 0);
  level = 'quiet';
  assert.equal(bank.play('send'), true);
  assert.equal(bank.play('done'), true);
  assert.equal(audio.Context.count, 1);
  assert.equal(bank.play('send'), false, 'the same cue twice at once plays once');
  assert.equal(bank.play('nope'), false);
  assert.equal(bank.play('toString'), false);
  bank.dispose();
  assert.equal(api.createSoundBank({ Context: undefined }).play('send'), false, 'without Web Audio nothing happens');
});

test('the opening is scored against its own clock: one blip per block of the snake, cues in order', () => {
  const S = api.zoneIntroSet({ name: 'Prototype' }), W = 1282, H = 823, Z = api.ZONE;
  const cues = api.zoneSoundCues(S, W, H), { path } = api.zoneBreak(S, W, H);
  assert.deepEqual(plain(cues.map(c => c[0])), plain([...cues.map(c => c[0])].sort((a, b) => a - b)));
  assert.ok(cues.every(([at, name]) => at >= 0 && at < Z.end && api.SFX_NAMES.includes(name)));
  assert.equal(cues.filter(c => c[1] === 'blip').length, path.length);
  assert.deepEqual(plain(cues.filter(c => c[1] === 'blip').map(c => c[0])), plain(path.map(c => c.on)));
  assert.equal(cues.filter(c => c[1] === 'thud').length, 3, 'three cuts closer in');
  for (const [time, name] of [[Z.title, 'boom'], [Z.map, 'scan'], [Z.solid, 'hum'], [Z.dissolve, 'crumble'], [Z.orange, 'sweep']]) assert.ok(cues.some(c => c[0] === time && c[1] === name), name);
  const hum = cues.find(c => c[1] === 'hum');
  assert.ok(hum[0] + hum[3].dur > Z.breakAt && hum[0] + hum[3].dur < Z.dissolve, 'the hum carries the blue into the snake');
});

test('the agents are heard: a run starting, a run ending, a question waiting', () => {
  const map = entries => new Map(entries);
  assert.deepEqual(plain(api.statusSoundEvents(map([]), map([['a', { running: true }]]))), ['send']);
  assert.deepEqual(plain(api.statusSoundEvents(map([['a', { running: true }]]), map([['a', { running: false }]]))), ['done']);
  assert.deepEqual(plain(api.statusSoundEvents(map([['a', { running: true }]]), map([['a', { running: true, pendingInteraction: {} }]]))), ['alert']);
  assert.deepEqual(plain(api.statusSoundEvents(map([['a', { running: true, pendingInteraction: {} }]]), map([['a', { running: false, pendingInteraction: {} }]]))), [], 'no triad while it still waits');
  assert.deepEqual(plain(api.statusSoundEvents(map([['a', { running: true }]]), map([['a', { running: true }]]))), []);
  assert.deepEqual(plain(api.statusSoundEvents(map([]), map([['a', { running: true }], ['b', { running: true }]]))), ['send'], 'one chirp for many');
  assert.deepEqual(plain(api.statusSoundEvents(undefined, undefined)), []);
  let listener, snapshot = map([['a', { running: false }]]);
  const played = [];
  const stop = api.installStatusSounds({ bank: { play: name => played.push(name) }, statusSource: { getSnapshot: () => snapshot, subscribe: l => { listener = l; return () => { listener = null; }; } } });
  snapshot = map([['a', { running: true }]]); listener();
  snapshot = map([['a', { running: false }]]); listener();
  assert.deepEqual(played, ['send', 'done']);
  stop(); assert.equal(listener, null);
});

test('Marathon green is the standby default, the send key wears it, and old yellow palettes move along', () => {
  assert.equal(api.MARATHON_GREEN, '#C1FE04');
  assert.equal(api.DEFAULT_PALETTES.day.accent, '#C1FE04');
  assert.equal(api.DEFAULT_PALETTES.night.accent, '#C1FE04');
  const css = JSON.parse(source.match(/const CSS = ("(?:[^"\\]|\\.)*")/)?.[1] ?? '""');
  assert.match(css, /--mf-send:#C1FE04/);
  assert.match(css, /html\[data-acid-chrome=marathon\] \.GRgSLq_card \.GRgSLq_primary\{background:var\(--mf-send\)!important/);
});
