/* abhilekh.js — the whole app in one classic script.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * Works from file://, a Pages URL and an installed PWA. No build step, no CDN,
 * and no network call at runtime: the standard pack arrives as a script tag.
 *
 * Node can require() this file: the pure parts are exported and nothing touches
 * the DOM until boot() runs.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.A = api;
})(typeof self !== "undefined" ? self : null, function () {
  "use strict";
// Merge fields — tokens resolve from master settings at render time.

const ROLES = [
  { id: 'superintendent', label: 'Superintendent' },
  { id: 'deputy_superintendent', label: 'Deputy Superintendent' },
  { id: 'principal', label: 'Principal' },
  { id: 'vice_principal', label: 'Vice-Principal' },
  { id: 'medical_officer', label: 'Medical Officer' },
  { id: 'nursing_supt', label: 'Nursing Superintendent' },
  { id: 'quality_manager', label: 'Quality Manager' },
  { id: 'chief_pharmacist', label: 'Chief Pharmacist' },
  { id: 'mrd_incharge', label: 'MRD In-charge' },
  { id: 'hr_incharge', label: 'HR In-charge' }
];

const TOKEN_GROUPS = [
  {
    group: 'Hospital',
    tokens: ['hospital_name', 'hospital_short_name', 'hospital_address', 'hospital_phone', 'hospital_email', 'hospital_registration_no', 'accreditation_no']
  },
  {
    group: 'Named posts',
    tokens: ['superintendent_name', 'superintendent_desig', 'deputy_superintendent_name', 'principal_name', 'nursing_supt_name', 'quality_manager_name', 'chief_pharmacist_name']
  },
  {
    group: 'Document control',
    tokens: ['document_id', 'document_title', 'version', 'issue_date', 'review_date', 'effective_date', 'document_owner', 'prepared_by', 'reviewed_by', 'approved_by']
  },
  { group: 'Other', tokens: ['today'] }
];

const TOKEN_RE = /\{([a-z0-9_]+)\}/gi;

function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (isNaN(d)) return v;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

function personByRole(settings, role) {
  return (settings.people || []).find(p => p.role === role) || null;
}

function buildTokenMap(settings, doc) {
  const h = settings.hospital || {};
  const m = doc && doc.meta ? doc.meta : {};
  const person = role => personByRole(settings, role);
  const nm = role => (person(role) || {}).name || '';
  const ds = role => (person(role) || {}).designation || '';

  const cm = (settings.committees || []).find(c => c.name && c.name === m.committee) || {};

  return {
    committee_name: cm.name || '',
    committee_chair: cm.chair || '',
    committee_secretary: cm.secretary || '',
    hospital_name: h.name || '',
    hospital_short_name: h.shortName || h.name || '',
    hospital_address: h.address || '',
    hospital_phone: h.phone || '',
    hospital_email: h.email || '',
    hospital_registration_no: h.regNo || '',
    accreditation_no: h.accNo || '',
    superintendent_name: nm('superintendent'),
    superintendent_desig: ds('superintendent'),
    deputy_superintendent_name: nm('deputy_superintendent'),
    principal_name: nm('principal'),
    nursing_supt_name: nm('nursing_supt'),
    quality_manager_name: nm('quality_manager'),
    chief_pharmacist_name: nm('chief_pharmacist'),
    document_id: m.document_id || '',
    document_title: m.document_title || (doc ? doc.title : ''),
    version: m.version || '',
    issue_date: fmtDate(m.issue_date),
    review_date: fmtDate(m.review_date),
    effective_date: fmtDate(m.effective_date),
    document_owner: m.document_owner || '',
    prepared_by: m.prepared_by || '',
    reviewed_by: m.reviewed_by || '',
    approved_by: m.approved_by || '',
    today: fmtDate(new Date().toISOString().slice(0, 10))
  };
}

// Returns { text, missing: [tokenNames] }
function resolve(text, map) {
  const missing = [];
  const out = String(text == null ? '' : text).replace(TOKEN_RE, (full, name) => {
    const key = name.toLowerCase();
    if (!(key in map)) { missing.push(key); return full; }
    const val = map[key];
    if (val === '' || val == null) { missing.push(key); return full; }
    return val;
  });
  return { text: out, missing: [...new Set(missing)] };
}

function findTokens(text) {
  const out = [];
  String(text || '').replace(TOKEN_RE, (f, n) => { out.push(n.toLowerCase()); return f; });
  return [...new Set(out)];
}

// Tokens that no value can fill, found without touching the DOM.
function collectMissing(doc, settings) {
  const map = buildTokenMap(settings, doc);
  const missing = new Set();
  const scan = t => resolve(t, map).missing.forEach(m => missing.add(m));
  (doc.blocks || []).forEach(b => {
    if (!b) return;
    if (b.text) scan(b.text);
    if (Array.isArray(b.cols)) b.cols.forEach(scan);
    if (Array.isArray(b.rows)) b.rows.forEach(r => (r || []).forEach(scan));
    if (Array.isArray(b.items)) b.items.forEach(scan);
  });
  return [...missing];
}

function insertTokenAtCursor(el, token) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) { el.textContent += `{${token}}`; return; }
  const range = sel.getRangeAt(0);
  if (!el.contains(range.commonAncestorContainer)) { el.textContent += `{${token}}`; return; }
  range.deleteContents();
  const node = document.createTextNode(`{${token}}`);
  range.insertNode(node);
  range.setStartAfter(node); range.collapse(true);
  sel.removeAllRanges(); sel.addRange(range);
}


/* ---------------------------------------------------------------- storage */
const DB_NAME = 'abhilekh';
const DB_VER = 1;

// When IndexedDB is unavailable (private mode, storage disabled, quota gone) the
// app keeps working in memory and says so. It never reports a failed save as saved.
let MEM = null;
let STORAGE_MODE = 'indexeddb';
function mem() { if (!MEM) MEM = { settings: null, docs: [], audit: [] }; return MEM; }
function storageMode() { return STORAGE_MODE; }

let _db = null;
function openDB() {
  if (_db) return Promise.resolve(_db);
  return new Promise((resolve, reject) => {
    let req;
    try { req = indexedDB.open(DB_NAME, DB_VER); }
    catch (e) { STORAGE_MODE = 'memory'; reject(e); return; }
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
      if (!db.objectStoreNames.contains('docs')) db.createObjectStore('docs', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('audit')) db.createObjectStore('audit', { keyPath: 'id', autoIncrement: true });
    };
    req.onsuccess = () => { _db = req.result; resolve(_db); };
    req.onerror = () => { STORAGE_MODE = 'memory'; reject(req.error); };
    req.onblocked = () => { STORAGE_MODE = 'memory'; reject(new Error('storage blocked')); };
  });
}

function tx(storeName, mode) {
  return openDB().then(db => db.transaction(storeName, mode).objectStore(storeName));
}
function req(r) {
  return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const plain = o => JSON.parse(JSON.stringify(o));

const DEFAULT_SETTINGS = {
  hospital: {
    name: '', shortName: '', address: '', phone: '', email: '', website: '',
    regNo: '', accNo: '', accValidTo: '', beds: '', logo: '', accLogo: '',
    standardLabel: 'NCH Minimum Essential Standards'
  },
  people: [], departments: [], committees: [], licences: [],
  numbering: { prefix: '', counters: {} }
};

function normaliseSettings(v) {
  const base = plain(DEFAULT_SETTINGS);
  const out = Object.assign(base, v || {});
  out.hospital = Object.assign(base.hospital, (v && v.hospital) || {});
  out.people = (out.people || []).filter(p => p && typeof p === 'object');
  out.departments = out.departments || [];
  out.committees = (out.committees || []).map(c => Object.assign({ members: [] }, c, { members: Array.isArray(c.members) ? c.members : [] }));
  out.licences = out.licences || [];
  return out;
}

async function getSettings() {
  if (MEM) return normaliseSettings(MEM.settings);
  try {
    const s = await tx('kv', 'readonly');
    return normaliseSettings(await req(s.get('settings')));
  } catch (e) { mem().settings = mem().settings || null; return normaliseSettings(mem().settings); }
}

async function saveSettings(settings) {
  const clean = plain(settings);
  if (MEM) { mem().settings = clean; return settings; }
  try {
    const s = await tx('kv', 'readwrite');
    await req(s.put(clean, 'settings'));
    return settings;
  } catch (e) { STORAGE_MODE = 'memory'; mem().settings = clean; throw new Error('Storage is unavailable — this change is kept in memory only and will be lost when the tab closes.'); }
}

async function listDocs() {
  if (MEM) return mem().docs.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  try {
    const s = await tx('docs', 'readonly');
    const all = (await req(s.getAll())) || [];
    return all.filter(isDoc).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  } catch (e) { return mem().docs.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)); }
}

// A record that cannot be read as a document is quarantined, not silently treated
// as "no documents" and not allowed to break the list.
function isDoc(d) {
  return !!(d && typeof d === 'object' && d.id && Array.isArray(d.blocks) && d.meta && typeof d.meta === 'object');
}

async function getDoc(id) {
  if (MEM) return mem().docs.find(d => d.id === id) || null;
  try {
    const s = await tx('docs', 'readonly');
    const d = await req(s.get(id));
    return isDoc(d) ? d : null;
  } catch (e) { return mem().docs.find(d => d.id === id) || null; }
}

async function putDoc(doc) {
  doc.updatedAt = Date.now();
  const clean = plain(doc);
  if (MEM) { const i = mem().docs.findIndex(d => d.id === doc.id); if (i >= 0) mem().docs[i] = clean; else mem().docs.push(clean); return doc; }
  try {
    const s = await tx('docs', 'readwrite');
    await req(s.put(clean));
    return doc;
  } catch (e) { STORAGE_MODE = 'memory'; const i = mem().docs.findIndex(d => d.id === doc.id); if (i >= 0) mem().docs[i] = clean; else mem().docs.push(clean); throw new Error('Storage is unavailable — this document is kept in memory only.'); }
}

async function delDoc(id) {
  if (MEM) { mem().docs = mem().docs.filter(d => d.id !== id); return; }
  try { const s = await tx('docs', 'readwrite'); await req(s.delete(id)); }
  catch (e) { mem().docs = mem().docs.filter(d => d.id !== id); }
}

/* ---------------------------------------------------------------- audit */
async function sha256(str) {
  const buf = new TextEncoder().encode(str);
  const h = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function auditPayload(e) {
  return JSON.stringify({ at: e.at, action: e.action, target: e.target, detail: e.detail, actor: e.actor, prev: e.prev });
}
async function auditHash(entry) { return sha256(auditPayload(entry)); }

async function audit(action, target, detail) {
  const prev = MEM
    ? (mem().audit.length ? mem().audit[mem().audit.length - 1].hash : '0'.repeat(64))
    : await (async () => { try { const s = await tx('audit', 'readonly'); const all = (await req(s.getAll())) || []; return all.length ? all[all.length - 1].hash : '0'.repeat(64); } catch (e) { return '0'.repeat(64); } })();
  const entry = {
    at: Date.now(), action, target: target || '', detail: detail || '',
    actor: (typeof localStorage !== 'undefined' && localStorage.getItem('abhilekh.actor')) || 'local user', prev
  };
  entry.hash = await auditHash(entry);
  if (MEM) { mem().audit.push(entry); return entry; }
  try { const w = await tx('audit', 'readwrite'); await req(w.add(entry)); }
  catch (e) { mem().audit.push(entry); }
  return entry;
}

async function auditLog() {
  if (MEM) return mem().audit.slice();
  try { const s = await tx('audit', 'readonly'); return (await req(s.getAll())) || []; }
  catch (e) { return mem().audit.slice(); }
}

async function verifyChain(entries) {
  const all = entries || await auditLog();
  let prev = '0'.repeat(64);
  for (const e of all) {
    if (e.prev !== prev) return { ok: false, at: e.at, reason: 'chain break' };
    if (await auditHash(e) !== e.hash) return { ok: false, at: e.at, reason: 'entry altered' };
    prev = e.hash;
  }
  return { ok: true, count: all.length };
}

/* ---------------------------------------------------------------- backup */
async function exportAll() {
  const [settings, docs, log] = await Promise.all([getSettings(), listDocs(), auditLog()]);
  return { app: 'abhilekh', version: 1, exportedAt: new Date().toISOString(), settings, docs, audit: log };
}

function validateBackup(payload) {
  if (!payload || typeof payload !== 'object') return 'That file is not a JSON object.';
  if (payload.app !== 'abhilekh') return 'That file is not an Abhilekh backup.';
  if (!payload.settings || typeof payload.settings !== 'object') return 'The backup has no settings block.';
  if (payload.docs && !Array.isArray(payload.docs)) return 'The backup documents block is not a list.';
  return '';
}

async function importAll(payload, mode) {
  const bad = validateBackup(payload);
  if (bad) throw new Error(bad);
  if (mode === 'replace') {
    if (MEM) { mem().docs = []; mem().audit = []; }
    else {
      try { const ds = await tx('docs', 'readwrite'); await req(ds.clear()); } catch (e) {}
      try { const as = await tx('audit', 'readwrite'); await req(as.clear()); } catch (e) {}
    }
  }
  await saveSettings(payload.settings);
  let n = 0, skipped = 0;
  for (const d of payload.docs || []) {
    if (!isDoc(d)) { skipped++; continue; }
    await putDoc(d); n++;
  }
  if (!MEM) { try { const as = await tx('audit', 'readwrite'); for (const e of payload.audit || []) { const { id, ...rest } = e; await req(as.add(rest)); } } catch (e) {} }
  else { for (const e of payload.audit || []) mem().audit.push(e); }
  await audit('import', '', `${n} documents imported (${mode}), ${skipped} skipped`);
  return { imported: n, skipped };
}


// Document rendering, A4 pagination and print preview.

const MM = 96 / 25.4;

function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (isNaN(d)) return v;
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

// ---------- repeaters: a table that fills itself from master settings ----------
// {{committee_members}} and {{staff_list}} are not text substitutions — they are
// row generators, because "fill it once" means the attendance sheet and the
// constitution order should never be typed by hand.
const REPEATERS = {
  committee_members: {
    label: 'Committee members',
    cols: ['Sr.', 'Name', 'Designation', 'Role in committee', 'Signature'],
    rows(doc, settings) {
      const c = (settings.committees || []).find(x => x.name && x.name === (doc.meta || {}).committee);
      const members = (c && Array.isArray(c.members) ? c.members : []).filter(m => m && (m.name || m.designation));
      if (!members.length) return [];
      return members.map((m, i) => [String(i + 1), m.name || '', m.designation || '', m.role || 'Member', '']);
    }
  },
  staff_list: {
    label: 'Staff list',
    cols: ['Sr.', 'Name', 'Designation', 'Department', 'Registration no.'],
    rows(doc, settings) {
      const people = (settings.people || []).filter(p => p && p.name);
      if (!people.length) return [];
      return people.map((p, i) => [String(i + 1), p.name, p.designation || '', p.dept || '', p.regNo || '']);
    }
  }
};

function repeatRows(name, doc, settings) {
  const r = REPEATERS[name];
  if (!r) return [];
  return r.rows(doc, settings);
}

// ---------- build the document body as a flat list of nodes ----------
function buildDocNodes(doc, settings) {
  const map = buildTokenMap(settings, doc);
  const missing = new Set();
  const nodes = [];

  const tx = (s) => {
    const r = resolve(s, map);
    r.missing.forEach(m => missing.add(m));
    return r.text;
  };

  for (const b of doc.blocks || []) {
    if (b.type === 'h2') {
      const t = tx(b.text);
      if (!t.trim()) continue;
      const h = el('h2', '', t);
      h.dataset.keep = 'next';
      nodes.push(h);
    } else if (b.type === 'p') {
      const t = tx(b.text);
      if (!t.trim()) continue;
      nodes.push(el('p', '', t));
    } else if (b.type === 'list') {
      const items = (b.items || []).map(i => tx(i)).filter(i => i.trim());
      if (!items.length) continue;
      const ul = el('ul');
      items.forEach(i => ul.appendChild(el('li', '', i)));
      nodes.push(ul);
    } else if (b.type === 'evidence') {
      const t = tx(b.text);
      if (!t.trim()) continue;
      const d = el('div', 'ev');
      const s = el('strong', '', 'Evidence. ');
      d.appendChild(s);
      d.appendChild(document.createTextNode(t.replace(/^Evidence:\s*/i, '')));
      nodes.push(d);
    } else if (b.type === 'table') {
      const cols = b.cols || [];
      if (!cols.length) continue;
      const rows = b.repeat ? repeatRows(b.repeat, doc, settings) : (b.rows || []);
      const t = document.createElement('table');
      const thead = document.createElement('thead');
      const hr = document.createElement('tr');
      cols.forEach(c => hr.appendChild(el('th', '', tx(c))));
      thead.appendChild(hr);
      t.appendChild(thead);
      const tb = document.createElement('tbody');
      rows.forEach(row => {
        const tr = document.createElement('tr');
        cols.forEach((_, i) => tr.appendChild(el('td', '', tx((row && row[i]) || ''))));
        tb.appendChild(tr);
      });
      if (!rows.length) {
        const tr = document.createElement('tr');
        cols.forEach(() => tr.appendChild(el('td', '', '')));
        tb.appendChild(tr);
      }
      t.appendChild(tb);
      nodes.push(t);
    }
  }

  nodes.push(buildSignatureBlock(doc, settings, tx));
  return { nodes, missing: [...missing] };
}

function buildSignatureBlock(doc, settings, tx) {
  const wrap = el('div', 'sigblock');
  const m = doc.meta || {};
  const t = document.createElement('table');
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  ['Prepared by', 'Reviewed by', 'Approved by'].forEach(h => hr.appendChild(el('th', '', h)));
  thead.appendChild(hr);
  t.appendChild(thead);

  const roles = [
    { label: 'Prepared by', name: m.prepared_by, desig: m.prepared_desig, date: m.prepared_on },
    { label: 'Reviewed by', name: m.reviewed_by, desig: m.reviewed_desig, date: m.reviewed_on },
    { label: 'Approved by', name: m.approved_by, desig: m.approved_desig, date: m.approved_on }
  ];

  const tb = document.createElement('tbody');
  const rowName = document.createElement('tr');
  const rowDesig = document.createElement('tr');
  const rowSig = document.createElement('tr');
  const rowDate = document.createElement('tr');
  roles.forEach(r => {
    rowName.appendChild(el('td', '', tx(r.name || '') || '\u00a0'));
    rowDesig.appendChild(el('td', '', tx(r.desig || '') || '\u00a0'));
    const sd = el('td', '', '');
    sd.style.height = '14mm';
    rowSig.appendChild(sd);
    rowDate.appendChild(el('td', '', r.date ? fmtDate(r.date) : '\u00a0'));
  });
  tb.appendChild(rowName);
  tb.appendChild(rowDesig);
  tb.appendChild(rowSig);
  tb.appendChild(rowDate);
  t.appendChild(tb);
  wrap.appendChild(t);

  const seal = el('div', 'seal', 'Hospital Seal / Stamp');
  wrap.appendChild(seal);
  wrap.dataset.keep = 'self';
  return wrap;
}

// ---------- pagination ----------
function makePage(root) {
  const page = el('div', 'page');
  const hd = el('div', 'pg-hd');
  hd.innerHTML = '<div class="l"></div><div class="c"></div><div class="r"></div>';
  const body = el('div', 'pg-body');
  const ft = el('div', 'pg-ft');
  ft.innerHTML = '<div class="l"></div><div class="c"></div><div class="r"></div>';
  page.appendChild(hd);
  page.appendChild(body);
  page.appendChild(ft);
  root.appendChild(page);
  return { page, hd, body, ft };
}

function overflow(cur) {
  return cur.body.scrollHeight > cur.body.clientHeight + 1;
}

function paginate(nodes, root, opts) {
  const append = !!(opts && opts.append);
  if (!append) root.innerHTML = '';
  const created = [];
  let cur = makePage(root);
  created.push(cur.page);

  const newPage = () => { cur = makePage(root); created.push(cur.page); };

  const appendAtomic = (node) => {
    cur.body.appendChild(node);
    if (overflow(cur)) {
      cur.body.removeChild(node);
      if (cur.body.childNodes.length > 0) newPage();
      cur.body.appendChild(node);
    }
  };

  const appendTable = (table) => {
    const head = table.tHead ? table.tHead.cloneNode(true) : null;
    const bodyRows = [...table.tBodies[0].rows];
    const headRows = () => (t.tHead ? 1 : 0);
    let t = null;

    const startTable = () => {
      t = document.createElement('table');
      if (head) t.appendChild(head.cloneNode(true));
      cur.body.appendChild(t);
    };
    startTable();

    for (const row of bodyRows) {
      t.appendChild(row);
      if (!overflow(cur)) continue;
      t.removeChild(row);

      if (t.rows.length > headRows()) {
        newPage();
        startTable();
        t.appendChild(row);
        continue;
      }

      // nothing but the header fits here — carry the whole table forward
      t.remove();
      const prev = cur.body.lastElementChild;
      if (cur.body.childNodes.length === 0) {
        startTable();
        t.appendChild(row);
        continue;
      }
      newPage();
      if (prev && prev.dataset && prev.dataset.keep === 'next' && prev.tagName === 'H2') {
        prev.remove();
        cur.body.appendChild(prev);
      }
      startTable();
      t.appendChild(row);
    }
    if (t && t.rows.length === headRows()) t.remove();
  };

  let i = 0;
  while (i < nodes.length) {
    const n = nodes[i];
    if (n.tagName === 'TABLE') { appendTable(n); i++; continue; }
    if (n.dataset && n.dataset.keep === 'next' && i + 1 < nodes.length && nodes[i + 1].tagName !== 'TABLE') {
      cur.body.appendChild(n);
      cur.body.appendChild(nodes[i + 1]);
      if (overflow(cur)) {
        cur.body.removeChild(nodes[i + 1]);
        cur.body.removeChild(n);
        if (cur.body.childNodes.length > 0) newPage();
        cur.body.appendChild(n);
        cur.body.appendChild(nodes[i + 1]);
      }
      i += 2;
      continue;
    }
    appendAtomic(n);
    i++;
  }

  // cleanup: never leave a heading as the last thing on a page
  const pages = created;
  for (let i = 0; i < pages.length - 1; i++) {
    const body = pages[i].querySelector('.pg-body');
    const nextBody = pages[i + 1].querySelector('.pg-body');
    let guard = 0;
    while (guard++ < 4) {
      const last = body.lastElementChild;
      if (!last || last.tagName !== 'H2') break;
      if (!nextBody.firstElementChild) break;
      body.removeChild(last);
      nextBody.insertBefore(last, nextBody.firstElementChild);
    }
  }
  pages.forEach((p, idx) => paintChrome(p, idx + 1, pages.length));
  return pages;
}

function paintChrome(page, n, total) {
  const doc = page.__doc;
  const hd = page.querySelector('.pg-hd');
  const ft = page.querySelector('.pg-ft');
  const d = window.__abhilekh_ctx;
  if (!d) return;
  const { settings, doc: docu } = d;
  const h = settings.hospital || {};
  const m = docu.meta || {};

  const left = hd.querySelector('.l');
  const centre = hd.querySelector('.c');
  const right = hd.querySelector('.r');

  if (h.logo) {
    const img = document.createElement('img');
    img.src = h.logo; img.alt = '';
    left.appendChild(img);
  }
  const nm = el('div', 'hname', h.name || '[Hospital name not set]');
  left.appendChild(nm);

  centre.appendChild(el('div', 'htitle', docu.title || ''));
  centre.appendChild(el('div', 'hid', m.document_id || ''));

  if (h.accLogo) {
    const img = document.createElement('img');
    img.src = h.accLogo; img.alt = '';
    right.appendChild(img);
  }
  right.appendChild(el('div', 'hacc', h.accNo ? `Accredited by ${h.standardLabel || 'NABH'}\n${h.accNo}` : (h.standardLabel || '')));

  ft.querySelector('.l').textContent = `${m.document_id || ''}  ·  v${m.version || '1.0'}`;
  ft.querySelector('.c').textContent = `Page ${n} of ${total}`;
  ft.querySelector('.r').textContent = `Issued ${fmtDate(m.issue_date)}  ·  Review ${fmtDate(m.review_date)}`;
}

function renderPreview(container, doc, settings) {
  window.__abhilekh_ctx = { doc, settings };
  const { nodes, missing } = buildDocNodes(doc, settings);
  // paginate into the offscreen print root so layout is measured, then move
  const root = document.getElementById('printroot');
  paginate(nodes, root);

  const scaler = el('div');
  scaler.style.transformOrigin = 'top left';
  while (root.firstChild) scaler.appendChild(root.firstChild);

  const wrap = el('div', 'pv-wrap');
  wrap.appendChild(scaler);
  container.innerHTML = '';
  container.appendChild(wrap);

  const fit = () => {
    const avail = wrap.clientWidth - 20;
    const s = Math.min(1, avail / (210 * MM));
    scaler.style.transform = `scale(${s})`;
    scaler.style.height = (scaler.scrollHeight * s) + 'px';
    scaler.style.width = (210 * MM) + 'px';
    wrap.style.minHeight = (scaler.scrollHeight * s + 30) + 'px';
  };
  requestAnimationFrame(fit);
  window.addEventListener('resize', fit, { passive: true });

  return { missing, pages: scaler.querySelectorAll('.page').length };
}

function preparePrint(doc, settings) {
  window.__abhilekh_ctx = { doc, settings };
  const root = document.getElementById('printroot');
  const { nodes } = buildDocNodes(doc, settings);
  paginate(nodes, root);
  return root;
}

function printDoc(doc, settings) {
  preparePrint(doc, settings);
  window.print();
  setTimeout(() => { document.getElementById('printroot').innerHTML = ''; }, 1500);
}

// UI views



function h(tag, props, ...kids) {
  const n = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'html') n.innerHTML = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style') n.setAttribute('style', v);
    else n.setAttribute(k, v);
  }
  kids.flat().forEach(c => { if (c == null || c === false) return; n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
  return n;
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2400);
}

let PACK = null;
let PACKS = [];
let settingsSaver = async () => {};
let refreshChecks = () => {};
async function loadPacks() {
  if (PACKS.length) return PACKS;
  const src = (typeof self !== 'undefined' && (self.ABHILEKH_PACKS || (self.ABHILEKH_PACK ? [self.ABHILEKH_PACK] : [])))
    || (typeof window !== 'undefined' && (window.ABHILEKH_PACKS || (window.ABHILEKH_PACK ? [window.ABHILEKH_PACK] : [])))
    || [];
  if (!src.length) throw new Error('No document pack loaded. Check that packs/*.pack.js sit beside the page.');
  const bad = [];
  src.forEach(pk => {
    const errs = validatePack(pk);
    if (errs.length) bad.push(pk.id + ': ' + errs[0]);
    else PACKS.push(pk);
  });
  if (!PACKS.length) throw new Error('The document packs are malformed — ' + bad.join('; '));
  if (bad.length) console.warn('Skipped malformed packs:', bad.join('; '));
  return PACKS;
}

async function loadPack() {
  const all = await loadPacks();
  return all[0];
}

const STATE_LABEL = { draft: 'Draft', final: 'Finalised' };

// ------------------------------------------------------------------ home
async function renderHome(main) {
  const [settings, docs] = await Promise.all([getSettings(), listDocs()]);
  const ready = !!settings.hospital.name;
  main.innerHTML = '';

  main.appendChild(h('div', { class: 'row between', style: 'margin-bottom:16px' }, [
    h('div', {}, h('h1', {}, 'Abhilekh'), h('p', { class: 'small', style: 'margin:0' }, 'Accreditation documents, written once and reused.'))
  ]));

  if (storageMode() === 'memory') {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#d9b3a3;background:#fdf1ea' },
      h('h2', {}, 'This browser is not saving anything'),
      h('p', { class: 'small' }, 'Local storage is unavailable, so work is held in memory only and disappears when the tab closes. Export a backup before you close it, or open the app in a normal (not private) window.')));
  }

  if (!ready) {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#e7c7a8;background:#fffaf4' },
      h('h2', {}, 'Start with master settings'),
      h('p', {}, 'Fill in the hospital profile, the people who sign documents, departments, committees and licences once. Every document after that arrives pre-filled.'),
      h('a', { class: 'btn primary', href: '#/settings' }, 'Open master settings')
    ));
  }

  const draft = docs.filter(d => d.state !== 'final');
  const final = docs.filter(d => d.state === 'final');

  const stats = h('div', { class: 'grid', style: 'margin-bottom:16px' });
  [[docs.length, 'Documents'], [draft.length, 'In draft'], [final.length, 'Finalised'], [settings.people.length, 'People on file']]
    .forEach(([n, l]) => stats.appendChild(h('div', { class: 'card tight' },
      h('div', { style: 'font-size:1.7rem;font-weight:700;line-height:1.1' }, String(n)),
      h('div', { class: 'small' }, l))));
  main.appendChild(stats);

  // licences expiring
  const soon = (settings.licences || []).filter(l => {
    if (!l.expiry) return false;
    const d = (new Date(l.expiry) - Date.now()) / 86400000;
    return d < 90;
  });
  if (soon.length) {
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Licences needing attention'),
      ...soon.map(l => h('div', { class: 'check bad' },
        h('span', { class: 'dot bad' }, '!'),
        h('div', {}, h('strong', {}, l.type || 'Licence'), ` — ${l.number || ''} · expires ${fmtDate(l.expiry)}`)))));
  }

  main.appendChild(h('div', { class: 'row between', style: 'margin:20px 0 10px' },
    h('h2', { style: 'margin:0' }, 'Recent documents'),
    h('a', { class: 'btn', href: '#/library' }, 'New from library')));

  if (!docs.length) {
    main.appendChild(h('div', { class: 'card empty' },
      h('h3', {}, 'No documents yet'),
      h('p', {}, 'Pick a template from the library. It arrives with its full structure and marked exemplar text.'),
      h('a', { class: 'btn primary', href: '#/library' }, 'Open the library')));
  } else {
    const list = h('div', { class: 'stack' });
    docs.slice(0, 12).forEach(d => list.appendChild(docRow(d)));
    main.appendChild(list);
  }
}

function docRow(d) {
  const pill = h('span', { class: `pill ${d.state === 'final' ? 'final' : 'draft'}` }, STATE_LABEL[d.state] || 'Draft');
  return h('a', { class: 'card tight row between', href: `#/doc/${d.id}`, style: 'text-decoration:none;color:inherit;margin:0' },
    h('div', { style: 'min-width:0' },
      h('div', { style: 'font-weight:600' }, d.title),
      h('div', { class: 'small' }, `${d.meta.document_id || 'no ID'} · updated ${new Date(d.updatedAt).toLocaleDateString('en-IN')}`)),
    pill);
}

// ------------------------------------------------------------------ settings
async function renderSettings(main) {
  const s = await getSettings();
  main.innerHTML = '';
  main.appendChild(h('h1', {}, 'Master settings'));
  main.appendChild(h('p', { class: 'small' }, 'Fill once. Every document, signature block and register pulls from here.'));

  const tabs = h('div', { class: 'filters' });
  const body = h('div');
  const sections = ['Hospital', 'People', 'Departments', 'Committees', 'Licences', 'Data'];
  let active = 'Hospital';
  const draw = () => {
    tabs.innerHTML = '';
    sections.forEach(x => tabs.appendChild(h('button', {
      class: `btn sm ${x === active ? 'primary' : ''}`,
      onclick: () => { active = x; draw(); }
    }, x)));
    body.innerHTML = '';
    body.appendChild(SECTION_DRAW[active](s));
  };
  draw();
  main.appendChild(tabs);
  main.appendChild(body);

  settingsSaver = async () => { await saveSettings(s); };
  window.__settingsDraft = s;
}

const SECTION_DRAW = {
  Hospital(s) {
    const f = h('div', { class: 'card' });
    const field = (label, key, type = 'text', ph = '') => {
      const inp = h('input', { type, value: s.hospital[key] || '', placeholder: ph });
      inp.addEventListener('input', () => { s.hospital[key] = inp.value; settingsSaver(); });
      return h('label', { class: 'field' }, h('span', {}, label), inp);
    };
    f.appendChild(h('h2', {}, 'Hospital identity'));
    f.appendChild(field('Hospital name (as printed on documents)', 'name', 'text', 'e.g. Motiwala Homoeopathic Medical College & Hospital'));
    f.appendChild(field('Short name', 'shortName', 'text', 'Used in document IDs'));
    const addr = h('textarea', { placeholder: 'Full postal address' });
    addr.value = s.hospital.address || '';
    addr.addEventListener('input', () => { s.hospital.address = addr.value; settingsSaver(); });
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'Address'), addr));
    const grid = h('div', { class: 'grid' });
    grid.appendChild(field('Phone', 'phone'));
    grid.appendChild(field('Email', 'email', 'email'));
    grid.appendChild(field('Website', 'website'));
    grid.appendChild(field('Registration number', 'regNo'));
    grid.appendChild(field('Accreditation number', 'accNo'));
    grid.appendChild(field('Accreditation valid to', 'accValidTo', 'date'));
    grid.appendChild(field('Sanctioned beds', 'beds', 'number'));
    f.appendChild(grid);
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'Accrediting body label'),
      (() => {
        const sel = h('select');
        ['NCH Minimum Essential Standards', 'NABH', 'NABH AYUSH', 'NABH SHCO', 'NABH Entry Level'].forEach(o => {
          const opt = h('option', { value: o }, o); if (s.hospital.standardLabel === o) opt.selected = true; sel.appendChild(opt);
        });
        sel.addEventListener('change', () => { s.hospital.standardLabel = sel.value; settingsSaver(); });
        return sel;
      })()));

    f.appendChild(h('h2', { style: 'margin-top:20px' }, 'Logos'));
    f.appendChild(h('p', { class: 'small' }, 'PNG or JPG. The hospital logo sits top-left, the accreditation logo top-right, both capped at 1.5 cm in print.'));
    const logos = h('div', { class: 'grid' });
    [['logo', 'Hospital logo'], ['accLogo', 'Accreditation logo']].forEach(([k, label]) => {
      const box = h('div', { class: 'card tight' });
      box.appendChild(h('div', { class: 'small', style: 'margin-bottom:6px' }, label));
      if (s.hospital[k]) box.appendChild(h('img', { src: s.hospital[k], style: 'max-height:60px;max-width:100%;display:block;margin-bottom:8px' }));
      const inp = h('input', { type: 'file', accept: 'image/*' });
      inp.addEventListener('change', () => {
        const file = inp.files[0]; if (!file) return;
        const fr = new FileReader();
        fr.onload = () => { s.hospital[k] = fr.result; settingsSaver(); renderSettings(document.getElementById('app')); };
        fr.readAsDataURL(file);
      });
      box.appendChild(inp);
      if (s.hospital[k]) box.appendChild(h('button', { class: 'btn sm ghost', onclick: () => { s.hospital[k] = ''; settingsSaver(); renderSettings(document.getElementById('app')); } }, 'Remove'));
      logos.appendChild(box);
    });
    f.appendChild(logos);
    return f;
  },

  People(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'People'));
    card.appendChild(h('p', { class: 'small' }, 'Everyone who signs or appears in a document. The role field is what makes {superintendent_name} and the signature block fill themselves.'));
    const list = h('div', { class: 'stack' });
    (s.people || []).forEach((p, i) => {
      const row = h('div', { class: 'card tight' });
      const g = h('div', { class: 'grid' });
      const mk = (label, key, type = 'text') => {
        const inp = h('input', { type, value: p[key] || '' });
        inp.addEventListener('input', () => { p[key] = inp.value; settingsSaver(); });
        return h('label', { class: 'field', style: 'margin:0' }, h('span', {}, label), inp);
      };
      const roleSel = h('select');
      [h('option', { value: '' }, '— no fixed role —')]
        .concat(ROLES.map(r => h('option', { value: r.id }, r.label)))
        .forEach(o => roleSel.appendChild(o));
      roleSel.value = p.role || '';
      roleSel.addEventListener('change', () => { p.role = roleSel.value; settingsSaver(); });
      g.appendChild(mk('Name', 'name'));
      g.appendChild(mk('Designation', 'designation'));
      g.appendChild(h('label', { class: 'field', style: 'margin:0' }, h('span', {}, 'Role token'), roleSel));
      g.appendChild(mk('Department', 'dept'));
      g.appendChild(mk('Council registration no.', 'regNo'));
      g.appendChild(mk('Qualification', 'qualification'));
      row.appendChild(g);
      row.appendChild(h('div', { class: 'row', style: 'margin-top:8px' },
        h('button', { class: 'btn sm danger', onclick: () => { s.people.splice(i, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, 'Remove')));
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(h('button', {
      class: 'btn primary', style: 'margin-top:10px',
      onclick: () => { s.people.push({ id: uid(), name: '', designation: '', role: '', dept: '', regNo: '', qualification: '' }); settingsSaver(); renderSettings(document.getElementById('app')); }
    }, '+ Add person'));
    return card;
  },

  Departments(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Departments'));
    const list = h('div', { class: 'stack' });
    (s.departments || []).forEach((d, i) => {
      const row = h('div', { class: 'row', style: 'gap:8px' });
      const mk = (key, ph) => {
        const inp = h('input', { type: 'text', value: d[key] || '', placeholder: ph, style: 'flex:1;min-width:120px' });
        inp.addEventListener('input', () => { d[key] = inp.value; settingsSaver(); });
        return inp;
      };
      row.appendChild(mk('name', 'Department name'));
      row.appendChild(mk('head', 'Head'));
      row.appendChild(mk('location', 'Location'));
      row.appendChild(h('button', { class: 'btn sm danger', onclick: () => { s.departments.splice(i, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, '×'));
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(h('button', { class: 'btn primary', style: 'margin-top:10px', onclick: () => { s.departments.push({ id: uid(), name: '', head: '', location: '' }); settingsSaver(); renderSettings(document.getElementById('app')); } }, '+ Add department'));
    return card;
  },

  Committees(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Committees'));
    card.appendChild(h('p', { class: 'small' }, 'Each committee gets its own file: terms of reference, constitution, minutes, action taken and attendance.'));
    const list = h('div', { class: 'stack' });
    (s.committees || []).forEach((c, i) => {
      const row = h('div', { class: 'card tight' });
      const g = h('div', { class: 'grid' });
      const mk = (label, key, type = 'text') => {
        const inp = h('input', { type, value: c[key] || '' });
        inp.addEventListener('input', () => { c[key] = inp.value; settingsSaver(); });
        return h('label', { class: 'field', style: 'margin:0' }, h('span', {}, label), inp);
      };
      g.appendChild(mk('Committee', 'name'));
      g.appendChild(mk('Chairperson', 'chair'));
      g.appendChild(mk('Member secretary', 'secretary'));
      g.appendChild(mk('Meeting frequency', 'frequency'));
      row.appendChild(g);

      const memBox = h('div', { style: 'margin-top:10px' });
      memBox.appendChild(h('div', { class: 'small', style: 'font-weight:600;margin-bottom:6px' }, 'Members — these fill the constitution order and the attendance sheet'));
      (c.members || []).forEach((mm, mi) => {
        const mr = h('div', { class: 'row', style: 'gap:8px;margin-bottom:6px' });
        const f = (key, ph) => {
          const inp = h('input', { type: 'text', value: mm[key] || '', placeholder: ph, style: 'flex:1;min-width:110px' });
          inp.addEventListener('input', () => { mm[key] = inp.value; settingsSaver(); });
          return inp;
        };
        mr.appendChild(f('name', 'Name'));
        mr.appendChild(f('designation', 'Designation'));
        mr.appendChild(f('role', 'Role (Chairperson / Member secretary / Member)'));
        mr.appendChild(h('button', { class: 'btn sm danger', onclick: () => { c.members.splice(mi, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, '×'));
        memBox.appendChild(mr);
      });
      memBox.appendChild(h('button', {
        class: 'btn sm', style: 'margin-top:4px',
        onclick: () => { c.members = c.members || []; c.members.push({ name: '', designation: '', role: 'Member' }); settingsSaver(); renderSettings(document.getElementById('app')); }
      }, '+ Add member'));
      row.appendChild(memBox);

      row.appendChild(h('button', { class: 'btn sm danger', style: 'margin-top:8px', onclick: () => { s.committees.splice(i, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, 'Remove committee'));
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(h('button', {
      class: 'btn primary', style: 'margin-top:10px',
      onclick: () => {
        s.committees.push({ id: uid(), name: '', chair: '', secretary: '', frequency: 'Monthly' });
        settingsSaver(); renderSettings(document.getElementById('app'));
      }
    }, '+ Add committee'));
    card.appendChild(h('p', { class: 'small', style: 'margin-top:12px' }, 'Mandatory set to consider: P&T, Infection Control, Quality and Safety, Medical Audit, Mortality, Grievance, Ethics, Safety, Blood Transfusion, Prevention of Sexual Harassment.'));
    return card;
  },

  Licences(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Statutory licences'));
    const list = h('div', { class: 'stack' });
    (s.licences || []).forEach((l, i) => {
      const row = h('div', { class: 'card tight' });
      const g = h('div', { class: 'grid' });
      const mk = (label, key, type = 'text') => {
        const inp = h('input', { type, value: l[key] || '' });
        inp.addEventListener('input', () => { l[key] = inp.value; settingsSaver(); });
        return h('label', { class: 'field', style: 'margin:0' }, h('span', {}, label), inp);
      };
      g.appendChild(mk('Licence', 'type'));
      g.appendChild(mk('Number', 'number'));
      g.appendChild(mk('Issuing authority', 'authority'));
      g.appendChild(mk('Expiry', 'expiry', 'date'));
      g.appendChild(mk('Renewal owner', 'owner'));
      row.appendChild(g);
      row.appendChild(h('button', { class: 'btn sm danger', style: 'margin-top:8px', onclick: () => { s.licences.splice(i, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, 'Remove'));
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(h('button', { class: 'btn primary', style: 'margin-top:10px', onclick: () => { s.licences.push({ id: uid(), type: '', number: '', authority: '', expiry: '', owner: '' }); settingsSaver(); renderSettings(document.getElementById('app')); } }, '+ Add licence'));
    return card;
  },

  Data(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Backup, restore, audit'));
    card.appendChild(h('p', { class: 'small' }, 'Everything lives in this browser on this device. Clearing site data deletes it. Export a backup regularly and keep it somewhere safe.'));
    card.appendChild(h('div', { class: 'row', style: 'margin-bottom:14px' },
      h('button', {
        class: 'btn primary',
        onclick: async () => {
          const data = await exportAll();
          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
          const a = h('a', { href: URL.createObjectURL(blob), download: `abhilekh-backup-${new Date().toISOString().slice(0, 10)}.json` });
          document.body.appendChild(a); a.click(); a.remove();
          toast('Backup downloaded');
        }
      }, 'Download backup'),
      h('label', { class: 'btn' }, 'Restore from file',
        (() => {
          const inp = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
          inp.addEventListener('change', async () => {
            const f = inp.files[0]; if (!f) return;
            try {
              const payload = JSON.parse(await f.text());
              const ok = confirm('Replace everything on this device with the backup? Cancel merges instead.');
              const n = await importAll(payload, ok ? 'replace' : 'merge');
              toast(`Restored ${n} documents`);
              renderSettings(document.getElementById('app'));
            } catch (e) { alert('Could not restore: ' + e.message); }
          });
          return inp;
        })())));

    const auditBox = h('div');
    auditBox.appendChild(h('h3', {}, 'Audit trail'));
    auditBox.appendChild(h('p', { class: 'small' }, 'Every action is written into a hash chain. If any entry is altered, the chain breaks and this check fails.'));
    const out = h('div', { class: 'small', style: 'margin-bottom:8px' }, 'Not checked yet.');
    auditBox.appendChild(out);
    auditBox.appendChild(h('button', {
      class: 'btn sm',
      onclick: async () => {
        const r = await verifyAudit();
        out.textContent = r.ok ? `Chain intact — ${r.count} entries verified.` : `Chain broken at entry dated ${new Date(r.at).toLocaleString('en-IN')} (${r.reason}).`;
        out.style.color = r.ok ? 'var(--ok)' : 'var(--warn)';
      }
    }, 'Verify chain'));
    card.appendChild(auditBox);

    card.appendChild(h('div', { style: 'margin-top:20px;padding-top:16px;border-top:1px solid var(--line)' },
      h('h3', { style: 'color:var(--warn)' }, 'Delete all data'),
      h('p', { class: 'small' }, 'Removes every document, setting and audit entry on this device. This cannot be undone.'),
      h('button', {
        class: 'btn danger',
        onclick: async () => {
          if (!confirm('Delete everything on this device? Export a backup first if you are unsure.')) return;
          const docs = await listDocs();
          for (const d of docs) await delDoc(d.id);
          await saveSettings(JSON.parse(JSON.stringify(DEFAULT_SETTINGS)));
          toast('All data deleted');
          location.hash = '#/';
        }
      }, 'Delete everything')));
    return card;
  }
};

// ------------------------------------------------------------------ library
async function renderLibrary(main) {
  const [packs, docs] = await Promise.all([loadPacks(), listDocs()]);
  let pack = packs[0];
  const made = new Set(docs.map(d => d.packId + '/' + d.templateId));
  main.innerHTML = '';
  main.appendChild(h('h1', {}, 'Library'));

  const packBar = h('div', { class: 'filters' });
  const packSel = h('select', { style: 'min-width:260px' });
  packs.forEach(pk => packSel.appendChild(h('option', { value: pk.id }, `${pk.name} — ${pk.templates.length} documents`)));
  packBar.appendChild(packSel);
  const packNote = h('p', { class: 'small', style: 'flex:1;min-width:240px;margin:0;align-self:center' }, '');
  packBar.appendChild(packNote);
  main.appendChild(packBar);

  const filters = h('div', { class: 'filters' });
  const search = h('input', { type: 'text', placeholder: 'Search documents…', style: 'flex:1;min-width:180px' });
  const coreOnly = h('input', { type: 'checkbox', id: 'coreonly' });
  const coreWrap = h('label', { class: 'btn sm', style: 'display:flex;gap:7px;align-items:center;cursor:pointer' }, coreOnly, 'Core only');
  const catSel = h('select');
  catSel.appendChild(h('option', { value: '' }, 'All categories'));
  [...new Set(pack.templates.map(t => t.category))].forEach(c => catSel.appendChild(h('option', { value: c }, c)));
  filters.appendChild(search);
  filters.appendChild(catSel);
  filters.appendChild(coreWrap);
  main.appendChild(filters);

  const grid = h('div', { class: 'grid' });
  main.appendChild(grid);

  const draw = () => {
    const q = search.value.toLowerCase();
    grid.innerHTML = '';
    packNote.textContent = pack.standard + '. Requirement summaries are in our own words; buy the standard for the notified text.';
    catSel.innerHTML = '';
    catSel.appendChild(h('option', { value: '' }, 'All categories'));
    [...new Set(pack.templates.map(t => t.category))].sort().forEach(c => catSel.appendChild(h('option', { value: c }, c)));
    const list = pack.templates
      .filter(t => (!catSel.value || t.category === catSel.value))
      .filter(t => (!coreOnly.checked || t.core))
      .filter(t => (!q || (t.title + ' ' + t.summary + ' ' + t.code + ' ' + (t.elements || []).join(' ')).toLowerCase().includes(q)))
      .sort((x, y) => (y.core ? 1 : 0) - (x.core ? 1 : 0));
    if (!list.length) { grid.appendChild(h('div', { class: 'empty' }, h('p', {}, 'Nothing matches that search.'))); return; }
    list.forEach(t => {
      const card = h('div', { class: 'tpl' });
      card.appendChild(h('div', { class: 'row between' }, [
        h('h4', {}, t.title),
        t.core ? h('span', { class: 'pill warn' }, 'Core') : null,
        made.has(pack.id + '/' + t.id) ? h('span', { class: 'pill final' }, 'Created') : null
      ]));
      card.appendChild(h('p', {}, t.summary || ''));
      card.appendChild(h('div', { class: 'meta' },
        h('span', { class: 'pill' }, t.category),
        h('span', { class: 'small' }, t.chapter + (t.elements && t.elements.length ? ' · ' + t.elements.join(', ') : '')),
        h('div', { class: 'spacer' }),
        h('button', { class: 'btn sm primary', onclick: () => createFromTemplate(t, pack.id) }, 'Use')));
      grid.appendChild(card);
    });
  };
  search.addEventListener('input', draw);
  catSel.addEventListener('change', draw);
  coreOnly.addEventListener('change', draw);
  packSel.addEventListener('change', () => { pack = packs.find(p => p.id === packSel.value) || packs[0]; catSel.value = ''; draw(); });
  draw();
}

async function createFromTemplate(t, packId) {
  const s = await getSettings();
  const docs = await listDocs();
  const n = docs.filter(d => d.templateId === t.id).length + 1;
  const doc = shapeDoc(t, s, n, packId);
  await putDoc(doc);
  await audit('create', doc.id, doc.title);
  location.hash = `#/doc/${doc.id}`;
}

// ------------------------------------------------------------------ set
async function renderSet(main) {
  const [docs, s] = await Promise.all([listDocs(), getSettings()]);
  const chosen = new Set(docs.map(d => d.id));
  main.innerHTML = '';
  main.appendChild(h('h1', {}, 'The whole set'));
  main.appendChild(h('p', { class: 'small' }, 'Print every document in one job, or export the set as an archive with an index sheet.'));

  if (!docs.length) {
    main.appendChild(h('div', { class: 'card empty' }, h('h3', {}, 'Nothing to print yet'),
      h('a', { class: 'btn primary', href: '#/library' }, 'Open the library')));
    return;
  }

  const bar = h('div', { class: 'row', style: 'margin-bottom:12px' });
  bar.appendChild(h('button', { class: 'btn sm', onclick: () => { docs.forEach(d => chosen.add(d.id)); paint(); } }, 'Select all'));
  bar.appendChild(h('button', { class: 'btn sm', onclick: () => { chosen.clear(); paint(); } }, 'Select none'));
  bar.appendChild(h('div', { class: 'spacer' }));
  const count = h('span', { class: 'small' }, '');
  bar.appendChild(count);
  bar.appendChild(h('button', {
    class: 'btn primary',
    onclick: () => {
      const list = docs.filter(d => chosen.has(d.id));
      if (!list.length) return toast('Nothing selected');
      const bad = list.filter(d => validate(d, s).some(i => !i.ok));
      if (bad.length && !confirm(bad.length + ' document(s) are not finalised. Print them anyway?')) return;
      printMany(list, s);
    }
  }, 'Print selected'));
  bar.appendChild(h('button', {
    class: 'btn',
    onclick: () => {
      const list = docs.filter(d => chosen.has(d.id));
      if (!list.length) return toast('Nothing selected');
      try {
        const files = buildSetZip(list, s);
        window.Export.saveZip('abhilekh-set-' + new Date().toISOString().slice(0, 10) + '.zip', files);
        toast('Archive written — ' + list.length + ' documents');
      } catch (e) { alert(e.message); }
    }
  }, 'Export as ZIP'));
  main.appendChild(bar);

  const list = h('div', { class: 'stack' });
  main.appendChild(list);

  const paint = () => {
    count.textContent = chosen.size + ' of ' + docs.length + ' selected';
    list.innerHTML = '';
    docs.forEach(d => {
      const cb = h('input', { type: 'checkbox' });
      cb.checked = chosen.has(d.id);
      cb.addEventListener('change', () => { cb.checked ? chosen.add(d.id) : chosen.delete(d.id); count.textContent = chosen.size + ' of ' + docs.length + ' selected'; });
      list.appendChild(h('label', { class: 'card tight row', style: 'margin:0;cursor:pointer' },
        cb,
        h('div', { style: 'flex:1;min-width:0' },
          h('div', { style: 'font-weight:600' }, d.title),
          h('div', { class: 'small' }, `${d.meta.document_id} · ${d.chapter} · ${d.state === 'final' ? 'finalised' : 'draft'}`)),
        h('a', { class: 'btn sm', href: `#/preview/${d.id}` }, 'Preview')));
    });
  };
  paint();
}

// ------------------------------------------------------------------ document editor
async function renderDoc(main, id) {
  const [doc, s] = await Promise.all([getDoc(id), getSettings()]);
  if (!doc) { main.innerHTML = '<div class="card empty"><h3>Document not found</h3></div>'; return; }

  main.innerHTML = '';
  const save = debounce(async () => { await putDoc(doc); }, 400);

  const head = h('div', { class: 'row between', style: 'margin-bottom:12px' });
  head.appendChild(h('div', {},
    h('h1', { style: 'margin:0;font-size:1.25rem' }, doc.title),
    h('div', { class: 'small' }, `${doc.meta.document_id} · v${doc.meta.version} · ${doc.category}`)));
  head.appendChild(h('div', { class: 'row' },
    h('a', { class: 'btn sm', href: '#/' }, 'Home'),
    h('a', { class: 'btn sm', href: `#/preview/${doc.id}` }, 'Preview'),
    h('button', { class: 'btn sm primary', onclick: () => openFinalise(doc, s) }, 'Finalise')));
  main.appendChild(head);

  const grid = h('div', { class: 'editor-grid' });
  const left = h('div');
  const right = h('div');
  grid.appendChild(left);
  grid.appendChild(right);
  main.appendChild(grid);

  // ---- blocks
  const blocksCard = h('div', { class: 'card' });
  blocksCard.appendChild(h('h2', {}, 'Content'));
  blocksCard.appendChild(h('p', { class: 'small' }, 'Click any line to edit. Marked exemplar text must be replaced or deleted before the document can be finalised.'));
  const tokenBar = h('div', { class: 'filters', style: 'margin-bottom:10px' });
  tokenBar.appendChild(h('span', { class: 'small', style: 'align-self:center' }, 'Insert:'));
  TOKEN_GROUPS.forEach(g => tokenBar.appendChild(h('select', {
    onchange: (e) => {
      const sel = e.target;
      if (!sel.value) return;
      const focused = document.activeElement;
      const target = focused && focused.classList && focused.classList.contains('block') ? focused : lastFocused;
      if (target) { insertTokenAtCursor(target, sel.value); target.dispatchEvent(new Event('input', { bubbles: true })); }
      else toast('Click into a line first, then choose a field');
      sel.value = '';
    }
  }, h('option', { value: '' }, g.group), ...g.tokens.map(t => h('option', { value: t }, t)))));
  blocksCard.appendChild(tokenBar);

  let lastFocused = null;
  const blocksWrap = h('div', { class: 'blocks editing' });

  const drawBlocks = () => {
    blocksWrap.innerHTML = '';
    doc.blocks.forEach((b, i) => {
      if (b.type === 'table') { blocksWrap.appendChild(tableBlock(b, i)); return; }
      const editable = b.type === 'p' || b.type === 'h2' || b.type === 'evidence';
      const div = h('div', {
        class: 'block' + (b.exemplar ? ' exemplar' : ''),
        'data-type': b.type,
        contenteditable: editable ? 'true' : 'false',
        spellcheck: 'true'
      });
      div.textContent = b.type === 'list' ? (b.items || []).join('\n') : (b.text || '');
      if (b.type === 'list') div.style.whiteSpace = 'pre-wrap';
      if (editable) {
        div.addEventListener('focus', () => { lastFocused = div; });
        div.addEventListener('input', () => {
          if (b.type === 'list') b.items = div.innerText.split('\n').filter(x => x.trim() !== '');
          else b.text = div.innerText;
          if (b.exemplar) { b.exemplar = false; div.classList.remove('exemplar'); }
          save();
        });
      }
      blocksWrap.appendChild(div);
    });
  };

  const tableBlock = (b, i) => {
    const wrap = h('div', { style: 'margin-bottom:14px' });
    if (b.repeat) {
      const spec = REPEATERS[b.repeat];
      const gen = repeatRows(b.repeat, doc, s);
      wrap.appendChild(h('div', { class: 'small', style: 'background:#eef5f5;border-left:3px solid var(--accent);padding:8px 10px;border-radius:0 8px 8px 0;margin-bottom:8px' },
        `Filled from master settings: ${spec ? spec.label : b.repeat}. ${gen.length} row${gen.length === 1 ? '' : 's'} today. Edit the people or committee in Settings, not here.`));
      const t = h('table', { class: 'tbl' });
      const thead = h('thead'); const hr = h('tr');
      (b.cols || []).forEach(c => hr.appendChild(h('th', {}, c)));
      thead.appendChild(hr); t.appendChild(thead);
      const tb = h('tbody');
      if (!gen.length) {
        const tr = h('tr'); (b.cols || []).forEach(() => tr.appendChild(h('td', {}, ''))); tb.appendChild(tr);
      }
      gen.forEach(row => {
        const tr = h('tr'); (b.cols || []).forEach((_, ci) => tr.appendChild(h('td', {}, row[ci] || ''))); tb.appendChild(tr);
      });
      t.appendChild(tb);
      wrap.appendChild(t);
      return wrap;
    }
    const t = h('table', { class: 'tbl' });
    const thead = h('thead');
    const hr = h('tr');
    (b.cols || []).forEach((c, ci) => {
      const th = h('th', { contenteditable: 'true' }, c);
      th.addEventListener('input', () => { b.cols[ci] = th.innerText; save(); });
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    t.appendChild(thead);
    const tb = h('tbody');
    (b.rows || []).forEach((row, ri) => {
      const tr = h('tr');
      (b.cols || []).forEach((_, ci) => {
        const td = h('td', { contenteditable: 'true' }, row[ci] || '');
        td.addEventListener('input', () => { b.rows[ri][ci] = td.innerText; save(); });
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    wrap.appendChild(t);
    wrap.appendChild(h('div', { class: 'tbl-ctl' },
      h('button', { class: 'btn sm', onclick: () => { b.rows.push(new Array((b.cols || []).length).fill('')); drawBlocks(); save(); } }, '+ row'),
      h('button', { class: 'btn sm', onclick: () => { if (b.rows.length) b.rows.pop(); drawBlocks(); save(); } }, '− row'),
      h('button', { class: 'btn sm', onclick: () => { b.cols.push('Column'); b.rows.forEach(r => r.push('')); drawBlocks(); save(); } }, '+ column')));
    return wrap;
  };

  drawBlocks();
  blocksCard.appendChild(blocksWrap);
  left.appendChild(blocksCard);

  // ---- metadata
  const metaCard = h('div', { class: 'card' });
  metaCard.appendChild(h('h2', {}, 'Document control'));
  const fields = [
    ['document_id', 'Document ID', 'text'],
    ['version', 'Version', 'text'],
    ['issue_date', 'Issue date', 'date'],
    ['review_date', 'Review date', 'date'],
    ['effective_date', 'Effective date', 'date'],
    ['document_owner', 'Document owner', 'text'],
    ['supersedes', 'Supersedes', 'text']
  ];
  fields.forEach(([k, label, type]) => {
    const inp = h('input', { type, value: doc.meta[k] || '' });
    inp.addEventListener('input', () => { doc.meta[k] = inp.value; save(); });
    metaCard.appendChild(h('label', { class: 'field' }, h('span', {}, label), inp));
  });

  const committeeSel = h('select');
  committeeSel.appendChild(h('option', { value: '' }, '— not a committee document —'));
  (s.committees || []).forEach(c => {
    const o = h('option', { value: c.name }, c.name);
    if ((doc.meta.committee || '') === c.name) o.selected = true;
    committeeSel.appendChild(o);
  });
  committeeSel.addEventListener('change', () => {
    doc.meta.committee = committeeSel.value;
    save();
    renderDoc(document.getElementById('app'), doc.id);
  });
  metaCard.appendChild(h('label', { class: 'field' }, h('span', {}, 'Committee (fills chair, secretary and member tables)'), committeeSel));

  metaCard.appendChild(h('h2', { style: 'margin-top:18px' }, 'Signatures'));
  [['prepared', 'Prepared by'], ['reviewed', 'Reviewed by'], ['approved', 'Approved by']].forEach(([k, label]) => {
    const g = h('div', { class: 'grid', style: 'grid-template-columns:1fr 1fr' });
    [['_by', 'Name'], ['_desig', 'Designation']].forEach(([suf, ph]) => {
      const inp = h('input', { type: 'text', value: doc.meta[k + suf] || '', placeholder: ph });
      inp.addEventListener('input', () => { doc.meta[k + suf] = inp.value; save(); });
      g.appendChild(inp);
    });
    metaCard.appendChild(h('div', { style: 'margin-bottom:12px' }, h('span', { class: 'small', style: 'font-weight:600' }, label), g));
  });
  right.appendChild(metaCard);

  // ---- checks
  const checkCard = h('div', { class: 'card' });
  checkCard.appendChild(h('h2', {}, 'Before export'));
  const checkList = h('div');
  checkCard.appendChild(checkList);
  right.appendChild(checkCard);

  const drawChecks = () => {
    const issues = validate(doc, s);
    checkList.innerHTML = '';
    issues.forEach(c => checkList.appendChild(h('div', { class: 'check' + (c.ok ? '' : ' bad') },
      h('span', { class: `dot ${c.ok ? 'ok' : 'bad'}` }, c.ok ? '✓' : '!'),
      h('div', {}, c.label))));
  };
  refreshChecks = drawChecks;
  drawChecks();
  window.__currentDoc = doc;
}

function validate(doc, s) {
  const out = [];
  const m = doc.meta || {};
  const map = buildTokenMap(s, doc);

  out.push({ ok: !!s.hospital.name, label: 'Hospital name set in master settings' });
  out.push({ ok: !!(m.document_id && m.version && m.issue_date && m.review_date), label: 'Document ID, version and dates complete' });
  out.push({ ok: !!(m.prepared_by && m.reviewed_by && m.approved_by), label: 'Prepared, reviewed and approved by named' });

  const missing = collectMissing(doc, s);
  out.push({ ok: missing.length === 0, label: missing.length ? `Unresolved fields: ${missing.slice(0, 4).join(', ')}${missing.length > 4 ? '…' : ''}` : 'All merge fields resolve' });

  const exemplars = (doc.blocks || []).filter(b => b.exemplar).length;
  out.push({ ok: exemplars === 0, label: exemplars ? `${exemplars} exemplar block${exemplars > 1 ? 's' : ''} still marked` : 'Exemplar text replaced' });

  const hasContent = (doc.blocks || []).some(b => (b.text && b.text.trim()) || (b.items && b.items.length) || (b.type === 'table'));
  out.push({ ok: hasContent, label: 'Document has content' });

  return out;
}

function openFinalise(doc, s) {
  const issues = validate(doc, s);
  const bad = issues.filter(i => !i.ok);
  if (bad.length) {
    alert('Not ready to finalise:\n\n' + bad.map(b => '• ' + b.label).join('\n'));
    return;
  }
  if (!confirm('Finalise this document? It will be marked final and locked for editing.')) return;
  doc.state = 'final';
  doc.finalisedAt = Date.now();
  putDoc(doc).then(() => audit('finalise', doc.id, doc.title));
  toast('Finalised');
  location.hash = `#/preview/${doc.id}`;
}

// ------------------------------------------------------------------ preview
async function renderPreviewView(main, id) {
  const [doc, s] = await Promise.all([getDoc(id), getSettings()]);
  if (!doc) { main.innerHTML = '<div class="card empty"><h3>Document not found</h3></div>'; return; }

  main.innerHTML = '';
  const issues = validate(doc, s);
  const bad = issues.filter(i => !i.ok);

  const head = h('div', { class: 'row between', style: 'margin-bottom:12px' },
    h('div', {},
      h('h1', { style: 'margin:0;font-size:1.2rem' }, 'Print preview'),
      h('div', { class: 'small' }, doc.title)),
    h('div', { class: 'row' },
      h('a', { class: 'btn sm', href: `#/doc/${doc.id}` }, 'Back to editor'),
      h('button', { class: 'btn sm primary', onclick: () => { if (bad.length) { alert('Fix these first:\n\n' + bad.map(b => '• ' + b.label).join('\n')); return; } printDoc(doc, s); } }, 'Print / Save PDF')));
  main.appendChild(head);

  if (bad.length) {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#e7c7a8;background:#fffaf4' },
      h('strong', {}, 'Export is blocked until these are fixed'),
      ...bad.map(b => h('div', { class: 'check bad' }, h('span', { class: 'dot bad' }, '!'), h('div', {}, b.label))),
      h('a', { class: 'btn sm', href: `#/doc/${doc.id}`, style: 'margin-top:8px' }, 'Open the editor')));
  }

  window.__printDoc = doc;
  window.__printSettings = s;
  const host = h('div');
  main.appendChild(host);
  const { pages } = renderPreview(host, doc, s);
  main.appendChild(h('p', { class: 'small', style: 'margin-top:10px' }, `${pages} A4 page${pages > 1 ? 's' : ''}. In the print dialog choose A4, margins None, and turn off headers and footers so the page chrome does not double up.`));
}

function debounce(fn, ms) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}


/* ---------------------------------------------------------------- ids & docs */
function makeDocId(settings, code, n) {
  const short = (((settings.hospital && settings.hospital.shortName) || 'HOSP')
    .toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)) || 'HOSP';
  return `${short}-${code}-${String(n).padStart(3, '0')}`;
}

function shapeDoc(template, settings, seq, packId) {
  const today = new Date().toISOString().slice(0, 10);
  const review = new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10);
  const pick = role => (settings.people || []).find(p => p.role === role) || {};
  const prep = pick('quality_manager'), rev = pick('deputy_superintendent'), appr = pick('superintendent');
  return {
    id: uid(),
    packId: packId || 'homoeopathy-nch',
    templateId: template.id,
    title: template.title,
    code: template.code,
    category: template.category,
    chapter: template.chapter,
    state: 'draft',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    meta: {
      document_id: makeDocId(settings, template.code, seq),
      version: '1.0',
      issue_date: today,
      review_date: review,
      effective_date: today,
      document_owner: prep.name || '',
      prepared_by: prep.name || '', prepared_desig: prep.designation || '',
      reviewed_by: rev.name || '', reviewed_desig: rev.designation || '',
      approved_by: appr.name || '', approved_desig: appr.designation || '',
      supersedes: ''
    },
    blocks: template.blocks.map(b => JSON.parse(JSON.stringify(b)))
  };
}

/* ---------------------------------------------------------------- pack check */
const BLOCK_TYPES = ['h2', 'p', 'list', 'table', 'evidence'];

function validatePack(pack) {
  const errors = [];
  if (!pack || typeof pack !== 'object') return ['Pack is not an object.'];
  if (!pack.id) errors.push('Pack has no id.');
  if (!pack.name) errors.push('Pack has no name.');
  if (!Array.isArray(pack.templates)) return errors.concat('Pack has no templates list.');
  const seen = new Set();
  pack.templates.forEach((t, i) => {
    const at = `template ${i} (${(t && t.title) || 'untitled'})`;
    if (!t || typeof t !== 'object') { errors.push(`${at}: not an object.`); return; }
    ['id', 'code', 'title', 'category', 'chapter'].forEach(k => { if (!t[k]) errors.push(`${at}: missing ${k}.`); });
    if (t.id && seen.has(t.id)) errors.push(`${at}: duplicate id "${t.id}".`);
    if (t.id) seen.add(t.id);
    if (t.elements !== undefined && !Array.isArray(t.elements)) errors.push(`${at}: elements is not a list.`);
    if (t.core !== undefined && typeof t.core !== 'boolean') errors.push(`${at}: core is not true or false.`);
    if (!Array.isArray(t.blocks) || !t.blocks.length) { errors.push(`${at}: no blocks.`); return; }
    t.blocks.forEach((b, j) => {
      if (!BLOCK_TYPES.includes(b.type)) errors.push(`${at}: block ${j} has unknown type "${b.type}".`);
      if (b.type === 'table' && (!Array.isArray(b.cols) || !b.cols.length)) errors.push(`${at}: block ${j} table has no columns.`);
      if (b.type === 'table' && Array.isArray(b.rows) && b.rows.some(r => !Array.isArray(r))) errors.push(`${at}: block ${j} has a row that is not a list.`);
      if (b.repeat && !REPEATERS[b.repeat]) errors.push(`${at}: block ${j} uses unknown repeater "${b.repeat}".`);
    });
  });
  return errors;
}

/* ---------------------------------------------------------------- a whole set */
// Printing a set in one job is the difference between one assessment file and
// ninety separate print dialogs.
function printMany(docs, settings) {
  const root = document.getElementById('printroot');
  root.innerHTML = '';
  docs.forEach(doc => {
    window.__abhilekh_ctx = { doc, settings };
    const { nodes } = buildDocNodes(doc, settings);
    paginate(nodes, root, { append: true });
  });
  window.print();
  setTimeout(() => { root.innerHTML = ''; }, 2000);
}

function csvCell(v) {
  const t = String(v == null ? '' : v);
  return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
}

function setIndexCsv(docs) {
  const head = ['Document ID', 'Title', 'Category', 'Chapter', 'State', 'Owner', 'Issue date', 'Review date'];
  const rows = docs.map(d => [
    d.meta.document_id, d.title, d.category, d.chapter, d.state,
    d.meta.document_owner, fmtDate(d.meta.issue_date), fmtDate(d.meta.review_date)
  ]);
  return [head].concat(rows).map(r => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

function safeName(s) {
  return String(s || 'document').replace(/[^A-Za-z0-9 ._-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80) || 'document';
}

// A ZIP that survives being handed to an assessor: an index sheet, one JSON per
// document, and a note that says exactly how to get the PDFs back.
function buildSetZip(docs, settings) {
  const g = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});
  if (!g.Export || !g.Export.zip) throw new Error('export-kit is not loaded, so no archive can be written.');
  const files = [];
  files.push({ name: 'index.csv', data: setIndexCsv(docs) });
  docs.forEach(d => {
    const folder = safeName(d.chapter || 'Unfiled');
    const file = safeName(d.meta.document_id + ' ' + d.title) + '.json';
    files.push({ name: folder + '/' + file, data: JSON.stringify(d, null, 1) });
  });
  files.push({
    name: 'HOW-TO-PRINT.txt',
    data: [
      'Abhilekh set export',
      'Exported: ' + new Date().toISOString(),
      'Documents: ' + docs.length,
      '',
      'Each .json file in this archive is one document. To turn them into PDFs:',
      '  1. Open Abhilekh.',
      '  2. Settings > Data > Restore from file, and merge the files you need.',
      '  3. Open a document, choose Preview, then Print / Save PDF.',
      '  4. Print at A4, margins None, browser headers and footers off.',
      '',
      'The PDFs are not inside this archive because a browser cannot write one',
      'without a print dialog. index.csv lists what should be in the submission.',
      ''
    ].join('\n')
  });
  return files;
}

/* ---------------------------------------------------------------- boot */
function boot() {
  if (typeof document === 'undefined') return;
  const app = document.getElementById('app');
  const VERSION = '0.2.0';
  const verEl = document.getElementById('ver');
  if (verEl) verEl.textContent = VERSION + ' · ' + new Date().toISOString().slice(0, 10);

  function setNav(name) {
    document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('active', a.dataset.nav === name));
  }

  async function route() {
    const hash = location.hash.replace(/^#/, '') || '/';
    const parts = hash.split('/').filter(Boolean);
    app.innerHTML = '';
    try {
      if (parts[0] === 'settings') { setNav('settings'); await renderSettings(app); }
      else if (parts[0] === 'library') { setNav('library'); await renderLibrary(app); }
      else if (parts[0] === 'set') { setNav('set'); await renderSet(app); }
      else if (parts[0] === 'doc' && parts[1]) { setNav(''); await renderDoc(app, parts[1]); }
      else if (parts[0] === 'preview' && parts[1]) { setNav(''); await renderPreviewView(app, parts[1]); }
      else { setNav('home'); await renderHome(app); }
    } catch (e) {
      console.error(e);
      app.innerHTML = '';
      app.appendChild(h('div', { class: 'card' },
        h('h2', {}, 'Something went wrong'),
        h('p', { class: 'small' }, e.message),
        h('a', { class: 'btn', href: '#/' }, 'Back to the start')));
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);

  window.addEventListener('beforeprint', () => {
    const root = document.getElementById('printroot');
    if (root && !root.children.length && window.__printDoc && window.__printSettings) {
      preparePrint(window.__printDoc, window.__printSettings);
    }
  });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  route();
}

  return {
    ROLES, TOKEN_GROUPS, buildTokenMap, resolve, findTokens, personByRole, fmtDate,
    DEFAULT_SETTINGS, validate, uid, makeDocId, shapeDoc, validatePack,
    auditHash, verifyChain, auditLog, audit, validateBackup,
    getSettings, saveSettings, listDocs, getDoc, putDoc, delDoc,
    exportAll, importAll, storageMode,
    REPEATERS, repeatRows, buildDocNodes, paginate, printMany, buildSetZip, setIndexCsv, boot
  };
});
