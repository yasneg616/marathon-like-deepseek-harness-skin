const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src', 'session-panel.css'), 'utf8');
const bundle = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');
const css = JSON.parse(bundle.match(/const CSS = ("(?:[^"\\]|\\.)*")/)?.[1] ?? '""');

test('the DSH 0.3 session panel is dressed as a field tracker and ships in the bundle', () => {
  assert.ok(css.includes(source.trim().slice(-120)), 'session-panel.css is part of the built CSS');
  for (const rule of [
    "html[data-acid-chrome=marathon] [data-session-panel]{",
    "html[data-acid-chrome=marathon] [data-session-panel]:before{content:'SESSION LOG' / '';position:sticky",
    'counter(acid-sp,decimal-leading-zero)', 'counter(acid-sp-row,decimal-leading-zero)',
    '[class*="_statusSlot"]:has([data-activity-icon=done]):before', 'html[data-acid-chrome=marathon] div:has(>[data-session-panel-details])',
    '[data-activity-badge]{',
    '[data-session-panel-toggle][aria-expanded=true]'
  ]) assert.ok(source.includes(rule), rule);
  assert.match(source, /html\[data-acid-chrome=marathon\]\[data-industrial-motion=off\] \[data-session-panel\]\[data-session-panel-motion\]\{animation:none\}/);
});

test('it leans on data attributes and stable local names only, never a build hash', () => {
  assert.doesNotMatch(source, /\.[_A-Za-z0-9-]+_[a-z][A-Za-z0-9]*[\s{:,.[)>]/, 'no CSS-module class selectors');
  assert.ok(source.includes('[class*="_head"]') && source.includes('[data-session-panel-row=fold]'));
  assert.ok(source.includes('var(--mf-ws)') && source.includes('var(--mf-ground)') && source.includes('var(--mf-paper)'), 'built on the chrome tokens, so PAPER and contracts follow');
});

test('a signed contract cuts its house layer away over the open panel', () => {
  assert.match(source, /html\[data-acid-clear\] :is\(\.acid-house,\.acid-line\)\{[^}]*mask-composite:exclude/);
  assert.match(bundle, /ctx\.effect\(\(\)=>installHouseClearance\(\),`\$\{ID\}: contract layer clears the session panel`\)/);
  let api;
  const vm = require('node:vm');
  vm.runInNewContext(bundle, { window: { __ModuleLoader__: { load: module => { api = module.factory(() => ({})); } } }, setTimeout, clearTimeout, performance });
  assert.equal(typeof api.installHouseClearance(), 'function', 'without a page it does nothing and hands back a no-op');
});

test('numbers and icons use a mark colour that the day sheet darkens and a lit row inverts', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'src', 'session-panel.css'), 'utf8');
  assert.doesNotMatch(css, /[;{]color:var\(--sp-acc\)/);
  assert.match(css, /\[data-industrial-mode=day\] \[data-session-panel\]\{--sp-mark:color-mix\(in oklab,var\(--sp-acc\) 40%,var\(--pp-ink\)\)\}/);
  assert.equal(css.match(/--sp-acc:var\(--mf-ink\);--sp-mark:var\(--mf-ink\)/g).length, 2);
});
