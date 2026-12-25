/* STUDY TRACK browser interface. All workspace changes go through the middleware. */
'use strict';

const $ = selector => document.querySelector(selector);
const iconPaths = {
  brand: '<path d="m3 6 9-3 9 3-9 3-9-3Z"/><path d="M3 10.5 12 14l9-3.5M3 15l9 3.5 9-3.5"/>',
  overview: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
  book: '<path d="M3 5.5c3.5-1.3 6.5-1 9 1.2 2.5-2.2 5.5-2.5 9-1.2v13c-3.5-1.3-6.5-1-9 1.2-2.5-2.2-5.5-2.5-9-1.2z"/><path d="M12 7v12"/>',
  route: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h8a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h8"/>',
  checklist: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="m7 9 1.5 1.5L11 8M13 9h4M7 15l1.5 1.5L11 14M13 15h4"/>',
  chart: '<path d="M4 20h17M6 16v-5M11 16V7M16 16v-7M21 16V4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  timer: '<circle cx="12" cy="14" r="8"/><path d="M9 2h6M12 6V2m6 5 2-2M12 10v4l3 2"/>',
  settings: '<path d="m9.5 3-.7 2.1-2 .9-2.1-.9-2 3.5 1.8 1.5v2.3l-1.8 1.5 2 3.5 2.1-.9 2 .9.7 2.1h4l.7-2.1 2-.9 2.1.9 2-3.5-1.8-1.5v-2.3l1.8-1.5-2-3.5-2.1.9-2-.9-.7-2.1z"/><circle cx="11.5" cy="11.5" r="3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  flame: '<path d="M12 22c-4.7 0-8-3.2-8-7.4 0-3.1 1.8-5.6 4.2-7.7-.2 2.7 1 3.8 2 4.5C10 7.2 12.3 4.5 15 2c-.2 3.8 1.5 5.7 3 7.6 1.4 1.8 2 3.4 2 5.3 0 4.1-3.4 7.1-8 7.1Z"/><path d="M12 22c-2.4 0-4.1-1.7-4.1-4 0-2.3 1.7-4.2 3.6-5.7.1 2.2 1.5 3.2 2.6 4.5.7.9 1 1.7 1 2.5 0 1.6-1.2 2.7-3.1 2.7Z"/>',
  math: '<path d="M5 5h14L9 12l10 7H5"/>',
  physics: '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4"/><circle cx="12" cy="12" r="1"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  literature: '<path d="M4 5c3-1 5.5-.8 8 1.2 2.5-2 5-2.2 8-1.2v13c-3-1-5.5-.8-8 1.2-2.5-2-5-2.2-8-1.2z"/><path d="M12 6v13M6.5 9l3 1m-3 2 3 1m5-3 3-1m-3 4 3-1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
  flask: '<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M7 15h10"/>',
  music: '<path d="M9 18V6l11-2v12M9 9l11-2"/><ellipse cx="6.5" cy="18.5" rx="2.5" ry="2"/><ellipse cx="17.5" cy="16.5" rx="2.5" ry="2"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  edit: '<path d="m4 20 4-.9L20 7l-3-3L5 16zM14 7l3 3"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path d="m8 5 12 7-12 7z"/>',
  pause: '<path d="M8 5v14m8-14v14"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconPaths[name] || iconPaths.book) + '</svg>';
}
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const colors = ['violet', 'teal', 'amber', 'pink', 'blue', 'slate'];
const subjectIcons = ['math', 'physics', 'code', 'literature', 'book', 'globe', 'flask', 'music'];
const phases = ['Foundations', 'Practice', 'Mastery'];
const pageNames = { overview: 'Overview', subjects: 'Subjects', roadmaps: 'Roadmaps', checklist: 'Checklist', analytics: 'Analytics', log: 'Study log', settings: 'Settings', subject: 'Subject' };
const navGroups = [
  ['WORKSPACE', [['overview', 'overview'], ['subjects', 'book'], ['roadmaps', 'route'], ['checklist', 'checklist']]],
  ['INSIGHTS', [['analytics', 'chart'], ['log', 'clock']]]
];
const id = () => (globalThis.crypto?.randomUUID?.() || ('id_' + Date.now() + '_' + Math.random().toString(36).slice(2)));
const pad = n => String(n).padStart(2, '0');
function dateKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function shiftDate(offset, base = new Date()) {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate(), 12);
  d.setDate(d.getDate() + offset);
  return d;
}
const today = () => dateKey(new Date());
const dateOffset = n => dateKey(shiftDate(n));
function dateLabel(value, options = { month: 'short', day: 'numeric' }) {
  const d = new Date(value + 'T12:00:00');
  return Number.isNaN(d.valueOf()) ? value : d.toLocaleDateString(undefined, options);
}
function duration(minutes) {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return h ? h + 'h' + (m ? ' ' + m + 'm' : '') : m + 'm';
}
function sampleWorkspace() {
  const definitions = [
    ['Mathematics', 'violet', 'math', 5, ['Algebra fundamentals', 'Functions and graphs', 'Limits and continuity', 'Differentiation', 'Integration', 'Applications of derivatives', 'Series and sequences', 'Practice problems']],
    ['Physics', 'teal', 'physics', 4, ['Units and measurement', 'Motion in one dimension', 'Newton’s laws', 'Work and energy', 'Momentum', 'Rotational motion', 'Oscillations', 'Mixed problem set']],
    ['Computer Science', 'amber', 'code', 5, ['Programming basics', 'Control flow', 'Functions', 'Arrays and lists', 'Stacks and queues', 'Trees and graphs', 'Algorithm analysis', 'Build a mini project']],
    ['Literature', 'pink', 'literature', 4, ['Reading strategies', 'Literary devices', 'Narrative structure', 'Character analysis', 'Poetry analysis', 'Essay practice']]
  ];
  const subjects = definitions.map(([name, color, symbol, completed, names], i) => ({
    id: 'subject_' + i, name, color, icon: symbol,
    topics: names.map((name, j) => ({ id: 'topic_' + i + '_' + j, name, phase: j < 2 ? 0 : j < 5 ? 1 : 2, done: j < completed }))
  }));
  const sessions = [];
  const matrix = [[30,20,15,10],[40,30,20,15],[35,25,20,10],[50,40,25,20],[35,25,20,10],[45,30,25,20],[50,35,30,20]];
  matrix.forEach((row, d) => row.forEach((minutes, s) => sessions.push({
    id: 'sample_' + d + '_' + s, subjectId: subjects[s].id,
    topicId: subjects[s].topics[(d + s) % definitions[s][3]].id, date: dateOffset(d - 6), minutes
  })));
  [85,90,100,110,120,130].forEach((minutes, d) => {
    const parts = [Math.floor(minutes * .38), Math.floor(minutes * .27), Math.floor(minutes * .21)];
    parts.push(minutes - parts.reduce((a,b) => a+b, 0));
    parts.forEach((m, s) => sessions.push({
      id: 'previous_' + d + '_' + s, subjectId: subjects[s].id,
      topicId: subjects[s].topics[(d + s) % definitions[s][3]].id, date: dateOffset(d - 13), minutes: m
    }));
  });
  const tasks = [
    ['Practice integration problems', 0, false],
    ['Review momentum formulas', 1, false],
    ['Finish stacks and queues notes', 2, true],
    ['Read and annotate a poem', 3, false]
  ].map(([title, s, done], i) => ({ id: 'task_' + i, title, subjectId: subjects[s].id, date: today(), done }));
  return { version: 1, demo: true, profile: { name: 'Student', goalMinutes: 900 }, subjects, sessions, tasks };
}
async function api(path, options = {}) {
  if (globalThis.STUDY_TRACK_HOSTED === true) {
    const storageKey = 'study-track-hosted-workspace-v1';
    if (path === '/api/workspace') {
      if (options.method === 'PUT') {
        localStorage.setItem(storageKey, typeof options.body === 'string' ? options.body : JSON.stringify(options.body));
        return { ok: true };
      }
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : null;
    }
    if (path.startsWith('/api/analytics?')) {
      const query = new URL(path, location.origin).searchParams;
      const payload = {
        days: Number(query.get('days')), today: query.get('today'),
        subjectIds: workspace.subjects.map(s => s.id),
        sessions: workspace.sessions.map(s => ({ subjectId: s.subjectId, date: s.date, minutes: s.minutes }))
      };
      const response = await fetch('/api/analytics', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'Could not calculate analytics.');
      return body;
    }
  }
  const response = await fetch(path, { ...options, headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } });
  const body = await response.json();
  if (!response.ok) throw Object.assign(new Error(body.error || 'Request failed.'), { status: response.status });
  return body;
}
const putWorkspace = data => api('/api/workspace', { method: 'PUT', body: typeof data === 'string' ? data : JSON.stringify(data) });
let workspace = null, statistics = {}, page = 'overview', selectedSubject = null;
let chartDays = 7, analyticsDays = 7, logFilter = 'all', taskFilter = 'today';
let revision = 0, saveQueue = Promise.resolve(), sidebarOpen = false, modalContext = null;
const subjectById = key => workspace.subjects.find(s => s.id === key);
const topicCount = s => s.topics.filter(t => t.done).length;
const percent = (part, whole) => whole ? Math.round(part / whole * 100) : 0;
const subjectTime = key => workspace.sessions.filter(s => s.subjectId === key).reduce((sum, s) => sum + s.minutes, 0);
function toast(message) {
  const item = document.createElement('div');
  item.className = 'toast';
  item.textContent = message;
  $('#toast-root').append(item);
  setTimeout(() => item.remove(), 3500);
}
async function refreshStatistics() {
  const results = await Promise.all([7,30].map(days => api('/api/analytics?days=' + days + '&today=' + today())));
  statistics = { 7: results[0], 30: results[1] };
}
function changeWorkspace(edit, message) {
  edit(workspace);
  const current = ++revision;
  const snapshot = JSON.stringify(workspace);
  render();
  saveQueue = saveQueue.then(async () => {
    await putWorkspace(snapshot);
    if (current === revision) {
      await refreshStatistics();
      if (current === revision) { render(); if (message) toast(message); }
    }
  }).catch(async error => {
    if (current === revision) {
      try { workspace = await api('/api/workspace'); await refreshStatistics(); render(); } catch {}
      toast('Could not save changes. ' + error.message);
    }
  });
}
async function boot() {
  $('#app').innerHTML = '<div class="loading-screen"><div class="loading-box"><div class="brand-mark">' + icon('brand') + '</div><h2>STUDY TRACK</h2><p>Loading your workspace…</p></div></div>';
  try {
    workspace = await api('/api/workspace');
    if (!workspace) {
      workspace = sampleWorkspace();
      await putWorkspace(workspace);
    }
    await refreshStatistics();
    route();
  } catch (error) {
    $('#app').innerHTML = '<div class="loading-screen"><div class="loading-box"><div class="brand-mark">' + icon('brand') + '</div><h2>Workspace unavailable</h2><p>' + esc(error.message) + '</p><button class="btn btn-primary" data-action="retry">Try again</button></div></div>';
  }
}
function button(label, action, symbol = '', cls = 'btn-secondary', attrs = '') {
  return '<button type="button" class="btn ' + cls + '" data-action="' + action + '" ' + attrs + '>' + (symbol ? icon(symbol) : '') + esc(label) + '</button>';
}
function textButton(label, action, symbol = 'arrow', attrs = '') {
  return '<button type="button" class="text-button" data-action="' + action + '" ' + attrs + '>' + esc(label) + icon(symbol) + '</button>';
}
function iconButton(label, action, symbol, attrs = '') {
  return '<button type="button" class="icon-button" aria-label="' + esc(label) + '" title="' + esc(label) + '" data-action="' + action + '" ' + attrs + '>' + icon(symbol) + '</button>';
}
function navLink(key, symbol) {
  const active = page === key || (page === 'subject' && key === 'subjects');
  return '<button type="button" class="nav-link ' + (active ? 'active' : '') + '" data-action="navigate" data-page="' + key + '"' +
    (active ? ' aria-current="page"' : '') + '>' + icon(symbol) + '<span>' + pageNames[key] + '</span></button>';
}
function sidebar() {
  const name = workspace.profile.name;
  return '<button class="side-scrim ' + (sidebarOpen ? 'open' : '') + '" data-action="close-menu" aria-label="Close navigation"></button>' +
    '<aside class="sidebar ' + (sidebarOpen ? 'open' : '') + '" id="sidebar" aria-label="Main navigation">' +
    '<a class="brand" href="/" aria-label="STUDY TRACK home"><div class="brand-mark">' + icon('brand') + '</div><div><div class="brand-name">STUDY TRACK</div><div class="brand-caption">STUDY WORKSPACE</div></div></a>' +
    navGroups.map(([label, links]) => '<div class="nav-section"><div class="nav-label">' + label + '</div>' +
      links.map(([key, symbol]) => navLink(key, symbol)).join('') + '</div>').join('') +
    '<div class="side-bottom"><div id="timer-card">' + timerCard() + '</div>' +
    '<button class="profile-button" data-action="navigate" data-page="settings" title="Workspace settings">' +
    '<span class="avatar">' + esc(name.trim().charAt(0).toUpperCase()) + '</span><span class="profile-text"><span class="profile-name">' + esc(name) +
    '</span><span class="profile-caption" style="display:block">Workspace settings</span></span>' + icon('settings') + '</button></div></aside>';
}
function heading(title, subtitle, actions = '') {
  return '<div class="page-heading"><div><h1>' + esc(title) + '</h1><p class="page-subtitle">' + esc(subtitle) + '</p></div>' + actions + '</div>';
}
function panelHead(title, subtitle, action = '') {
  return '<div class="panel-heading"><div><h2>' + esc(title) + '</h2>' +
    (subtitle ? '<p class="panel-subtitle">' + esc(subtitle) + '</p>' : '') + '</div>' + action + '</div>';
}
function heroArt() {
  return `<svg class="hero-art" viewBox="0 0 310 178" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="bookTop" x1="75" y1="55" x2="224" y2="126" gradientUnits="userSpaceOnUse"><stop stop-color="#f4eaff"/><stop offset="1" stop-color="#bca5ff"/></linearGradient>
      <linearGradient id="bookSide" x1="63" y1="118" x2="232" y2="145" gradientUnits="userSpaceOnUse"><stop stop-color="#a58aff"/><stop offset="1" stop-color="#6845d1"/></linearGradient>
      <linearGradient id="pages" x1="112" y1="64" x2="187" y2="110" gradientUnits="userSpaceOnUse"><stop stop-color="#fff5e8"/><stop offset="1" stop-color="#dcc9ff"/></linearGradient>
    </defs>
    <path d="M23 110C42 63 94 28 157 20c67-9 127 11 139 48" stroke="#e1d5ff" stroke-opacity=".28" stroke-dasharray="4 6"/>
    <path d="M38 141c42 23 118 30 190 4 32-12 54-27 64-43" stroke="#e1d5ff" stroke-opacity=".25"/>
    <ellipse cx="162" cy="151" rx="99" ry="12" fill="#30216f" fill-opacity=".28"/>
    <path d="m63 119 96 29 83-37-95-27-84 35Z" fill="#b198ff" stroke="#493296" stroke-width="2" stroke-linejoin="round"/>
    <path d="m63 119 96 29v9l-96-29v-9Z" fill="url(#bookSide)" stroke="#493296" stroke-width="2" stroke-linejoin="round"/>
    <path d="m159 148 83-37v9l-83 37v-9Z" fill="#e3d6ff" stroke="#493296" stroke-width="2" stroke-linejoin="round"/>
    <path d="m166 150 68-30m-68 33 68-30" stroke="#a990e4" stroke-width="1.1"/>
    <path d="m72 105 91 26 74-34-91-26-74 34Z" fill="#f2a9b6" stroke="#68429b" stroke-width="2" stroke-linejoin="round"/>
    <path d="m72 105 91 26v10l-91-26v-10Z" fill="#e8799f" stroke="#68429b" stroke-width="2" stroke-linejoin="round"/>
    <path d="m163 131 74-34v10l-74 34v-10Z" fill="#ffe0d8" stroke="#68429b" stroke-width="2" stroke-linejoin="round"/>
    <path d="m169 134 60-28m-60 31 60-28" stroke="#df9db0" stroke-width="1.1"/>
    <path d="m83 93 84 24 67-32-82-25-69 33Z" fill="url(#bookTop)" stroke="#5838ae" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="m83 93 84 24v9l-84-24v-9Z" fill="#a78cf6" stroke="#5838ae" stroke-width="2" stroke-linejoin="round"/>
    <path d="m167 117 67-32v9l-67 32v-9Z" fill="#eee1ff" stroke="#5838ae" stroke-width="2" stroke-linejoin="round"/>
    <path d="m173 120 55-26" stroke="#bdaceb" stroke-width="1.1"/>
    <path d="M151 88c-16-14-38-20-62-17l39-30c18-2 35 7 48 21 13-14 32-20 53-18l-37 33c-16-1-29 4-41 11Z" fill="#8565df" stroke="#51349f" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M151 84c-13-14-34-22-59-20l37-29c18-1 34 9 47 24l-25 25Z" fill="url(#pages)" stroke="#6b4bb1" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M151 84c12-15 28-23 50-23l31-28c-22-1-42 7-56 26l-25 25Z" fill="#f8edff" stroke="#6b4bb1" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="m151 84 25-25m-67 0 22-18m-13 21 20-17m-9 21 18-17m-9 22 16-16m27-1c10-10 22-15 35-16m-42 23c11-10 22-15 34-16m-42 23c11-10 20-14 32-16" stroke="#ad95d2" stroke-width="1.6" stroke-linecap="round"/>
    <path d="m196 62-9 9 2 8 6-5 5 1 8-9" fill="#f3a2b8" stroke="#b35a85" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="m57 45 2.8 7.2 7.2 2.8-7.2 2.8L57 65l-2.8-7.2L47 55l7.2-2.8L57 45Z" fill="#ffe2a1"/>
    <path d="m252 32 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#e8d8ff"/>
    <circle cx="266" cy="79" r="3" fill="#e6d4ff"/><circle cx="79" cy="36" r="2" fill="#f7d7b0"/>
  </svg>`;
}
function goalHero() {
  const mins = statistics[7]?.totalMinutes || 0, goal = workspace.profile.goalMinutes;
  const pct = percent(mins, goal);
  return '<section class="hero" aria-label="Weekly study goal"><div class="hero-copy">' +
    '<div class="hero-label">' + icon('target') + ' WEEKLY STUDY GOAL</div>' +
    '<div class="goal-value">' + duration(mins) + ' <span>/ ' + duration(goal) + ' goal</span></div>' +
    '<div class="goal-track" role="progressbar" aria-label="Weekly study goal" aria-valuenow="' + Math.min(100, pct) + '" aria-valuemin="0" aria-valuemax="100"><div class="goal-fill" style="width:' + Math.min(100, pct) + '%"></div></div>' +
    '<div class="goal-note">' + (pct >= 100 ? 'Goal reached in the last 7 days' : pct + '% complete in the last 7 days') + '</div></div>' + heroArt() + '</section>';
}
function metricCard(label, value, note, symbol, color) {
  return '<div class="metric-card ' + color + '"><div class="metric-top"><span class="metric-icon">' + icon(symbol) +
    '</span><span class="metric-label">' + esc(label) + '</span></div><div class="metric-value">' + esc(value) +
    '</div><div class="metric-note">' + note + '</div></div>';
}
function metrics(days = 7) {
  const stat = statistics[days];
  const completed = workspace.subjects.reduce((n,s) => n + topicCount(s), 0);
  const total = workspace.subjects.reduce((n,s) => n + s.topics.length, 0);
  const change = stat.previousMinutes ? Math.round((stat.totalMinutes / stat.previousMinutes - 1) * 100) : null;
  const comparison = change === null ? 'No previous period to compare' :
    '<span class="' + (change >= 0 ? 'positive' : 'negative') + '">' + (change > 0 ? '+' : '') + change + '%</span> vs previous ' + days + ' days';
  return '<div class="metric-grid">' +
    metricCard('Study time', duration(stat.totalMinutes), comparison, 'clock', 'violet') +
    metricCard('Topics completed', completed + ' / ' + total, percent(completed, total) + '% of all topics', 'checkCircle', 'teal') +
    metricCard('Study streak', stat.streak + (stat.streak === 1 ? ' day' : ' days'), 'Best streak: ' + stat.bestStreak + (stat.bestStreak === 1 ? ' day' : ' days'), 'flame', 'amber') +
    '</div>';
}
function rangeSelect(value, action) {
  return '<select class="select" aria-label="Study period" data-change="' + action + '">' +
    [7,30].map(n => '<option value="' + n + '"' + (value === n ? ' selected' : '') + '>Last ' + n + ' days</option>').join('') + '</select>';
}
function chartData(days) {
  const values = statistics[days].daily;
  if (days === 7) return values.map((minutes, i) => ({
    minutes, label: dateLabel(dateOffset(i - 6), { weekday: 'short' }),
    detail: dateLabel(dateOffset(i - 6), { weekday: 'long', month: 'short', day: 'numeric' })
  }));
  const groups = [];
  for (let i = 0; i < 30; i += 5) {
    const start = dateOffset(i - 29), end = dateOffset(i + 4 - 29);
    groups.push({ minutes: values.slice(i, i + 5).reduce((a,b) => a+b, 0),
      label: dateLabel(start), detail: dateLabel(start) + ' – ' + dateLabel(end) });
  }
  return groups;
}
function activityPanel(days, showSelect) {
  const data = chartData(days);
  const peak = Math.max(60, ...data.map(d => d.minutes));
  const step = Math.max(30, Math.ceil(peak / 3 / 30) * 30);
  const max = step * 3;
  const axis = [3,2,1,0].map(n => '<span>' + esc(n ? duration(n * step) : '0') + '</span>').join('');
  const bars = data.map((d,i) => '<div class="bar-item"><div class="bar-track">' +
    '<button type="button" class="bar-fill ' + (i === data.length-1 ? 'current' : '') + '" style="height:' + Math.max(1, d.minutes / max * 100) + '%" aria-label="' +
    esc(d.detail + ': ' + duration(d.minutes)) + '"><span class="bar-tooltip">' + esc(duration(d.minutes)) + '</span></button></div>' +
    '<div class="bar-label">' + esc(d.label) + '</div></div>').join('');
  return '<section class="panel">' + panelHead('Study activity', days === 7 ? 'Time studied per day' : 'Time studied in 5-day intervals',
    showSelect ? rangeSelect(days, 'chart-range') : '') +
    '<div class="bar-chart"><div class="axis-labels">' + axis + '</div><div class="plot-wrap">' +
    '<div class="plot-grid">' + '<span class="grid-line"></span>'.repeat(4) + '</div><div class="bar-columns">' + bars + '</div></div></div>' +
    '<div class="chart-footer"><span class="legend-dot violet"></span> Study time</div></section>';
}
function breakdownPanel(days) {
  const stat = statistics[days];
  const subjects = stat.subjects.map(item => ({ ...item, subject: subjectById(item.id) })).filter(x => x.subject && x.minutes > 0);
  const circumference = 2 * Math.PI * 53;
  let offset = 0;
  const arcs = subjects.map(item => {
    const length = stat.totalMinutes ? item.minutes / stat.totalMinutes * circumference : 0;
    const visible = Math.max(0, length - (subjects.length > 1 ? 3 : 0));
    const arc = '<circle class="' + item.subject.color + '" cx="68" cy="68" r="53" stroke="var(--accent)" stroke-width="19" fill="none" stroke-dasharray="' +
      visible + ' ' + (circumference-visible) + '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 68 68)"/>';
    offset += length;
    return arc;
  }).join('');
  const legend = subjects.length ? subjects.map(item => '<div class="legend-row ' + item.subject.color + '">' +
    '<span class="legend-dot"></span><span class="legend-name" title="' + esc(item.subject.name) + '">' + esc(item.subject.name) +
    '</span><span class="legend-percent">' + percent(item.minutes, stat.totalMinutes) + '%</span></div>').join('') :
    '<p class="panel-subtitle">Log a session to see your breakdown.</p>';
  return '<section class="panel">' + panelHead('Subject breakdown', 'Share of study time · last ' + days + ' days') +
    '<div class="donut-layout"><div class="donut" role="img" aria-label="' + esc('Study time by subject, ' + duration(stat.totalMinutes) + ' total') + '">' +
    '<svg viewBox="0 0 136 136" aria-hidden="true"><circle cx="68" cy="68" r="53" fill="none" stroke="#eeedf5" stroke-width="19"/>' + arcs + '</svg>' +
    '<div class="donut-center"><span class="donut-value">' + duration(stat.totalMinutes) + '</span><span class="donut-caption">Total time</span></div></div>' +
    '<div class="donut-legend">' + legend + '</div></div></section>';
}
function checkButton(done, action, key, label, subject = '') {
  return '<button type="button" class="check ' + (done ? 'checked' : '') + '" role="checkbox" aria-checked="' + done +
    '" aria-label="' + esc(label) + '" data-action="' + action + '" data-id="' + esc(key) + '" data-subject="' + esc(subject) + '">' + (done ? icon('check') : '') + '</button>';
}
function taskRow(task, detailed = false) {
  const subject = subjectById(task.subjectId);
  const meta = (subject ? subject.name + ' · ' : '') + (task.date === today() ? 'Today' : dateLabel(task.date));
  return '<div class="task-row">' + checkButton(task.done, 'toggle-task', task.id, (task.done ? 'Mark incomplete: ' : 'Complete: ') + task.title) +
    '<div class="row-body"><div class="row-title ' + (task.done ? 'done' : '') + '">' + esc(task.title) + '</div>' +
    '<div class="row-meta">' + esc(meta) + '</div></div>' +
    (detailed ? iconButton('Edit task', 'edit-task', 'edit', 'data-id="' + esc(task.id) + '"') : '') + '</div>';
}
function emptyState(symbol, message, action = '') {
  return '<div class="empty">' + icon(symbol) + '<p>' + esc(message) + '</p>' + action + '</div>';
}
function progressRow(s) {
  const done = topicCount(s), pct = percent(done, s.topics.length);
  return '<div class="progress-row ' + s.color + '"><span class="subject-icon">' + icon(s.icon) + '</span>' +
    '<div class="row-body"><div class="progress-meta"><button class="text-button" style="color:var(--ink);font-size:14px" data-action="open-subject" data-id="' + esc(s.id) + '">' +
    esc(s.name) + '</button><span class="progress-percent">' + pct + '%</span></div><div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div></div></div>';
}
function overviewPage() {
  const tasks = workspace.tasks.filter(t => t.date === today()).sort((a,b) => Number(a.done) - Number(b.done)).slice(0, 5);
  const subjects = workspace.subjects.slice(0, 5);
  return heading('Study overview', 'Your study progress and plans at a glance.', button('Log study session', 'new-session', 'plus', 'btn-primary')) +
    goalHero() + metrics(7) + '<div class="chart-grid">' + activityPanel(chartDays, true) + breakdownPanel(chartDays) + '</div>' +
    '<div class="lower-grid"><section class="panel">' + panelHead("Today's checklist", 'Tasks scheduled for today', textButton('View all', 'go-checklist')) +
    (tasks.length ? '<div class="task-list">' + tasks.map(t => taskRow(t)).join('') + '</div>' :
      emptyState('checklist', 'No tasks scheduled for today.', button('Add task', 'new-task', 'plus', 'btn-secondary'))) +
    '</section><section class="panel">' + panelHead('Subject progress', 'Topics completed by subject', textButton('View all', 'go-subjects')) +
    (subjects.length ? '<div class="progress-list">' + subjects.map(progressRow).join('') + '</div>' :
      emptyState('book', 'Add a subject to start your roadmap.', button('Add subject', 'new-subject', 'plus', 'btn-secondary'))) + '</section></div>';
}
function subjectCard(s) {
  const done = topicCount(s), pct = percent(done, s.topics.length);
  return '<article class="subject-card ' + s.color + '"><div class="subject-card-head"><span class="subject-icon">' + icon(s.icon) +
    '</span><div class="row-body"><h3>' + esc(s.name) + '</h3><p class="row-meta">' + done + ' of ' + s.topics.length + ' topics completed</p></div>' +
    iconButton('Edit subject', 'edit-subject', 'edit', 'data-id="' + esc(s.id) + '"') + '</div>' +
    '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
    '<div class="subject-card-foot"><span class="row-meta">' + duration(subjectTime(s.id)) + ' studied</span>' +
    textButton('Open subject', 'open-subject', 'arrow', 'data-id="' + esc(s.id) + '"') + '</div></article>';
}
function subjectsPage() {
  return heading('My subjects', 'Organize topics and track progress for each subject.', button('Add subject', 'new-subject', 'plus', 'btn-primary')) +
    (workspace.subjects.length ? '<div class="subject-grid">' + workspace.subjects.map(subjectCard).join('') + '</div>' :
      '<section class="panel">' + emptyState('book', 'Create your first subject to start tracking topics.', button('Add subject', 'new-subject', 'plus', 'btn-primary')) + '</section>');
}
function topicRow(t, subject) {
  return '<div class="topic-row">' + checkButton(t.done, 'toggle-topic', t.id, (t.done ? 'Mark incomplete: ' : 'Complete: ') + t.name, subject.id) +
    '<div class="row-body"><div class="row-title ' + (t.done ? 'done' : '') + '">' + esc(t.name) + '</div></div>' +
    iconButton('Edit topic', 'edit-topic', 'edit', 'data-id="' + esc(t.id) + '" data-subject="' + esc(subject.id) + '"') + '</div>';
}
function subjectDetail() {
  const s = subjectById(selectedSubject);
  if (!s) return subjectsPage();
  const done = topicCount(s), pct = percent(done, s.topics.length);
  const actions = '<div class="toolbar-group">' + button('Edit subject', 'edit-subject', 'edit', 'btn-secondary', 'data-id="' + esc(s.id) + '"') +
    button('Log session', 'new-session', 'plus', 'btn-primary', 'data-subject="' + esc(s.id) + '"') + '</div>';
  return '<div class="toolbar">' + textButton('All subjects', 'go-subjects', 'back') + '</div>' +
    heading(s.name, 'Your topic checklist and study progress.', actions) +
    '<section class="panel ' + s.color + '">' + panelHead('Subject progress', done + ' of ' + s.topics.length + ' topics completed',
      '<span class="progress-percent">' + pct + '%</span>') +
    '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
    '<div class="subject-stats"><span>' + icon('clock') + duration(subjectTime(s.id)) + ' studied</span><span>' + icon(s.icon) + esc(s.name) + '</span></div></section>' +
    '<section class="panel section-gap">' + panelHead('Topic checklist', 'Check off topics as you finish them.',
      button('Add topic', 'new-topic', 'plus', 'btn-secondary', 'data-subject="' + esc(s.id) + '"')) +
    (s.topics.length ? '<div class="topic-list">' + s.topics.map(t => topicRow(t,s)).join('') + '</div>' :
      emptyState('checklist', 'Add a topic to build your checklist.')) +
    '<div class="section-gap">' + textButton('Open roadmap', 'open-roadmap', 'route', 'data-id="' + esc(s.id) + '"') + '</div></section>';
}
function subjectSelect(current, change) {
  return '<select class="select" data-change="' + change + '" aria-label="Select subject">' +
    workspace.subjects.map(s => '<option value="' + esc(s.id) + '"' + (s.id === current ? ' selected' : '') + '>' + esc(s.name) + '</option>').join('') + '</select>';
}
function roadmapsPage() {
  if (!workspace.subjects.length) return heading('Study roadmaps', 'Follow your topics through each learning stage.') +
    '<section class="panel">' + emptyState('route', 'Add a subject to create a roadmap.', button('Add subject', 'new-subject', 'plus', 'btn-primary')) + '</section>';
  const s = subjectById(selectedSubject) || workspace.subjects[0];
  selectedSubject = s.id;
  return heading('Study roadmaps', 'Follow your topics from foundations to mastery.',
    button('Add topic', 'new-topic', 'plus', 'btn-primary', 'data-subject="' + esc(s.id) + '"')) +
    '<div class="toolbar"><div class="toolbar-group"><span class="field-label">Subject</span>' + subjectSelect(s.id, 'roadmap-subject') + '</div>' +
    '<span class="progress-percent ' + s.color + '">' + topicCount(s) + ' / ' + s.topics.length + ' completed</span></div>' +
    '<div class="phase-grid ' + s.color + '">' + phases.map((phase, i) => {
      const topics = s.topics.filter(t => t.phase === i);
      return '<section class="phase-card"><div class="phase-number">0' + (i+1) + '</div><h2>' + phase + '</h2>' +
        '<p class="panel-subtitle">' + topics.filter(t => t.done).length + ' of ' + topics.length + ' completed</p>' +
        '<div class="topic-list section-gap">' + (topics.length ? topics.map(t => topicRow(t,s)).join('') : '<p class="panel-subtitle">No topics yet.</p>') + '</div>' +
        '<div class="section-gap">' + textButton('Add topic', 'new-topic', 'plus', 'data-subject="' + esc(s.id) + '" data-phase="' + i + '"') + '</div></section>';
    }).join('') + '</div>';
}
function checklistPage() {
  const tasks = workspace.tasks.filter(t => taskFilter === 'all' || (taskFilter === 'today' ? t.date === today() : t.date > today()))
    .sort((a,b) => a.date.localeCompare(b.date) || Number(a.done) - Number(b.done));
  return heading('Study checklist', 'Plan daily tasks and check them off as you study.', button('Add task', 'new-task', 'plus', 'btn-primary')) +
    '<section class="panel">' + panelHead('Tasks', tasks.filter(t => t.done).length + ' of ' + tasks.length + ' completed',
    '<select class="select" aria-label="Filter tasks" data-change="task-filter">' +
    [['today','Today'],['upcoming','Upcoming'],['all','All tasks']].map(([key,label]) => '<option value="' + key + '"' + (key === taskFilter ? ' selected' : '') + '>' + label + '</option>').join('') + '</select>') +
    (tasks.length ? '<div class="task-list">' + tasks.map(t => taskRow(t,true)).join('') + '</div>' :
      emptyState('checklist', 'No tasks in this view.', button('Add task', 'new-task', 'plus', 'btn-secondary'))) + '</section>';
}
function analyticsPage() {
  return heading('Study analytics', 'Explore your study time and learning progress.',
    rangeSelect(analyticsDays, 'analytics-range')) +
    metrics(analyticsDays) + '<div class="chart-grid">' + activityPanel(analyticsDays, false) + breakdownPanel(analyticsDays) + '</div>' +
    '<section class="panel section-gap">' + panelHead('Topic progress', 'Completion across all subjects', textButton('My subjects', 'go-subjects')) +
    (workspace.subjects.length ? '<div class="progress-list">' + workspace.subjects.map(progressRow).join('') + '</div>' :
      emptyState('book', 'Add a subject to see topic progress.')) + '</section>';
}
let logLimit = 50;
function logPage() {
  const sessions = workspace.sessions.filter(s => logFilter === 'all' || s.subjectId === logFilter)
    .sort((a,b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const visible = sessions.slice(0, logLimit);
  const total = sessions.reduce((n,s) => n+s.minutes, 0);
  const groups = new Map();
  visible.forEach(s => { if (!groups.has(s.date)) groups.set(s.date, []); groups.get(s.date).push(s); });
  const filter = '<select class="select" aria-label="Filter study log by subject" data-change="log-filter"><option value="all">All subjects</option>' +
    workspace.subjects.map(s => '<option value="' + esc(s.id) + '"' + (s.id === logFilter ? ' selected' : '') + '>' + esc(s.name) + '</option>').join('') + '</select>';
  const rows = Array.from(groups, ([date, entries]) => '<div class="log-date">' + esc(dateLabel(date, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })) + '</div>' +
    entries.map(entry => {
      const s = subjectById(entry.subjectId), t = s?.topics.find(topic => topic.id === entry.topicId);
      if (!s) return '';
      return '<div class="log-row ' + s.color + '"><span class="subject-icon">' + icon(s.icon) + '</span>' +
        '<div class="row-body"><div class="row-title">' + esc(s.name) + '</div><div class="row-meta">' + esc(t?.name || 'Study session') + '</div></div>' +
        '<span class="log-duration">' + duration(entry.minutes) + '</span>' +
        iconButton('Edit session', 'edit-session', 'edit', 'data-id="' + esc(entry.id) + '"') +
        iconButton('Delete session', 'delete-session', 'trash', 'data-id="' + esc(entry.id) + '"') + '</div>';
    }).join('')).join('');
  return heading('Study log', 'Review the sessions you have recorded.', button('Log study session', 'new-session', 'plus', 'btn-primary')) +
    '<section class="panel">' + panelHead('Session history', sessions.length + ' sessions · ' + duration(total), filter) +
    (visible.length ? rows : emptyState('clock', 'No study sessions in this view.', button('Log session', 'new-session', 'plus', 'btn-secondary'))) +
    (sessions.length > logLimit ? '<div class="section-gap">' + button('Show more', 'more-logs', 'plus', 'btn-secondary') + '</div>' : '') + '</section>';
}
function settingsPage() {
  return heading('Workspace settings', 'Personalize your study workspace.') +
    '<section class="panel settings-panel">' + panelHead('Your workspace', 'Update your name and rolling weekly goal.') +
    '<form id="settings-form"><label class="form-field">Display name<input name="name" maxlength="40" required value="' + esc(workspace.profile.name) + '"></label>' +
    '<label class="form-field">Weekly goal in hours<input name="goal" type="number" min="0.5" max="168" step="0.5" required value="' + workspace.profile.goalMinutes / 60 + '"></label>' +
    '<div class="setting-actions"><button class="btn btn-primary" type="submit">Save settings</button></div></form>' +
    '<div class="setting-divider"></div><h3>Workspace data</h3><p class="panel-subtitle">' +
    (workspace.demo ? 'This workspace includes sample study data. Clear it when you are ready to start fresh.' : 'Manage the data stored on this computer.') + '</p>' +
    '<div class="setting-actions section-gap">' + button('Export data', 'export-data', 'layers', 'btn-secondary') +
    button('Import data', 'import-data', 'plus', 'btn-secondary') +
    button('Load sample data', 'reset-sample', 'reset', 'btn-secondary') + button('Clear workspace', 'clear-workspace', 'trash', 'btn-secondary') + '</div></section>';
}
function validImport(w) {
  const validId = x => typeof x === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(x);
  const validText = (x, max) => typeof x === 'string' && x.trim().length > 0 && x.length <= max;
  const validDate = x => {
    if (typeof x !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(x) || x < '1900-01-01') return false;
    const d = new Date(x + 'T00:00:00Z');
    return !Number.isNaN(d.valueOf()) && d.toISOString().slice(0, 10) === x;
  };
  if (!w || w.version !== 1 || !w.profile || !validText(w.profile.name, 40) ||
      !Number.isInteger(w.profile.goalMinutes) || w.profile.goalMinutes < 30 || w.profile.goalMinutes > 10080 ||
      !Array.isArray(w.subjects) || w.subjects.length > 100 ||
      !Array.isArray(w.sessions) || w.sessions.length > 25000 ||
      !Array.isArray(w.tasks) || w.tasks.length > 10000) return false;
  const subjects = new Map();
  for (const s of w.subjects) {
    if (!s || !validId(s.id) || subjects.has(s.id) || !validText(s.name, 60) || !colors.includes(s.color) ||
        !subjectIcons.includes(s.icon) || !Array.isArray(s.topics) || s.topics.length > 200) return false;
    const topics = new Set();
    for (const t of s.topics) {
      if (!t || !validId(t.id) || topics.has(t.id) || !validText(t.name, 120) ||
          ![0,1,2].includes(t.phase) || typeof t.done !== 'boolean') return false;
      topics.add(t.id);
    }
    subjects.set(s.id, topics);
  }
  const sessions = new Set(), tasks = new Set();
  for (const s of w.sessions) {
    if (!s || !validId(s.id) || sessions.has(s.id) || !subjects.has(s.subjectId) ||
        (s.topicId && !subjects.get(s.subjectId).has(s.topicId)) || !validDate(s.date) ||
        !Number.isInteger(s.minutes) || s.minutes < 1 || s.minutes > 1440) return false;
    sessions.add(s.id);
  }
  for (const t of w.tasks) {
    if (!t || !validId(t.id) || tasks.has(t.id) || !validText(t.title, 120) ||
        (t.subjectId && !subjects.has(t.subjectId)) || !validDate(t.date) || typeof t.done !== 'boolean') return false;
    tasks.add(t.id);
  }
  return true;
}
function importData() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json,application/json';
  input.addEventListener('change', async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      if (file.size > 4 * 1024 * 1024) throw new Error('Too large');
      const data = JSON.parse(await file.text());
      if (!validImport(data)) throw new Error('Invalid workspace');
      confirmAction('Import workspace?', 'This replaces the current subjects, sessions, tasks, and settings with the selected backup.', 'import-workspace', { data }, 'Import workspace');
    } catch { toast('Choose a valid STUDY TRACK workspace JSON file.'); }
  }, { once: true });
  input.click();
}
function render() {
  if (!workspace || !statistics[7] || !statistics[30]) return;
  const currentFocus = document.activeElement;
  const focusAction = currentFocus?.dataset?.action, focusId = currentFocus?.dataset?.id;
  const pages = { overview: overviewPage, subjects: subjectsPage, subject: subjectDetail, roadmaps: roadmapsPage,
    checklist: checklistPage, analytics: analyticsPage, log: logPage, settings: settingsPage };
  const body = (pages[page] || overviewPage)();
  $('#app').innerHTML = sidebar() + '<div class="main-shell"><header class="topbar">' +
    '<button type="button" class="icon-button mobile-menu" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="' + sidebarOpen + '" data-action="open-menu">' + icon('menu') + '</button>' +
    '<div class="crumbs"><span class="crumb-parent">Workspace</span>' + icon('chevron') +
    '<span class="crumb-current">' + esc(pageNames[page] || 'Overview') + '</span></div>' +
    '<div class="top-right">' + (workspace.demo ? '<button class="sample-link" data-action="go-settings">Sample data</button>' : '') +
    '<div class="top-date">' + icon('calendar') + esc(dateLabel(today(), { weekday: 'short', month: 'short', day: 'numeric' })) + '</div></div>' +
    '</header><main class="main-content" id="main-content">' + body + '</main></div>';
  if (focusAction && !modalContext) {
    const candidates = document.querySelectorAll('[data-action]');
    const target = Array.from(candidates).find(el => el.dataset.action === focusAction && el.dataset.id === focusId);
    if (target) target.focus({ preventScroll: true });
  }
}
function route() {
  const [key, keyId] = location.hash.slice(1).split('/');
  page = Object.hasOwn(pageNames, key) ? key : 'overview';
  selectedSubject = keyId || null;
  if (page === 'subject' && !subjectById(selectedSubject)) page = 'subjects';
  sidebarOpen = false;
  render();
}
function navigate(key, keyId = '') {
  const hash = '#' + key + (keyId ? '/' + keyId : '');
  if (location.hash === hash) { sidebarOpen = false; route(); }
  else location.hash = hash;
  window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', () => { if (workspace) route(); });

let timer = { remaining: 1500, endsAt: 0 };
try {
  const stored = JSON.parse(localStorage.getItem('study-track-timer') || 'null');
  if (stored && Number.isFinite(stored.remaining) && Number.isFinite(stored.endsAt)) timer = stored;
} catch {}
function saveTimer() {
  try { localStorage.setItem('study-track-timer', JSON.stringify(timer)); } catch {}
}
function timerRemaining() {
  return timer.endsAt ? Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000)) : timer.remaining;
}
function timerCard() {
  const remaining = timerRemaining();
  return '<div class="timer-card"><div class="timer-label">' + icon('timer') + 'Focus timer</div>' +
    '<div class="timer-row"><span class="timer-value">' + pad(Math.floor(remaining/60)) + ':' + pad(remaining%60) + '</span>' +
    '<div class="timer-actions">' + ((timer.endsAt || remaining !== 1500) ?
      '<button class="timer-button secondary" data-action="timer-reset" aria-label="Reset focus timer">' + icon('reset') + '</button>' : '') +
    '<button class="timer-button" data-action="timer-toggle" aria-label="' + (timer.endsAt ? 'Pause' : 'Start') + ' focus timer">' +
    icon(timer.endsAt ? 'pause' : 'play') + '</button></div></div><div class="timer-hint">25-minute focus session</div></div>';
}
function updateTimerCard() { if ($('#timer-card')) $('#timer-card').innerHTML = timerCard(); }
setInterval(() => {
  if (!timer.endsAt) return;
  if (timerRemaining() === 0) {
    timer = { remaining: 0, endsAt: 0 }; saveTimer(); updateTimerCard();
    if (workspace) toast('Focus session complete. You can log it now.');
  } else {
    const value = $('.timer-value'), remaining = timerRemaining();
    if (value) value.textContent = pad(Math.floor(remaining/60)) + ':' + pad(remaining%60);
  }
}, 1000);

let modalReturnFocus = null;
function openModal(title, content, kind, context = {}, submitLabel = 'Save', danger = false) {
  modalReturnFocus = document.activeElement;
  modalContext = { kind, ...context };
  $('#modal-root').innerHTML = '<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
    '<div class="modal-head"><h2 id="modal-title">' + esc(title) + '</h2>' + iconButton('Close dialog', 'close-modal', 'close') + '</div>' +
    '<form id="modal-form">' + content + '<div class="form-error" role="alert" hidden></div>' +
    '<div class="modal-actions">' + button('Cancel', 'close-modal', '', 'btn-secondary') +
    '<button type="submit" class="btn ' + (danger ? 'btn-danger' : 'btn-primary') + '">' + esc(submitLabel) + '</button></div></form></section></div>';
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => {
    const target = $('#modal-form input:not([type=radio]):not([type=checkbox]), #modal-form select, #modal-form button[type=submit]');
    target?.focus();
  });
}
function closeModal() {
  $('#modal-root').innerHTML = '';
  document.body.style.overflow = '';
  modalContext = null;
  if (modalReturnFocus?.isConnected) modalReturnFocus.focus({ preventScroll: true });
  modalReturnFocus = null;
}
function modalError(message) {
  const el = $('.form-error');
  if (el) { el.textContent = message; el.hidden = false; }
}
function subjectOptions(selected, allowNone = false) {
  return (allowNone ? '<option value="">No subject</option>' : '') +
    workspace.subjects.map(s => '<option value="' + esc(s.id) + '"' + (s.id === selected ? ' selected' : '') + '>' + esc(s.name) + '</option>').join('');
}
function subjectModal(key = '') {
  const s = subjectById(key);
  const color = s?.color || colors[workspace.subjects.length % colors.length];
  const content = '<label class="form-field">Subject name<input name="name" maxlength="60" required placeholder="e.g. Chemistry" value="' + esc(s?.name || '') + '"></label>' +
    '<div class="form-field">Color<div class="color-options">' + colors.map(c => '<label class="color-option ' + c + '">' +
      '<input type="radio" name="color" value="' + c + '" aria-label="' + c + '"' + (c === color ? ' checked' : '') + '><span class="color-swatch"></span></label>').join('') + '</div></div>' +
    '<label class="form-field">Subject icon<select name="icon">' + subjectIcons.map(i => '<option value="' + i + '"' +
      (i === (s?.icon || 'book') ? ' selected' : '') + '>' + esc(i[0].toUpperCase() + i.slice(1)) + '</option>').join('') + '</select></label>' +
    (s ? '<div>' + button('Delete subject', 'confirm-delete-subject', 'trash', 'btn-secondary', 'data-id="' + esc(s.id) + '"') + '</div>' : '');
  openModal(s ? 'Edit subject' : 'Add subject', content, 'subject', { id: key }, s ? 'Save subject' : 'Add subject');
}
function topicModal(subjectId, topicId = '', phase = 0) {
  const s = subjectById(subjectId);
  if (!s) return;
  const t = s.topics.find(x => x.id === topicId);
  const content = '<p class="modal-description">Subject · ' + esc(s.name) + '</p>' +
    '<label class="form-field">Topic name<input name="name" maxlength="120" required placeholder="e.g. Practice equations" value="' + esc(t?.name || '') + '"></label>' +
    '<label class="form-field">Roadmap stage<select name="phase">' + phases.map((p,i) => '<option value="' + i + '"' +
      (i === (t?.phase ?? Number(phase)) ? ' selected' : '') + '>' + p + '</option>').join('') + '</select></label>' +
    (t ? '<div>' + button('Delete topic', 'confirm-delete-topic', 'trash', 'btn-secondary',
      'data-id="' + esc(t.id) + '" data-subject="' + esc(s.id) + '"') + '</div>' : '');
  openModal(t ? 'Edit topic' : 'Add topic', content, 'topic', { subjectId, id: topicId }, t ? 'Save topic' : 'Add topic');
}
function taskModal(key = '') {
  const t = workspace.tasks.find(x => x.id === key);
  const content = '<label class="form-field">Task<input name="title" maxlength="120" required placeholder="e.g. Review chapter notes" value="' + esc(t?.title || '') + '"></label>' +
    '<label class="form-field">Subject<select name="subjectId">' + subjectOptions(t?.subjectId || '', true) + '</select></label>' +
    '<label class="form-field">Date<input name="date" type="date" min="1900-01-01" max="9999-12-31" required value="' + esc(t?.date || today()) + '"></label>' +
    (t ? '<div>' + button('Delete task', 'confirm-delete-task', 'trash', 'btn-secondary', 'data-id="' + esc(t.id) + '"') + '</div>' : '');
  openModal(t ? 'Edit task' : 'Add task', content, 'task', { id: key }, t ? 'Save task' : 'Add task');
}
function topicOptions(subjectId, selected = '') {
  const s = subjectById(subjectId);
  return '<option value="">No topic selected</option>' + (s?.topics || []).map(t => '<option value="' + esc(t.id) + '"' +
    (t.id === selected ? ' selected' : '') + '>' + esc(t.name) + '</option>').join('');
}
function sessionModal(subjectId = '', minutes = 30, sessionId = '') {
  if (!workspace.subjects.length) { toast('Add a subject before logging a session.'); subjectModal(); return; }
  const session = workspace.sessions.find(s => s.id === sessionId);
  if (session) { subjectId = session.subjectId; minutes = session.minutes; }
  const selected = subjectById(subjectId)?.id || workspace.subjects[0].id;
  const content = '<label class="form-field">Subject<select name="subjectId" data-change="session-subject">' + subjectOptions(selected) + '</select></label>' +
    '<label class="form-field">Topic (optional)<select name="topicId" id="session-topic">' + topicOptions(selected, session?.topicId) + '</select></label>' +
    '<label class="form-field">Study date<input type="date" name="date" required min="1900-01-01" max="' + today() + '" value="' + esc(session?.date || today()) + '"></label>' +
    '<div class="form-grid"><label class="form-field">Hours<input name="hours" type="number" min="0" max="24" required value="' + Math.floor(minutes/60) + '"></label>' +
    '<label class="form-field">Minutes<input name="minutes" type="number" min="0" max="59" required value="' + (minutes%60) + '"></label></div>' +
    '<label class="form-check"><input type="checkbox" name="completeTopic" id="complete-topic"' + (session?.topicId ? '' : ' disabled') + '> Mark selected topic complete</label>';
  openModal(session ? 'Edit study session' : 'Log study session', content, 'session', { id: sessionId }, 'Save session');
}
function confirmAction(title, message, kind, context = {}, label = 'Delete') {
  openModal(title, '<p class="modal-description">' + esc(message) + '</p>', kind, context, label, true);
}

document.addEventListener('click', event => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action, key = target.dataset.id || '', subject = target.dataset.subject || '';
  if (action === 'backdrop' && event.target !== target) return;
  if (action === 'retry') { boot(); return; }
  if (!workspace) return;
  switch (action) {
    case 'navigate': navigate(target.dataset.page); break;
    case 'go-checklist': navigate('checklist'); break;
    case 'go-subjects': navigate('subjects'); break;
    case 'go-settings': navigate('settings'); break;
    case 'open-subject': navigate('subject', key); break;
    case 'open-roadmap': navigate('roadmaps', key); break;
    case 'open-menu':
      sidebarOpen = true; render(); requestAnimationFrame(() => $('.sidebar .nav-link.active')?.focus()); break;
    case 'close-menu':
      sidebarOpen = false; render(); requestAnimationFrame(() => $('.mobile-menu')?.focus()); break;
    case 'new-subject': subjectModal(); break;
    case 'edit-subject': subjectModal(key); break;
    case 'new-topic': topicModal(subject, '', Number(target.dataset.phase || 0)); break;
    case 'edit-topic': topicModal(subject, key); break;
    case 'new-task': taskModal(); break;
    case 'edit-task': taskModal(key); break;
    case 'new-session': sessionModal(subject); break;
    case 'edit-session': sessionModal('', 30, key); break;
    case 'close-modal':
    case 'backdrop': closeModal(); break;
    case 'toggle-task': {
      const task = workspace.tasks.find(t => t.id === key);
      if (task) changeWorkspace(() => { task.done = !task.done; }, task.done ? 'Task updated' : 'Task completed');
      break;
    }
    case 'toggle-topic': {
      const topic = subjectById(subject)?.topics.find(t => t.id === key);
      if (topic) changeWorkspace(() => { topic.done = !topic.done; }, topic.done ? 'Topic updated' : 'Topic completed');
      break;
    }
    case 'confirm-delete-subject':
      confirmAction('Delete subject?', 'This removes the subject, its topics, its study sessions, and its tasks.', 'delete-subject', { id: key }); break;
    case 'confirm-delete-topic':
      confirmAction('Delete topic?', 'The topic will be removed. Study sessions linked to it will be kept without a topic.', 'delete-topic', { id: key, subjectId: subject }); break;
    case 'confirm-delete-task':
      confirmAction('Delete task?', 'This task will be removed from your checklist.', 'delete-task', { id: key }); break;
    case 'delete-session':
      confirmAction('Delete study session?', 'This session will be removed from your study totals and charts.', 'delete-session', { id: key }); break;
    case 'clear-workspace':
      confirmAction('Clear workspace?', 'All subjects, topics, study sessions, and tasks will be removed. Your settings will be kept.', 'clear-workspace', {}, 'Clear workspace'); break;
    case 'reset-sample':
      confirmAction('Load sample data?', 'This replaces the current workspace with a fresh set of sample subjects, sessions, and tasks.', 'reset-sample', {}, 'Load sample data'); break;
    case 'import-data': importData(); break;
    case 'more-logs': logLimit += 50; render(); break;
    case 'timer-toggle':
      if (timer.endsAt) timer = { remaining: timerRemaining(), endsAt: 0 };
      else { const remaining = timer.remaining || 1500; timer = { remaining, endsAt: Date.now() + remaining * 1000 }; }
      saveTimer(); updateTimerCard(); break;
    case 'timer-reset': timer = { remaining: 1500, endsAt: 0 }; saveTimer(); updateTimerCard(); break;
    case 'export-data': {
      const blob = new Blob([JSON.stringify(workspace, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = 'study-track-' + today() + '.json'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      break;
    }
  }
});

document.addEventListener('change', event => {
  const el = event.target;
  switch (el.dataset.change) {
    case 'chart-range': chartDays = Number(el.value); render(); break;
    case 'analytics-range': analyticsDays = Number(el.value); render(); break;
    case 'roadmap-subject': navigate('roadmaps', el.value); break;
    case 'task-filter': taskFilter = el.value; render(); break;
    case 'log-filter': logFilter = el.value; logLimit = 50; render(); break;
    case 'session-subject':
      $('#session-topic').innerHTML = topicOptions(el.value);
      $('#complete-topic').checked = false;
      $('#complete-topic').disabled = true;
      break;
  }
  if (el.id === 'session-topic') {
    $('#complete-topic').disabled = !el.value;
    if (!el.value) $('#complete-topic').checked = false;
  }
});

document.addEventListener('submit', event => {
  if (event.target.id === 'settings-form') {
    event.preventDefault();
    const data = new FormData(event.target), name = String(data.get('name')).trim();
    const goal = Math.round(Number(data.get('goal')) * 60);
    if (!name || goal < 30 || goal > 10080) { toast('Enter a name and a valid weekly goal.'); return; }
    changeWorkspace(w => { w.profile = { name, goalMinutes: goal }; }, 'Settings saved');
    return;
  }
  if (event.target.id !== 'modal-form' || !modalContext) return;
  event.preventDefault();
  const data = new FormData(event.target), context = { ...modalContext };
  const value = name => String(data.get(name) || '').trim();
  if (context.kind === 'subject' && !value('name')) return modalError('Enter a subject name.');
  if (context.kind === 'topic' && !value('name')) return modalError('Enter a topic name.');
  if (context.kind === 'task' && !value('title')) return modalError('Enter a task name.');
  if (context.kind === 'session') {
    const minutes = Number(data.get('hours')) * 60 + Number(data.get('minutes'));
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) return modalError('Enter a duration between 1 minute and 24 hours.');
    if (!subjectById(value('subjectId')) || !value('date') || value('date') > today()) return modalError('Choose a subject and a date up to today.');
  }
  closeModal();
  switch (context.kind) {
    case 'subject':
      changeWorkspace(w => {
        const fields = { name: value('name'), color: value('color'), icon: value('icon') };
        const s = w.subjects.find(x => x.id === context.id);
        if (s) Object.assign(s, fields);
        else w.subjects.push({ id: id(), ...fields, topics: [] });
      }, context.id ? 'Subject updated' : 'Subject added');
      break;
    case 'topic':
      changeWorkspace(w => {
        const s = w.subjects.find(x => x.id === context.subjectId);
        if (!s) return;
        const fields = { name: value('name'), phase: Number(value('phase')) };
        const t = s.topics.find(x => x.id === context.id);
        if (t) Object.assign(t, fields);
        else s.topics.push({ id: id(), ...fields, done: false });
      }, context.id ? 'Topic updated' : 'Topic added');
      break;
    case 'task':
      changeWorkspace(w => {
        const fields = { title: value('title'), subjectId: value('subjectId'), date: value('date') };
        const t = w.tasks.find(x => x.id === context.id);
        if (t) Object.assign(t, fields);
        else w.tasks.push({ id: id(), ...fields, done: false });
      }, context.id ? 'Task updated' : 'Task added');
      break;
    case 'session':
      changeWorkspace(w => {
        const subjectId = value('subjectId'), topicId = value('topicId');
        const fields = { subjectId, topicId, date: value('date'), minutes: Number(data.get('hours')) * 60 + Number(data.get('minutes')) };
        const session = w.sessions.find(s => s.id === context.id);
        if (session) Object.assign(session, fields);
        else w.sessions.push({ id: id(), ...fields });
        if (topicId && data.has('completeTopic')) {
          const topic = w.subjects.find(s => s.id === subjectId)?.topics.find(t => t.id === topicId);
          if (topic) topic.done = true;
        }
      }, context.id ? 'Study session updated' : 'Study session logged');
      break;
    case 'delete-subject':
      changeWorkspace(w => {
        w.subjects = w.subjects.filter(s => s.id !== context.id);
        w.sessions = w.sessions.filter(s => s.subjectId !== context.id);
        w.tasks = w.tasks.filter(t => t.subjectId !== context.id);
        if (logFilter === context.id) logFilter = 'all';
      }, 'Subject deleted');
      if (page === 'subject' || page === 'roadmaps') navigate('subjects');
      break;
    case 'delete-topic':
      changeWorkspace(w => {
        const s = w.subjects.find(x => x.id === context.subjectId);
        if (s) s.topics = s.topics.filter(t => t.id !== context.id);
        w.sessions.forEach(session => { if (session.subjectId === context.subjectId && session.topicId === context.id) session.topicId = ''; });
      }, 'Topic deleted');
      break;
    case 'delete-task':
      changeWorkspace(w => { w.tasks = w.tasks.filter(t => t.id !== context.id); }, 'Task deleted'); break;
    case 'delete-session':
      changeWorkspace(w => { w.sessions = w.sessions.filter(s => s.id !== context.id); }, 'Session deleted'); break;
    case 'clear-workspace':
      changeWorkspace(w => { w.subjects = []; w.sessions = []; w.tasks = []; w.demo = false; logFilter = 'all'; }, 'Workspace cleared');
      break;
    case 'reset-sample':
      changeWorkspace(w => { Object.assign(w, sampleWorkspace()); logFilter = 'all'; }, 'Sample workspace loaded');
      break;
    case 'import-workspace':
      changeWorkspace(w => {
        const d = context.data;
        Object.assign(w, { version: 1, demo: Boolean(d.demo), profile: d.profile, subjects: d.subjects, sessions: d.sessions, tasks: d.tasks });
        logFilter = 'all';
      }, 'Workspace imported');
      break;
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (modalContext) closeModal();
    else if (sidebarOpen) { sidebarOpen = false; render(); }
  }
  if (event.key === 'Tab' && modalContext) {
    const focusable = Array.from(document.querySelectorAll('.modal button:not([disabled]), .modal input:not([disabled]), .modal select:not([disabled]), .modal textarea:not([disabled])'))
      .filter(el => el.type !== 'radio' || el.checked);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length-1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

boot();
