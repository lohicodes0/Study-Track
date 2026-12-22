import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, unlink, rmdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scratch = path.join(root, 'backend', '.build');
await mkdir(scratch, { recursive: true });
const temp = await mkdtemp(path.join(scratch, 'smoke-'));
const dataFile = path.join(temp, 'workspace.json');
const child = spawn(process.execPath, [path.join(root, 'server.mjs')], {
  cwd: root,
  env: { ...process.env, PORT: '0', STUDY_TRACK_DATA: dataFile },
  windowsHide: true,
  stdio: ['ignore', 'pipe', 'pipe']
});
let stderr = '';
child.stderr.on('data', chunk => { stderr += chunk; });

try {
  const base = await new Promise((resolve, reject) => {
    let output = '';
    const timeout = setTimeout(() => reject(new Error('Server startup timed out. ' + stderr)), 10000);
    child.stdout.on('data', chunk => {
      output += chunk;
      const match = output.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) { clearTimeout(timeout); resolve(match[0]); }
    });
    child.on('error', error => { clearTimeout(timeout); reject(error); });
    child.on('exit', code => { clearTimeout(timeout); reject(new Error('Server exited: ' + code + ' ' + stderr)); });
  });
  async function request(route, method = 'GET', body) {
    return fetch(base + route, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  }
  assert.equal((await request('/')).status, 200);
  assert.equal((await request('/styles.css')).status, 200);
  assert.equal((await request('/app.js')).status, 200);
  assert.equal(await (await request('/api/workspace')).json(), null);
  assert.equal((await request('/api/workspace', 'PUT', { version: 1 })).status, 400);
  const workspace = {
    version: 1, demo: false, profile: { name: 'Student', goalMinutes: 900 },
    subjects: [
      { id: 'math', name: 'Mathematics', color: 'violet', icon: 'math', topics: [
        { id: 'algebra', name: 'Algebra "A" & B', phase: 0, done: true }
      ] },
      { id: 'physics', name: 'Physics', color: 'teal', icon: 'physics', topics: [] }
    ],
    sessions: [
      { id: 's1', subjectId: 'math', topicId: 'algebra', date: '2026-12-22', minutes: 45 },
      { id: 's2', subjectId: 'physics', topicId: '', date: '2026-12-21', minutes: 30 },
      { id: 's3', subjectId: 'math', topicId: '', date: '2026-12-15', minutes: 60 }
    ],
    tasks: [{ id: 't1', title: 'Review algebra', subjectId: 'math', date: '2026-12-22', done: false }]
  };
  assert.equal((await request('/api/workspace', 'PUT', workspace)).status, 200);
  assert.deepEqual(await (await request('/api/workspace')).json(), workspace);
  const stats = await (await request('/api/analytics?days=7&today=2026-12-22')).json();
  assert.equal(stats.totalMinutes, 75);
  assert.equal(stats.previousMinutes, 60);
  assert.equal(stats.allMinutes, 135);
  assert.equal(stats.streak, 2);
  assert.equal(stats.bestStreak, 2);
  assert.deepEqual(stats.daily, [0, 0, 0, 0, 0, 30, 45]);
  assert.deepEqual(stats.subjects, [{ id: 'math', minutes: 45 }, { id: 'physics', minutes: 30 }]);
  assert.equal((await request('/api/analytics?days=8&today=2026-12-22')).status, 400);
  console.log('Smoke tests passed. Storage, validation, and native analytics are working.');
} finally {
  if (child.exitCode === null && child.signalCode === null) {
    const stopped = once(child, 'exit');
    child.kill();
    await stopped;
  }
  await unlink(dataFile).catch(() => {});
  await unlink(dataFile + '.tmp').catch(() => {});
  await rmdir(temp).catch(() => {});
}
