const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const shell = fs.readFileSync(path.join(root, 'src', 'shell.js'), 'utf8');
const planar = fs.readFileSync(path.join(root, 'src', 'planar.css'), 'utf8');
const bundle = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');

test('the picker number keeps its display font after the motion layer is injected', () => {
  // Hovering a workspace row prepends the `.acid-fx` motion layer as the button's first span. The
  // number used to be styled as `>span:first-of-type`, so that layer stole the selector and the
  // number fell back to the inherited font for the rest of the dialog's life. It carries its own
  // class now, which no injected layer can displace.
  assert.ok(shell.includes("h('span',{className:'acid-workspace-number'},number)"));
  assert.ok(planar.includes('.acid-workspace-option>.acid-workspace-number{font:900 22px var(--acid-display)'));
  assert.ok(!planar.includes('.acid-workspace-option>span:first-of-type'));
  assert.ok(bundle.includes('acid-workspace-number'));
});
