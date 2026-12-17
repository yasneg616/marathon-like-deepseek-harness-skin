const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'src', 'menus.css'), 'utf8');
const bundle = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');

test('menu rows that already carry an icon drop the decorative glyph', () => {
  // DSH 0.3 menus put a native SVG icon in each row; the skin's 11px decoration is then a second
  // leading mark, pushing labels and shortcut keys right (a narrow menu wraps "Ctrl + ,").
  assert.ok(css.includes(':not([data-model-menu] *):has(svg):before{content:none!important}'));
  assert.ok(bundle.includes(':has(svg):before{content:none!important}'));
});
