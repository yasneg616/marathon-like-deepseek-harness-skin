const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, 'src', name), 'utf8');
const shell = read('shell.js');
const planar = read('planar.css');
const motion = read('accepted-motion.js');
const sidebar = read('sidebar-next.js');

test('dialogs leave the masthead drag region, so their close key clicks', () => {
  assert.match(planar, /\.acid-dialog\{-webkit-app-region:no-drag\}/);
  assert.ok(planar.includes('-webkit-app-region:drag'), 'the masthead still owns window dragging');
  assert.ok(shell.includes("createPortal(h('dialog',"));
  assert.ok(shell.includes('document.body);'), 'the portal target is the document body');
  assert.ok(shell.includes('acid-dialog-heading'), 'the close key travels with the dialog');
});

test('a settings section switch takes no page mask and no rail press flash', () => {
  assert.ok(motion.includes("const settingsSurfaceSelector='[data-slot=\"settings.header\"],[data-slot=\"settings.section\"],[data-slot=\"settings.general.item\"]';"));
  assert.ok(motion.includes("if(kind==='page'&&settingsStageOpen())return undefined;"));
  assert.ok(motion.includes("if(kind==='press'&&button.closest?.(moduleSelector('.AnXs9G_nav')))return;"));
  assert.ok(motion.includes("event.button===0&&!settingsStageOpen())captureStage();"));
  assert.ok(motion.includes('if(settingsStageOpen()&&pendingStage){pendingStage=undefined;}'));
});

test('the workspace strips retry until the native tree has mounted', () => {
  assert.ok(sidebar.includes("const groupsPresent=node=>!!node&&[...node.querySelectorAll(moduleSelector(':scope > .GAkraW_groupSection'))]"));
  assert.ok(sidebar.includes('if(++attempt>6)return;'));
  assert.ok(sidebar.includes("60*Math.pow(1.7,attempt)"));
  assert.ok(sidebar.includes("root.setAttribute('data-acid-sidebar-ready','')"));
  assert.ok(sidebar.includes("document.documentElement.removeAttribute('data-acid-sidebar-ready')"));
});
