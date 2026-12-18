const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
function setup() {
  let api;
  const code = fs.readFileSync(path.join(__dirname, '../lib/client.js'), 'utf8')
    .replace("return { inject: ['slots'", "return { hudOps, workspaceSessionCounts, opsWorkspaces, opsRootId, opsSessionTargets, routeOps, inject: ['slots'");
  vm.runInNewContext(code, { document: { hidden: false }, window: { __ModuleLoader__: { load: m => api = m.factory(() => ({})) } } });
  return api;
}
test('OPS navigates straight to a single target, ignoring read, blank, archived and stale rows', () => {
  const api = setup();
  const items = [{ workspaceId: 'A', sessionIds: ['old', 'gone', 'empty', 'archived', 'live', 'live'] }, { workspaceId: 'B', sessionIds: ['other'] }];
  const statuses = new Map([['old', { completionUnread: false }], ['live', { running: true }], ['gone', { running: true }], ['empty', { running: true }], ['archived', { completionUnread: true }], ['other', { running: true }]]);
  const byId = { old: {}, empty: { blank: true }, archived: {}, live: { title: '  Current  ' }, other: {} };
  const [item] = api.opsWorkspaces(items, ['archived']);
  assert.equal(items[0].sessionIds.length, 6, 'the native workspace membership remains untouched');
  const rows = api.opsSessionTargets(item, statuses, byId), events = [];
  assert.equal(rows.length, 1); assert.equal(rows[0].title, 'Current');
  api.routeOps({ motion: () => ({ captureStage: () => events.push('capture') }), openSession: id => events.push(id), pickWorkspace: assert.fail }, item, rows, assert.fail);
  assert.deepEqual(events, ['capture', 'live']);
  statuses.set('old', { completionUnread: true }); statuses.set('live', { running: false }); byId.live.running = true;
  assert.equal(api.opsSessionTargets(item, statuses, byId)[0].id, 'old', 'explicit stopped status beats stale list info');
  statuses.delete('live'); assert.equal(api.opsSessionTargets(item, statuses, byId)[0].id, 'live');
});
test('OPS shows waiting, running and unread together, prioritizes input and rechecks an explicit choice', () => {
  const api = setup();
  const item = { workspaceId: 'A', sessionIds: ['run', 'done', 'ask', 'idle'] };
  const byId = { run: { title: 'Same' }, ask: { title: 'Same' }, done: {}, idle: {} };
  const statuses = new Map([['ask', { pendingInteraction: { kind: 'question' }, running: true }], ['run', { running: true }], ['done', { completionUnread: true }]]);
  const targets = () => api.opsSessionTargets(item, statuses, byId);
  assert.deepEqual(Array.from(targets(), r => [r.id, r.state]), [['ask', 'attention'], ['run', 'working'], ['done', 'done']]);
  const events = [], choose = id => events.push(['picker', id]);
  const props = { openSession: id => events.push(['open', id]), pickWorkspace: assert.fail, sound: id => events.push(['sound', id]), motion: assert.fail };
  api.routeOps(props, item, targets(), choose);
  assert.deepEqual(events, [['sound', 'open'], ['picker', 'A']]);
  statuses.delete('ask');
  api.routeOps(props, item, targets(), choose, 'ask');
  assert.equal(events.length, 2, 'no automatic redirect to the last remaining session');
  api.routeOps(props, item, targets(), choose, 'run');
  assert.deepEqual(events.slice(2), [['picker', null], ['open', 'run']]);
  statuses.set('run', { completionUnread: true });
  assert.deepEqual(Array.from(targets(), r => r.id), ['run', 'done']);
  statuses.clear(); api.routeOps(props, item, targets(), choose, 'run');
  assert.equal(events.length, 4, 'stale choice does not create a blank');
});
test('one running plus one unread opens the picker; multiple unread stay selectable until acknowledged', () => {
  const api = setup();
  const item = { workspaceId: 'A', sessionIds: ['old', 'run', 'old', 'read', 'child', 'side'] };
  const byId = { old: {}, run: {}, read: {}, child: { origin: 'subagent' }, side: { origin: 'side' } };
  const statuses = new Map([['old', { completionUnread: true }], ['run', { running: true, completionUnread: true }], ['read', { completionUnread: false }], ['child', { completionUnread: true }], ['side', { completionUnread: true }]]);
  const rows = () => api.opsSessionTargets(item, statuses, byId), events = [], props = { openSession: id => events.push(id), pickWorkspace: assert.fail };
  const open = id => api.routeOps(props, item, rows(), value => events.push(value), id);
  assert.deepEqual(Array.from(rows(), r => [r.id, r.state, r.unread]), [['run', 'working', true], ['old', 'done', true]]);
  open(); assert.deepEqual(events, ['A']); open('old'); assert.deepEqual(events, ['A', null, 'old']);
  statuses.set('run', { running: false, completionUnread: true }); assert.deepEqual(Array.from(rows(), r => r.id), ['old', 'run']);
  open(); statuses.set('old', { completionUnread: false }); open('old'); assert.equal(events.at(-1), 'A');
  open('run'); assert.deepEqual(events.slice(-2), [null, 'run']); open(); assert.equal(events.at(-1), 'run');
});
test('child-only OPS keeps known parents ahead of unread, never guesses a parent from totals', () => {
  const api = setup();
  const item = { workspaceId: 'A', sessionIds: ['old', 'parent'] }, byId = { old: {}, parent: {}, child: { running: true } };
  const statuses = new Map([['old', { completionUnread: true }]]), projections = { parent: { values: { subagentCatalog: [{ id: 'child' }] } } };
  const targets = () => api.opsSessionTargets(item, statuses, byId, projections, true);
  const events = [], props = { openSession: id => events.push(id), pickWorkspace: id => events.push(id) };
  assert.deepEqual(Array.from(targets(), r => r.state), ['agents', 'done']); api.routeOps(props, item, targets(), () => {}, 'parent');
  statuses.set('child', { running: false }); assert.equal(targets().length, 1);
  api.routeOps(props, item, targets(), assert.fail);
  statuses.set('old', { completionUnread: false }); assert.equal(targets().length, 0);
  api.routeOps(props, item, targets(), assert.fail);
  api.routeOps({ ...props, openSession: null }, item, [{ id: 'old' }, { id: 'parent' }], assert.fail);
  api.routeOps(props, undefined, [], assert.fail);
  assert.deepEqual(events, ['parent', 'old', 'A', 'A']);
});
test('OPS never exposes side conversations, orphaned children, cycles or cross-workspace parents', () => {
  const api = setup();
  const item = { workspaceId: 'A', sessionIds: ['s', 'c', 'c2', 'loop', 'orphan', 'external', 'root'] };
  const child = parentId => ({ origin: 'subagent', parentId, running: true });
  const byId = { root: { title: 'Root' }, s: { origin: 'side', parentId: 'root', running: true }, c: child('root'), c2: child('c'), loop: child('loop'), orphan: child('missing'), external: child('elsewhere'), elsewhere: {} };
  const statuses = new Map([['s', { pendingInteraction: { kind: 'question' } }], ['c', { running: false }]]);
  const rows = () => api.opsSessionTargets(item, statuses, byId);
  assert.deepEqual(Array.from(rows(), r => [r.id, r.state]), [['root', 'agents']]);
  statuses.set('c2', { running: false }); assert.equal(rows().length, 0);
  statuses.set('c', { running: true }); byId.root.archived = true; assert.equal(rows().length, 0);
  assert.equal(api.opsRootId('c', byId), 'root');
  assert.equal(api.opsRootId('root', byId), 'root');
  assert.equal(api.opsRootId('loop', byId), undefined);
});
test('OPS dialog exposes the workspace, selection state, keyboard focus and scrollable compact and long lists', () => {
  const shell = fs.readFileSync(path.join(__dirname, '../src/shell.js'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, '../src/planar.css'), 'utf8');
  const block = shell.slice(shell.indexOf('function BackgroundOps('), shell.indexOf('// 01 COLOR SYSTEM'));
  assert.ok(block.includes("'aria-controls':expanded?'acid-ops-dialog'"));
  assert.ok(block.includes("id:'acid-ops-dialog'") && block.includes("label:`${t('ops.pick')} · ${context}`"));
  assert.ok(block.includes('rows.length<=2') && block.includes("'acid-workspace-option acid-ops-session'"));
  assert.ok(block.includes('onClick:()=>open(target,id)') && block.includes("t('ops.empty')"));
  assert.ok(block.includes("t('ops.unread')") && block.includes("'data-unread':unread"));
  assert.ok(block.includes("t(subagents===1?'ops.subagent':'ops.subagents')") && block.includes('subagentText'));
  assert.ok(css.includes('.acid-ops-session[data-unread] .acid-ops-detail strong::before'));
  assert.match(css, /html\[data-acid-chrome\] \.acid-dialog\.acid-ops-dialog\{overflow:auto/);
  assert.match(css, /\.acid-ops-session:focus-visible\{outline:2px/);
});
test('OPS picker rows count the running subagents behind each session', () => {
  const api = setup();
  const item = { workspaceId: 'A', sessionIds: ['run', 'busy', 'parent'] };
  const byId = { run: {}, busy: {}, parent: {}, c1: { running: true }, c2: { running: false }, c3: { running: true } };
  const statuses = new Map([
    ['run', { running: true }], ['busy', { running: true }], ['c1', { running: true }], ['c2', { running: false }], ['c3', { running: true }]
  ]);
  const projections = {
    run: { values: { subagentCatalog: [{ id: 'c1' }, { id: 'c2' }, { id: 'c3' }] } },
    parent: { values: { subagentCatalog: [{ id: 'c3' }] } }
  };
  const rows = api.opsSessionTargets(item, statuses, byId, projections, true);
  assert.equal(rows.find(row => row.id === 'run').subagents, 2);
  assert.equal(rows.find(row => row.id === 'busy').subagents, 0);
  assert.equal(rows.find(row => row.id === 'parent').subagents, 1);
});
test('OPS labels carry the number of sessions behind their state', () => {
  const api = setup();
  const items = [{ workspaceId: 'A', sessionIds: ['ask', 'r1', 'r2', 'done', 'idle'] }, { workspaceId: 'B', sessionIds: ['b1'] }];
  const statuses = new Map([
    ['ask', { pendingInteraction: { kind: 'question' }, running: true }],
    ['r1', { running: true }], ['r2', { running: true }],
    ['done', { completionUnread: true }], ['b1', { running: true }]
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(api.workspaceSessionCounts(items, statuses))), {
    A: { attention: 1, working: 2, done: 1 },
    B: { attention: 0, working: 1, done: 0 }
  });
  const shell = fs.readFileSync(path.join(__dirname, '../src/shell.js'), 'utf8');
  assert.ok(shell.includes("hudOpLabel(state,faction)+(count?'·'+count:'')"));
  assert.ok(shell.includes('counts:sessionCounts'));
});
