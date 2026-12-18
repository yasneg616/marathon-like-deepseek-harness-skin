const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
// Host tests must never access the user's real session cache.
const previousHome = process.env.DSH_HOME;
const home = fs.mkdtempSync(path.join(process.cwd(), 'acid-activity-'));
process.env.DSH_HOME = home;
test.after(() => {
  if (previousHome === undefined) delete process.env.DSH_HOME;
  else process.env.DSH_HOME = previousHome;
  fs.rmSync(home, { recursive: true, force: true });
});

const load = () => import('../src/token-activity-core.js');
const event = (seq, time, input, output, extra = {}) => ({ seq, time, type: 'assistant/message', data: { usage: { inputTokens: input, outputTokens: output, ...extra } } });

test('three strictly increasing limits create four bands, with exact boundaries staying in the lower band', async () => {
  const { tokenActivityLevel, normalizeTokenThresholds, validTokenThresholds } = await load();
  const limits = [1000000, 10000000, 50000000];
  for (const [total, level] of [[0,0], [1,1], [1000000,1], [1000001,2], [10000000,2], [10000001,3], [50000000,3], [50000001,4]]) assert.equal(tokenActivityLevel(total, limits), level);
  for (const invalid of [[1,1,2], [3,2,1], [0,2,3], [1.5,2,3], [1,2,Infinity], [1,2], null]) {
    assert.equal(validTokenThresholds(invalid), false); assert.deepEqual(normalizeTokenThresholds(invalid), limits);
  }
});

test('126 daily cells follow Monday columns across year, leap-day and Beijing midnight', async () => {
  const { tokenActivityCalendar, tokenDayKey } = await load();
  for (const now of [Date.UTC(2024,1,29,15,59), Date.UTC(2025,11,31,16), Date.UTC(2026,9,7)]) {
    const days = tokenActivityCalendar(now);
    assert.equal(days.length, 126); assert.equal(new Date(`${days[0].date}T12:00Z`).getUTCDay(), 1);
    assert.equal(days.filter(day => day.today).length, 1); assert.equal(new Set(days.map(day => day.date)).size, 126);
    assert.ok(days.at(-1).date >= tokenDayKey(now));
  }
  assert.equal(tokenDayKey(Date.UTC(2026,9,6,15,59,59)), '2026-10-06');
  assert.equal(tokenDayKey(Date.UTC(2026,9,6,16)), '2026-10-07');
});

test('hover reuses the token grid; data, thresholds, locale and Beijing midnight refresh it', () => {
  let api, now = Date.UTC(2026, 9, 6, 15, 59, 59), cursor, cells = 0, locale = 'en';
  const hooks = [];
  const React = {
    createElement(type, props, ...children) {
      if (props?.className === 'acid-token-cell') cells++;
      return { type, props, children };
    },
    useSyncExternalStore: (_, snapshot) => snapshot(), useId: () => ':calendar:',
    useState(initial) {
      const i = cursor++;
      if (!(i in hooks)) hooks[i] = initial;
      return [hooks[i], value => { hooks[i] = value; }];
    },
    useMemo(fn, deps) {
      const i = cursor++, prev = hooks[i];
      if (!prev || deps.some((d, k) => !Object.is(d, prev.deps[k]))) hooks[i] = { deps, value: fn() };
      return hooks[i].value;
    }
  };
  const code = fs.readFileSync(path.join(__dirname, '../lib/client.js'), 'utf8')
    .replace("return { inject: ['slots'", "return { TokenActivity, todayTokenTotal, inject: ['slots'");
  vm.runInNewContext(code, { Date: class extends Date { static now() { return now; } },
    window: { __ModuleLoader__: { load: module => api = module.factory(() => React) } } });
  const state = { thresholds: [1, 5, 10], collapsed: false, status: 'ready', data: { days: [
    { date: '2026-10-06', input: 5, output: 2 }, { date: '2026-10-07', input: 0, output: 0 }
  ] } };
  const props = { t: key => locale + ':' + key, store: { getSnapshot: () => state, setCollapsed: value => { state.collapsed = value; } },
    useAppearance: () => ({ mode: 'night', palettes: { night: { surface: 'a', text: 'b', signal: 'c', accent: 'd' } } }) };
  function render(wide = true) { cursor = 0; return api.TokenActivity({ ...props, wide }); }
  const chart = () => render().children[1].children[0];
  const currentCell = () => chart().children[1].children.find(n => n.props['data-token-today']);
  assert.equal(api.todayTokenTotal(state), 7);
  render(false);
  assert.equal(cells, 0);
  const grid = chart().children[1];
  assert.equal(cells, 126);
  for (const cell of grid.children.slice(0, 30)) {
    cell.props.onMouseEnter();
    const next = chart();
    assert.equal(next.children[1], grid);
    assert.equal(next.children[2].children[0].children[0], cell.props['data-token-date']);
  }
  const today = currentCell();
  assert.equal(today.props['data-token-level'], 3);
  today.props.onFocus();
  assert.equal(chart().children[2].children[2].children[0], '7 token');
  today.props.onBlur();
  assert.equal(chart().children[2], null);
  today.props.onClick();
  assert.equal(chart().children[1], grid);
  assert.equal(cells, 126, 'tooltip changes do not build another cell');
  state.data = { days: [{ date: '2026-10-06', input: 10, output: 2 }, { date: '2026-10-07', input: 1, output: 0 }] };
  assert.equal(chart().children[2].children[2].children[0], '12 token');
  assert.equal(currentCell().props['data-token-level'], 4);
  state.thresholds = [10, 20, 30];
  assert.equal(currentCell().props['data-token-level'], 2);
  locale = 'zh';
  assert.match(currentCell().props['aria-label'], /zh:activity.total/);
  now += 1000;
  assert.equal(api.todayTokenTotal(state), 1);
  assert.equal(currentCell().props['data-token-date'], '2026-10-07');
  render().children[0].children[0].props.onClick();
  assert.equal(render().children[1].props.hidden, true);
  assert.equal(chart().children[2], null);
});

test('fold counts input plus output once, excludes inherited forks and tracks missing usage', async () => {
  const { foldTokenActivity } = await load();
  const time = Date.UTC(2026,9,6,16);
  const events = [event(0,time,900,800), { seq:1,time,type:'llm/chunk',data:{usage:{inputTokens:999,outputTokens:999}} },
    event(2,time,100,20,{cacheReadTokens:80,cacheWriteTokens:10,reasoningTokens:15,totalTokens:210}), event(3,time,200,30), event(4,time,-1,30),
    { seq:5,time,type:'assistant/message',data:{} }, event(6,time,1,NaN)];
  assert.deepEqual(foldTokenActivity(events,2).get('2026-10-07'), { input:390,output:50,requests:2,missingUsage:3 });
});

test('Host includes all workspaces and subagents, releases observations, and reports partial failure', async () => {
  const { createTokenActivityAggregator } = await import('../src/token-activity-host.js');
  const today = Date.now(); let closed = 0, read = 0, revision = 'one', liveCursor = 1;
  const records = [{header:{id:'a',cwd:'alpha'},live:false}, {header:{id:'b',cwd:'beta',origin:'subagent'},live:true}, {header:{id:'bad'},live:false}];
  const ctx = { get:()=>({stat:async()=>({revision})}), sessionQuery:{
    listSessions:async()=>records,
    observeSession:async(id)=>{
      read++; if(id==='bad')throw new Error('unreadable');
      return {source:id==='a'?'prepared':'live',cursor:liveCursor,inheritedEventCount:id==='b'?1:0,
        events:id==='a'?[event(0,today,100,10)]:[event(0,today,100,10),event(1,today,200,20)], [Symbol.dispose](){closed++;}};
    }
  }};
  // rescanIntervalMs 0 keeps the shared-answer cache out of the way so each call is a real scan.
  const aggregator = createTokenActivityAggregator(ctx, 0), first = await aggregator.snapshot();
  const todayRow = first.days.find(day=>day.today);
  assert.equal(todayRow.input,300); assert.equal(todayRow.output,30); assert.equal(first.failedSessions,1);
  assert.equal(first.sessions,3); assert.equal(closed,2); assert.equal(read,3);
  await aggregator.snapshot(); assert.equal(read,5); assert.equal(closed,3);
  revision='two'; liveCursor=2; await aggregator.snapshot(); assert.equal(read,8); assert.equal(closed,5);
  assert.ok(!JSON.stringify(first).includes('alpha')); assert.ok(!JSON.stringify(first).includes('beta'));
});

test('Host registers an authenticated shared API route and correlates the RPC response', async () => {
  const { installTokenActivityHost } = await import('../src/token-activity-host.js');
  let route;
  const ctx = { effect:fn=>fn(),sessionQuery:{listSessions:async()=>[]},connection:{fetch:{register:value=>{route=value;}}} };
  installTokenActivityHost(ctx);
  assert.equal(route.path, '/api/industrial-acid/token-activity');
  assert.deepEqual(route.methods, ['POST']);
  const request = body => new Request('http://127.0.0.1'+route.path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  const response = await route.fetch(request({type:'client-request',rpcId:'test-id',method:'industrial-acid/token-activity',payload:{}}));
  const result = await response.json();
  assert.equal(result.rpcId,'test-id'); assert.equal(result.type,'server-response'); assert.equal(result.result.ok,true);
  assert.equal(result.result.value.days.length,126); assert.equal(response.headers.get('cache-control'),'private, no-store');
  assert.equal((await route.fetch(request({type:'client-request',rpcId:'test-id',method:'industrial-acid/token-activity',payload:{path:'private'}}))).status,400);
});

test('Client cancels polling, connection subscriptions and pending requests when plugin is withdrawn', () => {
  const source = fs.readFileSync(path.join(__dirname,'../src/token-activity.js'),'utf8');
  const listeners = new Map(), documentListeners = new Map(), effects = [], intervals = new Set();
  let unsubscribe = 0, pendingSignal;
  const sandbox = { ID:'skin', React:{}, h(){}, normalizeTokenThresholds:()=>[1,2,3],validTokenThresholds:()=>true,AbortController,
    localStorage:{getItem:()=>null,setItem(){}}, window:{addEventListener:(key,fn)=>listeners.set(key,fn),removeEventListener:key=>listeners.delete(key)},
    document:{visibilityState:'visible',addEventListener:(key,fn)=>documentListeners.set(key,fn),removeEventListener:key=>documentListeners.delete(key)},
    setInterval:fn=>{intervals.add(fn);return fn;},clearInterval:fn=>intervals.delete(fn),
    ctx:{effect:fn=>effects.push(fn()),connection:{generation:{subscribe:()=>()=>unsubscribe++},rpc:{call:(_channel,_endpoint,_payload,signal)=>{pendingSignal=signal;return new Promise(()=>{});}}}}
  };
  vm.runInNewContext(source+'\ncreateTokenActivityStore(ctx);',sandbox);
  assert.equal(intervals.size,1); assert.equal(pendingSignal.aborted,false);
  effects.reverse().forEach(fn=>fn());
  assert.equal(intervals.size,0); assert.equal(listeners.size,0); assert.equal(documentListeners.size,0);
  assert.equal(pendingSignal.aborted,true); assert.equal(unsubscribe,1);
});

function activityStore(storage = new Map(), blocked = false) {
  const listeners = new Map(), disposers = [];
  const sandbox = { ID:'skin', AbortController, normalizeTokenThresholds:value=>Array.isArray(value)?value:[1,2,3], validTokenThresholds:()=>true,
    localStorage:{getItem:key=>{if(blocked)throw new Error('blocked');return storage.get(key)??null;},setItem:(key,value)=>{if(blocked)throw new Error('blocked');storage.set(key,value);}},
    window:{addEventListener:(name,fn)=>listeners.set(name,fn),removeEventListener:name=>listeners.delete(name)},
    document:{addEventListener(){},removeEventListener(){}}, ctx:{effect:fn=>disposers.push(fn())} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/token-activity.js'),'utf8')+'\nglobalThis.store=createTokenActivityStore(ctx);',sandbox);
  return {store:sandbox.store, storage, notify:key=>listeners.get('storage')({key}), dispose:()=>disposers.forEach(fn=>fn())};
}

test('calendar collapse persists across remounts, synchronizes windows and keeps threshold preferences', () => {
  const storage = new Map([['skin:token-thresholds','[10,20,30]']]);
  const first = activityStore(storage);
  assert.equal(first.store.getSnapshot().collapsed,false);
  first.store.setCollapsed(true);
  assert.equal(storage.get('skin:token-calendar-collapsed'),'true');
  assert.deepEqual([...first.store.getSnapshot().thresholds],[10,20,30]);
  first.dispose();
  const next = activityStore(storage);
  assert.equal(next.store.getSnapshot().collapsed,true);
  storage.set('skin:token-calendar-collapsed','false');next.notify('skin:token-calendar-collapsed');
  assert.equal(next.store.getSnapshot().collapsed,false);
  storage.set('skin:token-calendar-collapsed','true');next.notify(null);
  assert.equal(next.store.getSnapshot().collapsed,true);
  storage.delete('skin:token-calendar-collapsed');next.notify(null);
  assert.equal(next.store.getSnapshot().collapsed,false);
  next.dispose();
});

test('calendar remains collapsible when persistent storage is unavailable', () => {
  const runtime = activityStore(new Map(),true);
  runtime.store.setCollapsed(true);assert.equal(runtime.store.getSnapshot().collapsed,true);
  runtime.store.setCollapsed(false);assert.equal(runtime.store.getSnapshot().collapsed,false);
  runtime.dispose();
});

test('warm starts only replay changed or live sessions and recover from damaged cache', async () => {
  const { createTokenActivityAggregator } = await import('../src/token-activity-host.js');
  const ids = ['session-a', 'session-b'], calls = [];
  const file = id => path.join(home, 'sessions', 'workspace', id, 'session.v4.jsonl.zstd');
  for (const id of ids) {
    fs.mkdirSync(path.dirname(file(id)), { recursive: true });
    fs.writeFileSync(file(id), 'fixture');
  }
  let live = false, amount = 2;
  const ctx = { sessionQuery: {
    listSessions: async () => ids.map(id => ({ header: { id }, live: live && id === ids[0] })),
    observeSession: async id => {
      calls.push(id);
      return { source: live ? 'live' : 'prepared', cursor: amount, inheritedEventCount: 1,
        events: [event(0, Date.now(), 100, 0), event(1, Date.now(), id === ids[0] ? amount : 3, 1)],
        [Symbol.dispose]() {} };
    }
  } };
  async function check(expected, total) {
    calls.length = 0;
    const host = createTokenActivityAggregator(ctx);
    const [a, b] = await Promise.all([host.snapshot(), host.snapshot()]);
    assert.equal(a, b);
    assert.equal(a.failedSessions, 0);
    assert.deepEqual(calls, expected);
    assert.equal(a.days.find(day => day.today).input, total);
  }
  await check(ids, 5);
  await check([], 5);
  fs.appendFileSync(file(ids[0]), 'more');
  amount = 5;
  await check([ids[0]], 8);
  ids.pop();
  await check([], 5);
  live = true;
  amount = 6;
  await check(ids, 6);
  live = false;
  await check(ids, 6);
  fs.writeFileSync(path.join(home, 'cache', 'industrial-acid-activity-v1.json'), '{bad');
  await check(ids, 6);
});
