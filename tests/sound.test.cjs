const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');
let api;
vm.runInNewContext(source, { window: { __ModuleLoader__: { load: module => { api = module.factory(() => ({})); } } }, atob, setTimeout, clearTimeout, performance });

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
    createConvolver() { return node('room'); }
    createBufferSource() {
      const source = Object.assign(node('sample'), { buffer: null, loop: false, stop() {} });
      source.start = (t, offset, duration) => { Object.assign(source, { time: t, offset, duration }); started.push(['sample', t]); };
      return source;
    }
    async decodeAudioData(data) {
      this.decodes = (this.decodes ?? 0) + 1;
      this.encoded ??= Buffer.from(data);
      return { duration: 8.35, numberOfChannels: 2 };
    }
    createBuffer(ch, length) {
      const data = Array.from({length: ch}, () => new Float32Array(length));
      return { numberOfChannels: ch, getChannelData: i => data[i] };
    }
    createDynamicsCompressor() { return Object.assign(node('limit'), { threshold: param(0), knee: param(0), ratio: param(1), attack: param(0), release: param(0) }); }
    resume() { return Promise.resolve(); }
    close() { this.state = 'closed'; return Promise.resolve(); }
  }
  return { Context, made, started };
}

test('the level setting reads only its three values', () => {
  assert.equal(api.normalizeSound('quiet'), 'quiet');
  assert.equal(api.normalizeSound('off'), 'off');
  for (const bad of [undefined, null, 'loud', 'toString', 3]) assert.equal(api.normalizeSound(bad), 'full');
  assert.ok(api.SOUND_LEVEL.full > api.SOUND_LEVEL.quiet && api.SOUND_LEVEL.quiet > 0 && api.SOUND_LEVEL.off === 0);
});

test('every sound builds a graph that ends at the speakers, through the limiter', async () => {
  for (const name of api.SFX_NAMES) {
    const audio = fakeAudio(), bank = api.createSoundBank({ Context: audio.Context });
    assert.equal(bank.play(name, { variation: .4 }), true, name);
    await new Promise(setImmediate);
    assert.ok(audio.started.length > 0, `${name} starts something`);
    assert.ok(audio.started.every(([, t]) => t >= 1), `${name} never starts in the past`);
    const limit = audio.made.find(n => n.kind === 'limit');
    assert.equal(limit.connected[0].kind, 'destination');
    bank.dispose();
  }
});

test('interface cuts share a decode, include three choices and leave a gap between cues', async () => {
  const { Context, made } = fakeAudio(), bank = api.createSoundBank({ Context });
  const order = ['tick', 'blip', 'blip', 'blip', 'open', 'back', 'switch', 'lock', 'send', 'alert', 'pick', 'link', 'seal', 'release'];
  order.forEach((name, i) => bank.play(name, { variation: name === 'blip' ? (i - 1) / 2 : .4, throttle: 0 }));
  await new Promise(setImmediate);
  assert.equal(bank.context.decodes, 1);
  assert.ok(bank.context.encoded.equals(fs.readFileSync(path.join(root, 'assets/interface.ogg'))));
  const samples = made.filter(n => n.kind === 'sample');
  assert.equal(samples.length, order.length);
  samples.forEach((s, i) => {
    assert.equal(s.buffer, samples[0].buffer);
    assert.ok(s.duration > 0 && s.offset + s.duration <= 7.6);
    if (i) assert.ok(s.offset - samples[i-1].offset - samples[i-1].duration > .049);
  });
  bank.play('seal', { throttle: 0 });
  assert.equal(made.at(-1).offset, 6.1, 'cached seal starts before the swap returns');
  bank.dispose();
});

test('closing the bank while the interface is decoding cancels the pending cue', async () => {
  const { Context, started } = fakeAudio(), bank = api.createSoundBank({ Context });
  bank.play('open');
  bank.dispose();
  await new Promise(setImmediate);
  assert.deepEqual(started, []);
});

test('the three syllables keep their long-short spacing, shared harmony and separate intro bus', () => {
  const { Context, made } = fakeAudio();
  const bank = api.createSoundBank({ Context });
  bank.play('tick');
  assert.ok(!made.some(n => n.kind === 'room'));
  bank.play('done');
  const voices = () => made.filter(n => n.kind === 'sample' && !n.loop);
  const notes = voices();
  assert.deepEqual(notes.map(n => Math.round((n.time - notes[0].time) * 1000)), [0, 4, 600, 604, 900]);
  assert.equal(notes[1].buffer, notes[3].buffer);
  for (const { buffer } of notes) {
    const pcm = buffer.getChannelData(0);
    assert.ok(pcm.some(x => x > .1) && pcm.some(x => x < -.1));
    assert.ok(pcm.every(x => Number.isFinite(x) && Math.abs(x) <= 1));
  }
  for (const name of api.SFX_NAMES.filter(name => !['signature', 'done', 'entry'].includes(name))) bank.play(name);
  assert.equal(voices().length, notes.length, 'only opening and ending use the voice');
  assert.equal(bank.play('done'), false, 'overlapping goal and run end signals play once');
  const bus = bank.bus();
  bank.play('signature', { bus });
  assert.deepEqual(voices().slice(notes.length).map(n => n.buffer), notes.map(n => n.buffer));
  assert.equal(new Set(voices().map(n => n.buffer)).size, 4);
  const rooms = made.filter(n => n.kind === 'room');
  assert.equal(rooms.length, 2);
  assert.equal(rooms[1].connected[0], bus.node);
  assert.equal(rooms[1].buffer.numberOfChannels, 2);
  bank.dispose();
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

test('a continuous stereo entry follows the three syllables, with an aligned tail on skip', async () => {
  const Z = api.ZONE;
  assert.deepEqual(plain(api.zoneSoundCues()), [[Z.logo, 'logo', .3], [Z.signature, 'signature', 0], [Z.title, 'entry', 0]]);
  assert.ok(Z.signature + 1.2 < Z.title);
  for (const [base, speed] of [[0, 1], [Z.hide - .55, 1.5], [Z.hide, 1.6], [9, 2.4]]) {
    const { Context, made } = fakeAudio(), bank = api.createSoundBank({ Context }), bus = bank.bus();
    const cues = api.zoneSoundCues(base, speed);
    if (base) assert.equal(cues.length, 1);
    const [at, name, variation, options] = cues.at(-1);
    bank.play(name, { at: (at - base) / speed, bus, variation, options });
    await new Promise(setImmediate);
    assert.ok(bank.context.encoded.equals(fs.readFileSync(path.join(root, 'assets/zone-entry.ogg'))));
    assert.equal(bank.context.decodes, 2, 'the opening also primes the menu sounds');
    const track = made.find(n => n.kind === 'sample');
    assert.equal(track.connected[0].connected[0], bus.node);
    const end = track.time - 1.005 + track.buffer.duration - track.offset;
    assert.ok(Math.abs(end - (Z.end - base) / speed) < .001);
    bank.dispose();
  }
});

test('the agents are heard: a run starting, a run ending, a question waiting', () => {
  const map = entries => new Map(entries);
  assert.deepEqual(plain(api.statusSoundEvents(map([]), map([['a', { running: true }]]))), ['send']);
  assert.deepEqual(plain(api.statusSoundEvents(map([['a', { running: true }]]), map([['a', { running: false }]]))), ['done']);
  assert.deepEqual(plain(api.statusSoundEvents(map([['a', { running: true }]]), map([['a', { running: false, completionFailed: true }]]))), ['done'], 'stop also ends a run');
  assert.deepEqual(plain(api.statusSoundEvents(map([['a', { running: true }]]), map([['a', {}]]))), [], 'unknown status is not a stop');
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

test('a completed or cleared goal plays once, without treating pause, loading or removal as termination', () => {
  const install = vm.runInNewContext(fs.readFileSync(path.join(root, 'src/sound.js'), 'utf8') + '\ninstallGoalSounds');
  const played = [];
  let listener, snapshot = {};
  const stop = install({ play: name => played.push(name) }, {
    getSnapshot: () => snapshot,
    subscribe(fn) { listener = fn; return () => { listener = null; }; }
  });
  function change(phase, id = 'a', running = false) {
    const goal = phase === null ? null : { goal: { id, phase } };
    snapshot = { byId: { s: { running } }, projectionsBySession: phase === undefined ? {} : { s: { values: { goal } } } };
    listener();
  }
  change('complete'); change(null); change('active'); change('paused'); change('blocked'); change();
  change('active', 'a', true); change('complete', 'a', true); change('complete');
  assert.deepEqual(played, []);
  change('active'); change('complete'); change('complete'); change(null);
  assert.deepEqual(played, ['done']);
  change('active', 'b'); change(null); change(null);
  assert.deepEqual(played, ['done', 'done']);
  stop();
  assert.equal(listener, null);
});

test('Marathon green is the standby default, the send key wears it, and old yellow palettes move along', () => {
  assert.equal(api.MARATHON_GREEN, '#C1FE04');
  assert.equal(api.DEFAULT_PALETTES.day.accent, '#C1FE04');
  assert.equal(api.DEFAULT_PALETTES.night.accent, '#C1FE04');
  const css = JSON.parse(source.match(/const CSS = ("(?:[^"\\]|\\.)*")/)?.[1] ?? '""');
  assert.match(css, /--mf-send:#C1FE04/);
  assert.match(css, /html\[data-acid-chrome=marathon\] \.GRgSLq_card \.GRgSLq_primary\{background:var\(--mf-send\)!important/);
});
