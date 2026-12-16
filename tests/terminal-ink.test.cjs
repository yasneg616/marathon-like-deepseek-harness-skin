const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'src', 'skin.css'), 'utf8');
const bundle = fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8');

test('the run-command terminal keeps readable ink in day mode', () => {
  // The host paints the terminal card dark in every mode and colours its text with
  // --dsw-alias-label-primary; day mode makes that token dark ink. The markdown code block already
  // compensates, the terminal card did not.
  const rule = /html\[data-industrial-acid\] \[data-terminal\]\{([^}]+)\}/.exec(css);
  assert.ok(rule, 'the terminal rule exists');
  for (const token of [
    '--dsw-alias-markdown-code-block:#121711',
    '--dsw-alias-label-primary:#f0f0e6',
    '--dsw-alias-label-secondary:#cbd5bf',
    '--dsw-alias-label-tertiary:#a4b397',
  ]) {
    assert.ok(rule[1].includes(token), token);
  }
  assert.ok(bundle.includes('[data-terminal]{--dsw-alias-markdown-code-block:#121711'));
});
