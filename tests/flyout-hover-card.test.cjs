const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'src', 'sidebar-next.css'), 'utf8');
const bundle = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');

test('the strips suppress the native workspace hover card', () => {
  // The host hover card is a portal appended to body; its card carries the workspace hover content.
  // Only that portal is hidden, so other hover cards (quotes, previews) still work.
  const rule = 'html[data-acid-sidebar=next] .KGxpjW_portal:has(> .KGxpjW_card .wnFoaW_hoverContent){display:none!important}';
  assert.ok(css.includes(rule), 'the suppression rule exists');
  assert.ok(bundle.includes(rule), 'the built client carries the rule');
});
