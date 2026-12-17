const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const client = fs.readFileSync(path.join(root, 'src', 'client.js'), 'utf8');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

test('workspace activity injects the nested session-status service before reading it', () => {
  // DSH 0.3.0 keeps the reading records in the separate `uiSession.sessionStatus` service. Cordis
  // rejects an undeclared property read, so asking only for `uiSession` yields an empty status
  // table: strips never light and status-driven motion never starts.
  assert.ok(client.includes("ctx.inject(['uiSession','uiSession.sessionStatus'], child => child.effect(() => { workspaceStatus.attach(child.uiSession?.sessionStatus);"));
  // The package that provides the service must load before this client plugin.
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-session-status'));
  assert.ok(fs.readFileSync(path.join(root, 'lib', 'client.js'), 'utf8').includes("'uiSession.sessionStatus'"));
});
