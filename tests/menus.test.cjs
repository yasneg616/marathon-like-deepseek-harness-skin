const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src', 'menus.css'), 'utf8');
const bundle = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');
const css = JSON.parse(bundle.match(/const CSS = ("(?:[^"\\]|\\.)*")/)?.[1] ?? '""');

test('menus.css is what the glyph script writes, and it ships in the bundle', () => {
  const before = source;
  execFileSync(process.execPath, [path.join(root, 'tools', 'menu-glyphs.cjs'), root]);
  assert.equal(fs.readFileSync(path.join(root, 'src', 'menus.css'), 'utf8'), before, 'regenerate src/menus.css with tools/menu-glyphs.cjs');
  assert.ok(css.includes(source.trim().slice(-120)));
});

test('every host menu is a graphite sheet in the chrome grey, its entries carry glyphs and invert under the pointer', () => {
  assert.match(source, /:is\(\[class\*="_surface"\]:has\(>\[class\*="_material"\]\),\[data-menu-material\]\)\{--dsw-alias-label-primary:var\(--mn-ink\)/);
  assert.match(source, /--mn-sheet:var\(--mf-panel\);--mn-ink:var\(--mf-text\);--mn-dim:var\(--mf-muted\);--mn-rule:var\(--mf-line-2\)/, 'the same grey as the chrome');
  assert.doesNotMatch(source, /C1FE04|--mn-lime|--mf-send/, 'black, white and grey only');
  assert.match(source, /\[class\*="_itemWrap"\]:nth-child\(8n\+1\)>:is\(\[role=menuitem\]/);
  assert.match(source, /:is\(:hover,:focus-visible,\[data-highlighted\]\):not\(:disabled\):not\(\[aria-disabled=true\]\)\{background:var\(--mn-ink\)!important;color:var\(--mn-sheet\)!important/);
});

test('the model menu is square tiles: settings, the plugin rows beside them, models and levels', () => {
  assert.match(source, /\[data-model-menu\]\[role=menu\]\[class\*="_settingsMenu"\]\{display:grid!important;grid-template-columns:repeat\(3,92px\)/);
  assert.ok(source.includes('[data-model-menu-pane]'), 'plugin rows such as the team switch are tiles too');
  assert.ok(source.includes('[data-model-menu] :is([data-slot],[data-slot-item]){display:contents}'), 'slot wrappers do not break the grid');
  assert.match(source, /aspect-ratio:1/);
  for (const tag of ["content:'TERMINAL'", "content:'LOADOUT'", "content:'CORE'", "content:'OPTION'"]) assert.ok(source.includes(tag), tag);
  assert.match(source, /padding:0 64px 0 10px;overflow:hidden;[^}]*text-overflow:ellipsis/, 'tag text keeps clear of the bar code');
});

test('choosing in the native menu plays the terminal sounds', () => {
  assert.match(bundle, /closest\?\.\('\[data-model-menu\] :is\(\[role=menuitem\],\[role=menuitemradio\]\)'\)/);
});

test('rows of menu-material lists (the composer / and @ menus) print in ink on the paper sheet, never in white', () => {
  const chrome = fs.readFileSync(path.join(root, 'src', 'chrome.css'), 'utf8');
  const rows = chrome.split('\n').filter(line => line.startsWith('html[data-acid-chrome=marathon] [data-menu-material]'));
  assert.ok(rows.length >= 5);
  assert.ok(!rows.some(line => line.includes('color:var(--mf-text)')), 'no white text in menu rows');
  assert.ok(rows.some(line => /\[role=option\]\)\{[^}]*color:var\(--mn-ink,#0B0C0D\)!important/.test(line)));
  assert.ok(rows.some(line => /:is\(:hover,:focus-visible,\[data-highlighted\]\)\{background:var\(--mn-ink,#0B0C0D\)!important;color:var\(--mn-sheet,#ECECE8\)!important/.test(line)));
  assert.match(source, /\[data-menu-material\]\)/, 'a surface marked as menu material is a paper sheet too');
});

test('the plus signs inside a shortcut are type, not menu rules, and stay clear of the sheet print', () => {
  assert.match(source, /\[class\*="_separator"\]:not\(kbd\)\{height:0/);
  assert.doesNotMatch(source, /\[class\*="_separator"\]\{/);
  assert.match(source, /\[class\*="_shortcutKeys"\]\{[^}]*background:var\(--mn-sheet\)/);
});
