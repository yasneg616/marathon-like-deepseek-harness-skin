const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, 'src', name), 'utf8');
const model = read('model-controls.js');
const css = read('model-controls.css');
const client = read('client.js');
const bundle = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');

test('the model list groups by provider and keeps a stable hue stripe', () => {
  assert.ok(model.includes('function providerHue(value)'));
  assert.ok(model.includes("const currentKey = [state.current?.provider, state.current?.model].join('\\u0000');"));
  assert.ok(model.includes("const listMode = globalThis.document?.documentElement?.dataset?.acidModelList === 'flat' ? 'flat' : 'clustered';"));
  assert.ok(model.includes("const stripeMode = globalThis.document?.documentElement?.dataset?.acidProviderStripe ?? 'auto';"));
  assert.ok(model.includes("if (listMode === 'flat') return 0;"));
  assert.ok(model.includes("style: { '--acid-model-provider-color': stripeColor(group) },"));
  assert.ok(css.includes('.acid-model-option{border-left-color:var(--acid-model-provider-color,transparent)}'));
  assert.ok(css.includes('border-left:3px solid var(--acid-model-provider-color,transparent);border-top:1px solid rgba(255,255,255,.07)'));
});

test('the ordering is a saved preference with two settings rows', () => {
  assert.ok(client.includes('const MODEL_LIST_PREF = `${ID}:model-list`;'));
  assert.ok(client.includes('const PROVIDER_STRIPE_PREF = `${ID}:provider-stripe`;'));
  assert.ok(client.includes("preferences.modelList = localStorage.getItem(MODEL_LIST_PREF) === 'flat' ? 'flat' : 'clustered'"));
  assert.ok(client.includes("document.documentElement.setAttribute('data-acid-model-list', preferences.modelList);"));
  assert.ok(client.includes("data-acid-provider-stripe"));
  assert.ok(client.includes('modelList: next.modelList'));
  assert.ok(client.includes("localStorage.setItem(MODEL_LIST_PREF, preferences.modelList)"));
  assert.ok(client.includes('`${prefix}-model-list`'));
  assert.ok(client.includes('`${prefix}-provider-stripe`'));
  // The built client carries the feature too.
  assert.ok(bundle.includes('--acid-model-provider-color'));
});
