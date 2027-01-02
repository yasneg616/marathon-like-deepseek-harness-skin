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

test('ink on a lime key stays dark in PAPER, where the chrome ink flips to light', () => {
  const read = name => fs.readFileSync(path.join(root, 'src', name), 'utf8');
  assert.match(source, /--mk-ink:var\(--mf-ink\)/);
  assert.match(source, /--mk-ink:var\(--pp-ink\)/);
  for (const [name, text] of [['buttons.css', source], ['chrome.css', read('chrome.css')]]) for (const line of text.split('\n'))
    if (/background:var\(--(?:mf-send|mk-lime)\)/.test(line)) assert.doesNotMatch(line, /[^-]color:var\(--mf-ink\)/, `${name}: ${line.slice(0, 120)}`);
});

test('an underlined tab strip keeps the host label colours; only a filled strip gets ink on paper', () => {
  const chosen = source.split('\n').find(line => line.includes('[aria-selected=true]{color:var(--mf-ink)'));
  const face = source.split('\n').find(line => line.includes('>[class*="_indicator"]{border:0'));
  for (const rule of [chosen, face]) assert.ok(rule.includes('[class*="_tabs"]:not([class*="_tabs "][class$="_tabs"],[class*="_pageTabList"])'), rule);
});

test('delete, uninstall and discard stay red, at rest and under the pointer', () => {
  const danger = '[class*="_outline"]:is([class*="_danger"],[class*="_deleteAction"],[class*="_discard"])';
  const rest = source.indexOf(danger + ':not(:disabled){'), hover = source.indexOf(danger + ':hover:not(:disabled){');
  assert.ok(rest > source.indexOf('[class*="_outline"]{background:transparent}'), 'after the plain outline key');
  assert.ok(hover > source.indexOf('[class*="_ghost"]):hover:not(:disabled){'), 'after the plain hover');
  assert.match(source.slice(rest, rest + 260), /color:var\(--dsw-alias-state-error-primary\)\}/);
  assert.match(source.slice(hover, hover + 260), /background:var\(--dsw-alias-state-error-primary\)!important/);
});
