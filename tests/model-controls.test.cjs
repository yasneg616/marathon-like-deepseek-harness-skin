const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
let api;
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../lib/client.js'), 'utf8'), {
  window: { __ModuleLoader__: { load: mod => { api = mod.factory(() => ({ createElement: (type, props) => ({type, props}) })); } } }
});
const normalize = value => JSON.parse(JSON.stringify(value));
const base = () => ({ current:{provider:'p',model:'m'}, groups:[{id:'p',name:'Provider',models:[{id:'m',name:'Model',reasoning:{defaultEffort:'high',efforts:[{id:'high',name:'High'},{id:'max',name:'Max'}]}}]}], pending:null });

test('advertised ids and provider default determine the slider; no extra tiers are invented', () => {
  const state=base(), view=api.modelControlSnapshot(state);
  assert.deepEqual(normalize(view.levels),[{id:'high',name:'High'},{id:'max',name:'Max'}]);
  assert.equal(view.index,0);assert.equal(view.max,false);
  state.current.reasoningEffort='max';const max=api.modelControlSnapshot(state);
  assert.equal(max.index,1);assert.equal(max.max,true);
  assert.deepEqual(normalize(api.effortSelection(state.current,max.levels[0])),{provider:'p',model:'m',reasoningEffort:'high'});
});
test('provider default is omitted on the wire and a model without reasoning has no slider', () => {
  const state=base();delete state.groups[0].models[0].reasoning.defaultEffort;
  const view=api.modelControlSnapshot(state);
  assert.equal(view.index,0);assert.equal(view.levels[0].id,undefined);
  assert.deepEqual(normalize(api.effortSelection(state.current,view.levels[0])),{provider:'p',model:'m'});
  delete state.groups[0].models[0].reasoning;
  assert.equal(api.modelControlSnapshot(state).levels.length,0);
});
test('unavailable providers and stale efforts retain durable values without silently changing them', () => {
  const state=base();state.current.reasoningEffort='legacy';
  assert.equal(api.modelControlSnapshot(state).index,-1);
  assert.equal(state.current.reasoningEffort,'legacy');
  state.groups=[];state.retainedEffort='Legacy';const view=api.modelControlSnapshot(state);
  assert.equal(view.effortLabel,'Legacy');assert.equal(view.levels.length,0);
  assert.equal(api.effortSelection(null,{id:'max'}),undefined);
});
test('popover remains within the usable viewport on a narrow, short window', () => {
  const position=api.modelPopoverPlacement({top:400,bottom:432,right:306},{height:480},{width:320,height:600},136);
  assert.equal(position.width,296);assert.ok(position.left>=12);assert.ok(position.left+position.width<=308);
  assert.ok(position.top>=136);assert.ok(position.top+position.maxHeight<=600);
});
test('the model slot declares the options child slot so plugin rows keep an outlet', () => {
  // The host only hands a component its renderSlot when the registration declares that child
  // slot. Without the declaration, plugins bound to conversation.input.model.options (the
  // agent-team switch, for instance) register successfully but never render.
  const registered = [];
  const scope = { slots: {
    inject: (_name, factory) => factory(),
    register: (options, Component) => { registered.push({ options, Component }); return () => {}; }
  } };
  api.installModelControls({ inject: (_deps, factory) => factory(scope) }, () => ({}));
  assert.equal(registered.length, 1);
  assert.equal(registered[0].options.name, 'conversation.input.model');
  assert.deepEqual(normalize(registered[0].options.children), { 'conversation.input.model.options': { kind: 'list', scope: 'session' } });
});

test('the model slot registers without unused remote services and still gates subagent actions', async () => {
  const calls = [], registered = [];
  const directory = { store: {}, load: async () => calls.push('load'), select: async choice => calls.push(choice) };
  const services = { modelDirectories: { directoryFor: () => directory }, sessions: {}, slots: {
    inject: (_name, build) => build(), register: options => registered.push(options)
  } };
  api.installModelControls({ inject(deps, factory) {
    if (deps.every(name => Object.hasOwn(services, name))) factory(services);
  } }, () => ({}));
  assert.equal(registered.length, 1);
  const main = registered[0].inject('main');
  assert.equal(main.available, true);
  assert.equal(main.directory, directory.store);
  main.load(); await main.select('chosen');
  services.sessions.subagentAddress = id => id === 'child' ? { mode: 'readonly' } : undefined;
  const child = registered[0].inject('child');
  assert.equal(child.available, false);
  child.load(); await child.select('blocked');
  assert.deepEqual(calls, ['load', 'chosen']);
});

for (const hasSpec of [true, false]) test(`native-first: keep the team outlet and mount beside it (spec: ${hasSpec})`, () => {
  const child = 'conversation.input.model.options', native = { kind: 'list', scope: 'session' };
  const seats = new Map([['conversation.input.model', 'native'], [child, 'agent-team']]);
  let dispose;
  const slots = {
    inject: (_key, build) => (dispose = build()),
    spec: hasSpec ? key => key === child ? native : undefined : undefined,
    register(options, Component) {
      if (options.children?.[child]) throw Error(`slot "${child}" is already declared`);
      assert.equal(seats.has(options.name), false);
      seats.set(options.name, { options, Component });
      return () => seats.delete(options.name);
    }
  };
  api.installModelControls({ inject: (_deps, factory) => factory({ slots }) }, () => ({}));
  const panel = seats.get('conversation.input.right');
  assert.equal(panel.options.id, 'industrial.model-controls');
  assert.equal(typeof panel.options.inject, 'function');
  const live = { useSession: read => read({ removed: false }), available: true };
  assert.equal(typeof panel.Component(live).type, 'function');
  assert.equal(panel.Component({ ...live, available: false }), null);
  assert.equal(panel.Component({ useSession: read => read({ removed: true }), available: true }), null);
  dispose();
  assert.deepEqual([...seats.values()], ['native', 'agent-team']);
});

test('unrelated registration errors are not treated as duplicate options', () => {
  const slots = { inject: (_name, build) => build(), register: () => { throw Error('invalid scope'); } };
  assert.throws(() => api.installModelControls({ inject: (_deps, factory) => factory({ slots }) }, () => ({})), /invalid scope/);
});

test('the model slot provides a stable cold-start snapshot and switches to the live directory once available', () => {
  const reachedStore = Symbol('store read');
  let bundle, props, Component, directory, observed;
  const react = {
    createElement() {},
    useSyncExternalStore(subscribe, getSnapshot) {
      assert.equal(typeof subscribe(() => {}), 'function');
      observed = getSnapshot();
      assert.equal(getSnapshot(), observed, 'unchanged stores must return the same snapshot object');
      throw reachedStore;
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../lib/client.js'), 'utf8'), {
    window: { __ModuleLoader__: { load: mod => { bundle = mod.factory(() => react); } } }
  });
  const scope = { slots: {
    inject: (_name, factory) => factory(),
    register: (options, component) => { props = options.inject; Component = component; }
  }, modelDirectories: { directoryFor: () => directory }, sessions: { subagentAddress: () => undefined } };
  bundle.installModelControls({ inject: (_deps, factory) => factory(scope) }, () => ({}));
  const cold = props('session');
  assert.equal(cold.available, false);
  assert.throws(() => Component(cold), error => error === reachedStore);
  const fallback = observed;
  assert.equal(fallback.groups.length, 0);
  assert.throws(() => Component(props('session')), error => error === reachedStore);
  assert.equal(observed, fallback);

  const live = base();
  directory = { store: { subscribe: () => () => {}, getSnapshot: () => live } };
  assert.equal(props('session').available, true);
  assert.throws(() => Component(props('session')), error => error === reachedStore);
  assert.equal(observed, live);
});

test('the native model key folds beside the skin controls with and without the 0.4.0-rc.1 wrapper', () => {
  const css = require('node:fs').readFileSync(require('node:path').join(__dirname, '../src/model-controls.css'), 'utf8');
  const outlet = '[data-slot="conversation.input.model"]';
  assert.ok(css.includes(`:has(.acid-model-controls) + :is(${outlet},:has(>${outlet})){--dsh-composer-model-text-display:none`));
  const disabled = `${outlet} button[aria-haspopup=menu]:disabled`;
  assert.ok(css.includes(`:has(+ ${disabled},+ * > ${disabled}) .acid-model-controls{display:none!important}`));
});
