import { foldTokenActivity, tokenActivityCalendar, TOKEN_ACTIVITY_ZONE } from './token-activity-core.js';

// The query seam handles compression, migrations, live logs and exact fork cuts.
// Only daily counters cross the connection; no messages or paths are returned.
export function createTokenActivityAggregator(ctx, rescanIntervalMs = 60000) {
  const cache = new Map();
  let loaded = false;
  // Only daily totals and file fingerprints are persisted. Never store transcripts.
  async function storage() {
    const fs = await import('node:fs/promises');
    const { join } = await import('node:path');
    const home = process.env.DSH_HOME || join((await import('node:os')).homedir(), '.dsh');
    const root = join(home, 'sessions'), directory = join(home, 'cache');
    const file = join(directory, 'industrial-acid-activity-v1.json');
    if (!loaded) {
      try {
        const entries = JSON.parse(await fs.readFile(file, 'utf8'));
        for (const [id, fingerprint, rows] of entries) {
          if (typeof id !== 'string' || typeof fingerprint !== 'string' || !Array.isArray(rows)) continue;
          if (!rows.every(([day,r]) => typeof day === 'string' && ['input','output','requests','missingUsage'].every(k => Number.isSafeInteger(r?.[k]) && r[k]>=0))) continue;
          cache.set(id, { fingerprint, days: new Map(rows) });
        }
      } catch { cache.clear(); }
      loaded = true;
    }
    const paths = new Map();
    for (const project of await fs.readdir(root,{withFileTypes:true})) {
      if (!project.isDirectory()) continue;
      const dir = join(root, project.name);
      for (const id of await fs.readdir(dir).catch(()=>[])) {
        paths.set(id, paths.has(id) ? null : join(dir, id, 'session.v4.jsonl.zstd'));
      }
    }
    return {
      async key(id) {
        const path = paths.get(id);
        if (!path) return;
        const st = await fs.stat(path,{bigint:true}).catch(()=>null);
        return st && [st.ino,st.size,st.mtimeNs,st.ctimeNs].join(':');
      },
      async save() {
        const rows = [];
        for (const [id,entry] of cache) if (entry.fingerprint) rows.push([id,entry.fingerprint,[...entry.days]]);
        await fs.mkdir(directory,{recursive:true});
        const tmp = file+'.'+process.pid+'.'+Date.now()+'.tmp';
        try {
          await fs.writeFile(tmp,JSON.stringify(rows),{flag:'wx',mode:0o600});
          await fs.rename(tmp,file);
        } finally { await fs.unlink(tmp).catch(()=>{}); }
      }
    };
  }
  let pending;
  async function snapshot(signal) {
    const records = await ctx.sessionQuery.listSessions(signal);
    const disk = await storage().catch(()=>null);
    let changed = false;
    const present = new Set(records.map(record => record.header.id));
    for (const id of cache.keys()) if (!present.has(id)) { cache.delete(id); changed = true; }
    let failedSessions = 0, cursor = 0;
    const persistence = ctx.get?.('sessionPersistence');
    async function worker() {
      while (cursor < records.length) {
        const record = records[cursor++], id = record.header.id;
        signal?.throwIfAborted();
        try {
          const fingerprint = !record.live && disk ? await disk.key(id) : undefined;
          if (fingerprint && cache.get(id)?.fingerprint === fingerprint) continue;
          let revision;
          if (!fingerprint && !record.live && persistence) revision = (await persistence.stat(id, signal))?.revision;
          if (!record.live && revision !== undefined && cache.get(id)?.revision === revision) continue;
          const observation = await ctx.sessionQuery.observeSession(id, { projectionMode: 'none', ...(signal ? { signal } : {}) });
          try {
            const prior = cache.get(id);
            if (observation.source === 'live' && prior?.source === 'live' && prior.cursor === observation.cursor) continue;
            changed = true;
            cache.set(id, { fingerprint, revision, source: observation.source, cursor: observation.cursor,
              days: foldTokenActivity(observation.events, observation.inheritedEventCount, TOKEN_ACTIVITY_ZONE) });
          } finally { observation[Symbol.dispose](); }
        } catch (error) {
          signal?.throwIfAborted();
          cache.delete(id); failedSessions++; changed = true;
        }
        // Yield after each replay so a cold build does not monopolize the host.
        if (disk) await new Promise(resolve => setTimeout(resolve, 24));
      }
    }
    await worker();
    if (changed && disk) await disk.save().catch(()=>{});
    const now = Date.now(), calendar = tokenActivityCalendar(now), totals = new Map();
    for (const entry of cache.values()) for (const [key, day] of entry.days) {
      const sum = totals.get(key) ?? { input: 0, output: 0, requests: 0, missingUsage: 0 };
      for (const field of Object.keys(sum)) sum[field] += day[field];
      totals.set(key, sum);
    }
    return { generatedAt: now, timeZone: TOKEN_ACTIVITY_ZONE, sessions: records.length, failedSessions,
      days: calendar.map(day => ({ ...day, ...(totals.get(day.date) ?? { input: 0, output: 0, requests: 0, missingUsage: 0 }) })) };
  }
  // The counters move by a few tokens a second at most, but every call re-reads the live session;
  // a bounded minute of shared answers keeps that scan off the host thread. `rescanIntervalMs: 0`
  // asks for a fresh scan per call (tests and diagnostics use that).
  const RESCAN_MS = rescanIntervalMs;
  let lastValue, lastAt = 0;
  return { snapshot(signal) {
    // Share one bounded scan when multiple application windows poll together.
    if (lastValue !== undefined && RESCAN_MS > 0 && Date.now() - lastAt < RESCAN_MS) return Promise.resolve(lastValue);
    if (!pending) pending = snapshot(signal).then(value => { lastValue = value; lastAt = Date.now(); return value; }).finally(() => { pending = undefined; });
    return pending;
  }, clear() { cache.clear(); lastValue = undefined; lastAt = 0; } };
}

export function installTokenActivityHost(ctx) {
  const aggregator = createTokenActivityAggregator(ctx);
  ctx.effect(() => () => aggregator.clear(), 'industrial-acid: token counters');
  // Shared /api exact routes precede the static page carrier and retain its
  // authentication fence. A separate prefix can be shadowed by that carrier.
  ctx.connection.fetch.register({ path: '/api/industrial-acid/token-activity', methods: ['POST'], requestBody: 'buffered', async fetch(request) {
    let message;
    try { message = await request.json(); } catch { return new Response('Invalid JSON', { status: 400 }); }
    const payload = message?.payload;
    if (message?.type !== 'client-request' || typeof message.rpcId !== 'string' || message.rpcId.length > 128 || message.method !== 'industrial-acid/token-activity'
        || payload === null || typeof payload !== 'object' || Array.isArray(payload) || Object.keys(payload).length) return new Response('Invalid request', { status: 400 });
    let result;
    try { result = { ok: true, value: await aggregator.snapshot(request.signal) }; }
    catch { result = { ok: false, error: { code: 'industrial-acid/unavailable', message: 'Token activity is unavailable.', details: {} } }; }
    return new Response(JSON.stringify({ type: 'server-response', rpcId: message.rpcId, result }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' } });
  } });
}
