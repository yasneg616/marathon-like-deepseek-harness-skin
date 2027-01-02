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

test('0.4 host layout: plugin pages keep one inset, the settings title spans its bar, the rail list is not clipped', () => {
  const skin = read('skin.css'), rail = read('sidebar-next.css');
  assert.match(skin, /\.V7pFBG_page\{[^}]*--plugin-page-inset:/);
  assert.match(skin, /\.V7pFBG_page:has\(>\.V7pFBG_pageBody\)\{padding-block:0\}/);
  assert.match(skin, /\.AnXs9G_navTitle\{grid-area:auto;white-space:nowrap;/);
  assert.match(rail, /\.GAkraW_listArea\{[^}]*overflow:visible!important/);
});

test('0.4.1-alpha.2 composer: the corner lamp makes way for the expand button, and an empty draft does not offer it', () => {
  const fx = read('accepted-motion.css');
  assert.ok(fx.includes('[data-composer-card]:is([data-composer-expanded],:has([data-draft-over-two-lines]))>.acid-composer-fx .acid-composer-lamp{display:none}'));
  const hero = 'html[data-industrial-acid] [data-phase=hero] [data-composer-card=true][data-composer-expandable]';
  // The host counts lines from the height of the draft itself, so only the scrollport may be padded out.
  assert.ok(planar.includes(hero + ' .GRgSLq_input{min-height:0}'));
  assert.ok(planar.includes(hero + ':not([data-composer-expanded]) [data-input-scroll]{min-height:76px}'));
  assert.ok(planar.indexOf(hero) > planar.indexOf('[data-composer-card=true] .GRgSLq_input{min-height:76px}'), 'older hosts keep the padded draft');
});

test('a session flyout stays open under the native menu of one of its rows', () => {
  const leave = sidebar.slice(sidebar.indexOf('const leave=()=>{'), sidebar.indexOf('const groupOf='));
  assert.match(leave, /if\(document\.querySelector\('\[data-context-menu\]'\)\)\{timers\.current\.close=setTimeout\(settle,200\);return;\}/);
  assert.ok(leave.indexOf('data-context-menu') < leave.indexOf('close();},') || leave.indexOf('data-context-menu') < leave.lastIndexOf('close();'));
});
