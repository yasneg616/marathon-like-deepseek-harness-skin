const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

let api;
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../lib/client.js'), 'utf8'), {
  window: { __ModuleLoader__: { load: mod => { api = mod.factory(() => ({ createElement() {} })); } } }
});

const PITCH = 14, OFFSET = 6;
const at = i => i * PITCH + OFFSET;

// Straight transcription of the original per-frame loop: one hypot per cell over the whole grid.
function reference(cols, rows, wave, r, band, fade) {
  const out = new Float32Array(cols * rows);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const d = Math.hypot(at(x) - wave.x, at(y) - wave.y) - r;
      if (d > -band && d < band * .35) {
        const k = y * cols + x;
        out[k] = Math.max(out[k], (1 - Math.abs(d) / band) * fade);
      }
    }
  }
  return out;
}

function compare(cols, rows, wave, r, band, fade, base) {
  const expected = reference(cols, rows, wave, r, band, fade);
  const actual = new Float32Array(cols * rows);
  actual.fill(base);
  api.dotRingEnergy(actual, cols, rows, wave, r, band, fade);
  let differing = 0;
  for (let k = 0; k < expected.length; k++) {
    const want = Math.max(base, expected[k]);
    if (Math.abs(actual[k] - want) > 1e-6) differing++;
  }
  return differing;
}

test('the annulus scan matches the original hypot loop cell for cell', () => {
  const grids = [[40, 30], [79, 65], [100, 72]];
  const waves = [{ x: 120, y: 810 }, { x: 550, y: 860 }, { x: 700, y: 40 }, { x: -30, y: 900 }];
  let cases = 0;
  for (const [cols, rows] of grids) {
    for (const wave of waves) {
      for (let r = 0; r <= 900; r += 37) {
        const band = 46, fade = .62, base = .31;
        assert.equal(compare(cols, rows, wave, r, band, fade, base), 0,
          `cols=${cols} rows=${rows} wave=${wave.x},${wave.y} r=${r}`);
        cases++;
      }
    }
  }
  assert.ok(cases >= 100, `expected a broad sample, ran ${cases}`);
});

test('cells outside the ring keep their previous energy', () => {
  const cols = 60, rows = 40, band = 46, fade = .5;
  const actual = new Float32Array(cols * rows);
  actual.fill(.4);
  api.dotRingEnergy(actual, cols, rows, { x: 200, y: 500 }, 120, band, fade);
  const expected = reference(cols, rows, { x: 200, y: 500 }, 120, band, fade);
  for (let k = 0; k < expected.length; k++) {
    // Float32Array stores 0.4 approximately, so compare against the stored base, not the literal.
    if (expected[k] === 0) assert.ok(Math.abs(actual[k] - .4) < 1e-6, `cell ${k} should be untouched`);
  }
});

test('a ring that never reaches the grid changes nothing', () => {
  const cols = 30, rows = 20;
  const energy = new Float32Array(cols * rows);
  api.dotRingEnergy(energy, cols, rows, { x: -500, y: -500 }, 0, 46, 1);
  assert.equal(energy.some(value => value !== 0), false);
});
