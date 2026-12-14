const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src', 'buttons.css'), 'utf8');
const bundle = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');
const css = JSON.parse(bundle.match(/const CSS = ("(?:[^"\\]|\\.)*")/)?.[1] ?? '""');

test('every host key is re-cut and ships in the bundle', () => {
  assert.ok(css.includes(source.trim().slice(-120)), 'buttons.css is part of the built CSS');
  for (const rule of [
    'button:is([class*="_button"][class*="_md"],[class*="_button"][class*="_sm"]){border-radius:0!important',
    '[class*="_primary"]{border:0!important;background:var(--mk-lime)!important',
    'button[role=switch][class*="_switch"][aria-checked=true]{border-color:var(--mk-lime)',
    'label[class*="_checkbox"] [class*="_control"] input:is(:checked,:indeterminate)',
    '>[class*="_indicator"]{border:0!important;border-radius:0!important;background:var(--mf-paper)!important'
  ]) assert.ok(source.includes(rule), rule);
});

test('a button is only caught by its name and its size together, and never by a build hash', () => {
  for (const line of source.split('\n').filter(l => l.includes('[class*="_button"]')))
    assert.match(line, /\[class\*="_(md|sm)"\]/, line.slice(0, 100));
  assert.doesNotMatch(source, /\.[_A-Za-z0-9-]+_[a-z][A-Za-z0-9]*[\s{:,.[)>]/);
  assert.ok(source.includes('var(--mf-paper)') && source.includes('var(--mf-ink)'), 'built on the chrome tokens, so PAPER follows');
});
