import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';

// The middleware serves the interface and translates HTTP requests into
// commands for the native C worker.
const root = path.dirname(fileURLToPath(import.meta.url));
const worker = path.join(root, 'backend', 'study_backend' + (process.platform === 'win32' ? '.exe' : ''));
const dataFile = path.resolve(process.env.STUDY_TRACK_DATA || path.join(root, 'data', 'workspace.json'));
const port = Number(process.env.PORT || 3000);
const limit = 4 * 1024 * 1024;
const staticFiles = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/dashboard.html', ['dashboard.html', 'text/html; charset=utf-8']],
  ['/landing.css', ['landing.css', 'text/css; charset=utf-8']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']]
]);
if (!existsSync(worker)) {
  console.error('The C backend is not built. Run npm run build:local first.');
  process.exit(1);
}
mkdirSync(path.dirname(dataFile), { recursive: true });

function reply(res, status, body) {
  const json = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(json);
}

let queue = Promise.resolve();
function runWorker(command, extra = [], input = '') {
  const run = () => new Promise((resolve, reject) => {
    const child = spawn(worker, [dataFile, command, ...extra], { windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
    const chunks = [];
    let size = 0;
    child.stdout.on('data', chunk => {
      size += chunk.length;
      if (size > limit + 1024) child.kill();
      else chunks.push(chunk);
    });
    child.stderr.resume();
    child.on('error', reject);
    child.on('close', code => resolve({ code, output: Buffer.concat(chunks).toString('utf8') }));
    child.stdin.on('error', () => {});
    child.stdin.end(input);
  });
  const result = queue.then(run);
  queue = result.catch(() => {});
  return result;
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw Object.assign(new Error('Workspace is too large.'), { status: 413 });
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

const dateValid = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value < '1900-01-01') return false;
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
};
const idValid = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(value);
const textValid = (value, max = 120) => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
const colors = ['violet', 'teal', 'amber', 'pink', 'blue', 'slate'];
const icons = ['math', 'physics', 'code', 'literature', 'book', 'globe', 'flask', 'music'];
function validWorkspace(w) {
  if (!w || w.version !== 1 || !w.profile || !textValid(w.profile.name, 40) ||
      !Number.isInteger(w.profile.goalMinutes) || w.profile.goalMinutes < 30 || w.profile.goalMinutes > 10080 ||
      !Array.isArray(w.subjects) || w.subjects.length > 100 ||
      !Array.isArray(w.sessions) || w.sessions.length > 25000 ||
      !Array.isArray(w.tasks) || w.tasks.length > 10000) return false;
  const subjects = new Map();
  for (const s of w.subjects) {
    if (!s || !idValid(s.id) || subjects.has(s.id) || !textValid(s.name, 60) ||
        !colors.includes(s.color) || !icons.includes(s.icon) ||
        !Array.isArray(s.topics) || s.topics.length > 200) return false;
    const topics = new Set();
    for (const t of s.topics) {
      if (!t || !idValid(t.id) || topics.has(t.id) || !textValid(t.name) ||
          ![0, 1, 2].includes(t.phase) || typeof t.done !== 'boolean') return false;
      topics.add(t.id);
    }
    subjects.set(s.id, topics);
  }
  const sessionIds = new Set();
  for (const s of w.sessions) {
    if (!s || !idValid(s.id) || sessionIds.has(s.id) || !subjects.has(s.subjectId) ||
        (s.topicId && !subjects.get(s.subjectId).has(s.topicId)) || !dateValid(s.date) ||
        !Number.isInteger(s.minutes) || s.minutes < 1 || s.minutes > 1440) return false;
    sessionIds.add(s.id);
  }
  const taskIds = new Set();
  for (const t of w.tasks) {
    if (!t || !idValid(t.id) || taskIds.has(t.id) || !textValid(t.title) ||
        (t.subjectId && !subjects.has(t.subjectId)) || !dateValid(t.date) || typeof t.done !== 'boolean') return false;
    taskIds.add(t.id);
  }
  return true;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const file = staticFiles.get(url.pathname);
    if (file && (req.method === 'GET' || req.method === 'HEAD')) {
      const content = await readFile(path.join(root, file[0]));
      res.writeHead(200, { 'Content-Type': file[1], 'Cache-Control': 'no-cache' });
      res.end(req.method === 'HEAD' ? undefined : content);
      return;
    }
    if (url.pathname === '/api/workspace' && req.method === 'GET') {
      const result = await runWorker('get');
      if (result.code === 2) return reply(res, 200, null);
      if (result.code !== 0) return reply(res, 500, { error: 'Could not read the workspace.' });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(result.output);
    }
    if (url.pathname === '/api/workspace' && req.method === 'PUT') {
      const body = await readBody(req);
      let parsed;
      try { parsed = JSON.parse(body); } catch { return reply(res, 400, { error: 'Invalid JSON.' }); }
      if (!validWorkspace(parsed)) return reply(res, 400, { error: 'Workspace data is invalid.' });
      const result = await runWorker('put', [], JSON.stringify(parsed));
      return result.code === 0 ? reply(res, 200, { ok: true }) : reply(res, 500, { error: 'Could not save the workspace.' });
    }
    if (url.pathname === '/api/analytics' && req.method === 'GET') {
      const days = Number(url.searchParams.get('days') || 7);
      const today = url.searchParams.get('today');
      if (![7, 30].includes(days) || !dateValid(today)) return reply(res, 400, { error: 'Invalid date range.' });
      const result = await runWorker('analytics', [String(days), today]);
      if (result.code === 2) return reply(res, 404, { error: 'Workspace has not been created yet.' });
      if (result.code !== 0) return reply(res, 500, { error: 'Could not calculate analytics.' });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(result.output);
    }
    reply(res, 404, { error: 'Not found.' });
  } catch (error) {
    if (!res.headersSent) reply(res, error.status || 500, { error: error.status ? error.message : 'The request could not be completed.' });
  }
});
server.listen(port, '127.0.0.1', () => console.log('STUDY TRACK is running at http://127.0.0.1:' + server.address().port));
