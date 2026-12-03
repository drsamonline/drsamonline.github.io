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
    department: (m.department || ''),
    grievance_officer: ((settings.people || []).find(p => p.role === 'quality_manager') || {}).name || '',
    treating_practitioner: ((settings.people || []).find(p => p.role === 'superintendent') || {}).name || '',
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


/* ---------------------------------------------------------------- encryption */
// A passphrase, if the hospital sets one, encrypts every record before it reaches
// IndexedDB. The key is derived in the browser and never leaves it; losing the
// passphrase loses the data, which is the point of it.
const PBKDF2_ITER = 200000;

function b64FromBytes(bytes) {
  let bin = '';
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return (typeof btoa !== 'undefined' ? btoa(bin) : Buffer.from(bin, 'binary').toString('base64'));
}

function bytesFromB64(b64) {
  const bin = (typeof atob !== 'undefined' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary'));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveKey(passphrase, saltB64, iterations) {
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(String(passphrase)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: bytesFromB64(saltB64), iterations: iterations || PBKDF2_ITER, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
  );
}

async function encryptJSON(key, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(obj)));
  return { e: 1, iv: b64FromBytes(iv), ct: b64FromBytes(ct) };
}

async function decryptJSON(key, env) {
  if (!env || env.e !== 1) throw new Error('Not an encrypted record.');
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytesFromB64(env.iv) }, key, bytesFromB64(env.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}

function newSalt() { return b64FromBytes(crypto.getRandomValues(new Uint8Array(16))); }

/* ---------------------------------------------------------------- storage */
const DB_NAME = 'abhilekh';
const DB_VER = 1;

// When IndexedDB is unavailable (private mode, storage disabled, quota gone) the
// app keeps working in memory and says so. It never reports a failed save as saved.
let MEM = null;
let STORAGE_MODE = 'indexeddb';
let SKEY = null;          // the session key, in memory only
let ENC_META = null;      // {salt, iter} when a passphrase is set

function isLocked() { return !!ENC_META && !SKEY; }

async function wrap(obj) {
  if (!SKEY) return obj;
  return { __enc: await encryptJSON(SKEY, obj) };
}
async function unwrap(rec) {
  if (!rec || !rec.__enc) return rec;
  if (!SKEY) throw new Error('This record is encrypted. Unlock with the passphrase first.');
  return decryptJSON(SKEY, rec.__enc);
}
function mem() { if (!MEM) MEM = { settings: null, docs: [], audit: [] }; return MEM; }
// Tests and the file:// fallback run with no IndexedDB. Switching here keeps the
// same code path without pretending storage worked.
function useMemoryStorage() { MEM = { settings: null, docs: [], audit: [] }; STORAGE_MODE = 'memory'; return MEM; }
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
  numbering: { prefix: '', counters: {} },
  actingAs: { name: '', role: '' },
  users: [],
  print: { letterhead: false, letterheadOffsetMm: 35, watermark: 'auto' },
  language: 'en'
};

function normaliseSettings(v) {
  const base = plain(DEFAULT_SETTINGS);
  const out = Object.assign(base, v || {});
  out.hospital = Object.assign(base.hospital, (v && v.hospital) || {});
  out.people = (out.people || []).filter(p => p && typeof p === 'object');
  out.departments = out.departments || [];
  out.committees = (out.committees || []).map(c => Object.assign({ members: [] }, c, { members: Array.isArray(c.members) ? c.members : [] }));
  out.licences = out.licences || [];
  out.actingAs = Object.assign({ name: '', role: '' }, out.actingAs || {});
  out.users = Array.isArray(out.users) ? out.users : [];
  out.print = Object.assign({ letterhead: false, letterheadOffsetMm: 35, watermark: 'auto' }, out.print || {});
  out.language = ['en', 'both', 'hi', 'mr', 'gu', 'both-mr', 'both-gu'].includes(out.language) ? out.language : 'en';
  return out;
}

async function getSettings() {
  if (MEM) return normaliseSettings(MEM.settings);
  try {
    const s = await tx('kv', 'readonly');
    return normaliseSettings(await unwrap(await req(s.get('settings'))));
  } catch (e) { mem().settings = mem().settings || null; return normaliseSettings(mem().settings); }
}

async function saveSettings(settings) {
  const clean = plain(settings);
  if (MEM) { mem().settings = clean; return settings; }
  try {
    const s = await tx('kv', 'readwrite');
    await req(s.put(await wrap(clean), 'settings'));
    return settings;
  } catch (e) { STORAGE_MODE = 'memory'; mem().settings = clean; throw new Error('Storage is unavailable — this change is kept in memory only and will be lost when the tab closes.'); }
}

async function listDocs() {
  if (MEM) return mem().docs.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  try {
    const s = await tx('docs', 'readonly');
    const all = (await req(s.getAll())) || [];
    const out = [];
    for (const r of all) { const d = await unwrap(r); if (isDoc(d)) out.push(d); }
    return out.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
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
    const d = await unwrap(await req(s.get(id)));
    return isDoc(d) ? d : null;
  } catch (e) { return mem().docs.find(d => d.id === id) || null; }
}

async function putDoc(doc) {
  doc.updatedAt = Date.now();
  const clean = plain(doc);
  if (MEM) { const i = mem().docs.findIndex(d => d.id === doc.id); if (i >= 0) mem().docs[i] = clean; else mem().docs.push(clean); return doc; }
  try {
    const s = await tx('docs', 'readwrite');
    // the store's key path is `id`, so an encrypted record keeps it outside the envelope
    const rec = SKEY ? { id: clean.id, __enc: await encryptJSON(SKEY, clean) } : clean;
    await req(s.put(rec));
    return doc;
  } catch (e) {
    if (e && (e.name === 'DataError' || e.name === 'DataCloneError' || e.name === 'ConstraintError')) throw e;
    STORAGE_MODE = 'memory';
    const i = mem().docs.findIndex(d => d.id === doc.id);
    if (i >= 0) mem().docs[i] = clean; else mem().docs.push(clean);
    throw new Error('Storage is unavailable — this document is kept in memory only.');
  }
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

let ACTOR = '';
function setActor(name) { ACTOR = name || ''; }

async function audit(action, target, detail) {
  const prev = MEM
    ? (mem().audit.length ? mem().audit[mem().audit.length - 1].hash : '0'.repeat(64))
    : await (async () => { try { const s = await tx('audit', 'readonly'); const all = (await req(s.getAll())) || []; return all.length ? all[all.length - 1].hash : '0'.repeat(64); } catch (e) { return '0'.repeat(64); } })();
  const entry = {
    at: Date.now(), action, target: target || '', detail: detail || '',
    actor: ACTOR || 'local user', prev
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

/* ---------------------------------------------------------------- people & roles */
// The brief asks for four roles. There is no server, so this is honest about what
// it is: a local gate that keeps a viewer from editing and records who did what.
// It is not a defence against someone with the machine and the developer tools —
// that is stated in the README and in Settings → Users.
const ROLE_PERMS = {
  admin: ['read', 'edit', 'transition', 'publish', 'settings', 'delete', 'export'],
  qm: ['read', 'edit', 'transition', 'publish', 'export'],
  dept_head: ['read', 'edit', 'transition', 'export'],
  viewer: ['read', 'export']
};

const ROLE_LABEL = { admin: 'Admin', qm: 'Quality Manager', dept_head: 'Department Head', viewer: 'Viewer' };

let SESSION = null;   // { id, name, role }

function permsFor(role) { return ROLE_PERMS[role] || ROLE_PERMS.viewer; }
function can(perm) {
  if (!SESSION) return true;                     // no users set up: single-user mode
  return permsFor(SESSION.role).indexOf(perm) !== -1;
}

// A department head may only change documents belonging to their own department.
// A document with no department set belongs to nobody in particular, so it is left
// open rather than silently locked away from everyone.
function canEditDoc(doc) {
  if (!can('edit')) return false;
  if (!SESSION || SESSION.role !== 'dept_head') return true;
  const mine = String(SESSION.department || '').trim().toLowerCase();
  if (!mine) return true;                        // a head with no department is unscoped
  const theirs = String((doc.meta && doc.meta.department) || '').trim().toLowerCase();
  if (!theirs) return true;
  return mine === theirs;
}

function docLockReason(doc) {
  if (!can('edit')) return 'Your role is ' + roleLabel(SESSION ? SESSION.role : 'viewer') + '; it cannot edit documents.';
  if (!canEditDoc(doc)) return 'This document belongs to ' + ((doc.meta && doc.meta.department) || 'another department') + '; you are in ' + (SESSION.department || 'no department') + '.';
  return '';
}
function roleLabel(role) { return ROLE_LABEL[role] || role; }

async function hashPin(pin, salt) {
  const enc = new TextEncoder();
  const data = enc.encode(salt + ':' + String(pin));
  const buf = await crypto.subtle.digest('SHA-256', data);
  return b64FromBytes(buf);
}

async function addUser(user) {
  const s = await getSettings();
  s.users = s.users || [];
  const salt = newSalt().slice(0, 12);
  const rec = {
    id: uid(),
    name: String(user.name || '').trim(),
    role: ROLE_PERMS[user.role] ? user.role : 'viewer',
    department: user.department || '',
    salt,
    pin: user.pin ? await hashPin(user.pin, salt) : ''
  };
  s.users.push(rec);
  await saveSettings(s);
  await audit('user.add', rec.id, rec.name + ' as ' + roleLabel(rec.role));
  return rec;
}

async function removeUser(id) {
  const s = await getSettings();
  s.users = (s.users || []).filter(u => u.id !== id);
  await saveSettings(s);
  await audit('user.remove', id, '');
}

async function signIn(name, pin) {
  const s = await getSettings();
  const user = (s.users || []).find(u => u.name.toLowerCase() === String(name || '').trim().toLowerCase());
  if (!user) throw new Error('No user with that name.');
  if (user.pin) {
    const ok = await hashPin(pin || '', user.salt);
    if (ok !== user.pin) throw new Error('That PIN does not match.');
  }
  SESSION = { id: user.id, name: user.name, role: user.role, department: user.department || '' };
  setActor(user.name);
  await audit('sign.in', user.id, user.name + ' (' + roleLabel(user.role) + ')');
  return SESSION;
}

function signOut() { SESSION = null; setActor(''); }
function currentUser() { return SESSION; }

/* ---------------------------------------------------------------- overrides */
// The admin editor writes overrides rather than editing the shipped packs, so an
// upgrade can replace a pack without wiping local changes, and "reset" always has
// something to go back to.
async function getOverrides() {
  if (MEM) return mem().overrides || {};
  try { const s = await tx('kv', 'readonly'); return (await req(s.get('packOverrides'))) || {}; }
  catch (e) { return (mem().overrides) || {}; }
}

async function saveOverrides(all) {
  if (MEM) { mem().overrides = all; return all; }
  try { const s = await tx('kv', 'readwrite'); await req(s.put(plain(all), 'packOverrides')); }
  catch (e) { mem().overrides = all; }
  return all;
}

async function saveTemplateOverride(packId, template) {
  const all = await getOverrides();
  all[packId] = all[packId] || { replaced: {}, added: [] };
  // Look at the shipped packs as loaded from the scripts, not at the module cache:
  // the cache is empty until something asks for it, and a save must not depend on
  // what happens to have been opened first.
  const g = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});
  const shipped = (g.ABHILEKH_PACKS || []).find(p => p.id === packId)
    || PACKS.find(p => p.id === packId)
    || { templates: [] };
  const exists = (shipped.templates || []).some(t => t.id === template.id)
    || (all[packId].added || []).some(t => t.id === template.id);
  if (exists) all[packId].replaced[template.id] = JSON.parse(JSON.stringify(template));
  else {
    all[packId].added = (all[packId].added || []).filter(t => t.id !== template.id).concat([JSON.parse(JSON.stringify(template))]);
  }
  return saveOverrides(all);
}

async function clearTemplateOverride(packId, templateId) {
  const all = await getOverrides();
  if (all[packId]) {
    delete all[packId].replaced[templateId];
    all[packId].added = (all[packId].added || []).filter(t => t.id !== templateId);
  }
  return saveOverrides(all);
}

function applyOverrides(packs, overrides) {
  return packs.map(pk => {
    const ov = overrides && overrides[pk.id];
    if (!ov) return pk;
    const replaced = ov.replaced || {};
    const added = ov.added || [];
    const templates = pk.templates.map(t => (replaced[t.id] ? JSON.parse(JSON.stringify(replaced[t.id])) : t));
    added.forEach(a => { if (!templates.some(t => t.id === a.id)) templates.push(JSON.parse(JSON.stringify(a))); });
    return Object.assign({}, pk, { templates });
  });
}

/* ---------------------------------------------------------------- passphrase */
async function encMeta() {
  if (ENC_META) return ENC_META;
  try { const s = await tx('kv', 'readonly'); ENC_META = (await req(s.get('enc'))) || null; }
  catch (e) { ENC_META = null; }
  return ENC_META;
}

async function unlockWith(passphrase) {
  const meta = await encMeta();
  if (!meta) return false;
  const key = await deriveKey(passphrase, meta.salt, meta.iter);
  let probe;
  try {
    probe = await decryptJSON(key, meta.check);
  } catch (e) {
    // AES-GCM fails closed on the wrong key, and the browser's own message is empty
    throw new Error('That passphrase does not open this data.');
  }
  if (!probe || probe.ok !== true) throw new Error('That passphrase does not open this data.');
  SKEY = key;
  return true;
}

async function setPassphrase(passphrase) {
  if (isLocked()) throw new Error('Unlock the existing passphrase first.');
  const salt = newSalt();
  const key = await deriveKey(passphrase, salt, PBKDF2_ITER);
  const oldKey = SKEY;

  // everything already stored, read while it is still readable
  const settings = await getSettings();
  const docs = await listDocs();

  SKEY = key;
  const meta = { salt, iter: PBKDF2_ITER, check: await encryptJSON(key, { ok: true }) };
  try {
    const s = await tx('kv', 'readwrite');
    await req(s.put(meta, 'enc'));
  } catch (e) { ENC_META = meta; }
  ENC_META = meta;

  await saveSettings(settings);
  for (const d of docs) await putDoc(d);
  return { docs: docs.length };
}

async function clearPassphrase() {
  if (isLocked()) throw new Error('Unlock first.');
  const settings = await getSettings();
  const docs = await listDocs();
  SKEY = null;
  ENC_META = null;
  try { const s = await tx('kv', 'readwrite'); await req(s.delete('enc')); } catch (e) {}
  await saveSettings(settings);
  for (const d of docs) await putDoc(d);
  return { docs: docs.length };
}

/* ---------------------------------------------------------------- backup */
async function exportAll() {
  const [settings, docs, log] = await Promise.all([getSettings(), listDocs(), auditLog()]);
  const payload = { app: 'abhilekh', version: 1, exportedAt: new Date().toISOString(), settings, docs, audit: log };
  // Remember that a backup happened, so the app can nag before the only copy is lost.
  try {
    settings.backupAt = Date.now();
    await saveSettings(settings);
    await audit('backup', '', docs.length + ' documents');
  } catch (e) { /* a failed stamp must not stop the download */ }
  return payload;
}

function backupDue(settings, docCount) {
  if (!docCount) return { due: false, reason: 'nothing to lose yet' };
  const at = (settings && settings.backupAt) || 0;
  if (!at) return { due: true, days: null, reason: 'never backed up' };
  const days = Math.floor((Date.now() - at) / 86400000);
  return { due: days >= 7, days, reason: days >= 7 ? 'last backup ' + days + ' days ago' : 'backed up ' + days + ' day(s) ago' };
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
  let n = 0, skipped = 0, renumbered = 0;
  const existing = await listDocs();
  const clashes = findIdCollisions(payload.docs || [], existing);
  const taken = new Set(existing.map(d => d.meta && d.meta.document_id).filter(Boolean));
  const clashIds = new Set(clashes.map(c => c.incoming.id));
  if (clashIds.size) {
    const doFix = (mode === 'renumber');
    if (doFix) {
      let seq = 1;
      for (const d of payload.docs) {
        if (!clashIds.has(d.id)) continue;
        renumber(d, taken, ++seq);
        renumbered++;
      }
    }
  }
  for (const d of payload.docs || []) {
    if (!isDoc(d)) { skipped++; continue; }
    await putDoc(d); n++;
  }
  if (!MEM) { try { const as = await tx('audit', 'readwrite'); for (const e of payload.audit || []) { const { id, ...rest } = e; await req(as.add(rest)); } } catch (e) {} }
  else { for (const e of payload.audit || []) mem().audit.push(e); }
  await audit('import', '', `${n} documents imported (${mode}), ${skipped} skipped, ${renumbered} renumbered`);
  return { imported: n, skipped, clashes: clashes.length, renumbered };
}


// Document rendering, A4 pagination and print preview.

const MM = 96 / 25.4;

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
  // English primary, Hindi beneath, or Hindi alone. A block without Hindi falls
  // back to English and says so, rather than printing a silent gap.
  const lang = (settings && settings.language) || 'en';
  // which second language is in play: Hindi by default, Marathi when asked for
  const second = (lang === 'mr' || lang === 'both-mr') ? 'mr'
    : (lang === 'gu' || lang === 'both-gu') ? 'gu'
    : 'hi';
  // a translation supplied through the sheet beats the one built into the pack
  const overrides = (settings && settings.translations) || {};
  const hi = (b, key) => {
    const idx = (doc.blocks || []).indexOf(b);
    const ov = overrides[doc.packId + '|' + doc.templateId + '|' + idx];
    return (ov && ov[second]) || b[key + '_' + second] || b[key + '_hi'] || '';
  };
  const missingHi = new Set();

  const tx = (s) => {
    const r = resolve(s, map);
    r.missing.forEach(m => missing.add(m));
    return r.text;
  };

  for (const b of doc.blocks || []) {
    if (b.type === 'h2') {
      const en = tx(b.text);
      const hn = tx(hi(b, 'text'));
      if (!en.trim() && !hn.trim()) continue;
      if ((lang === 'hi' || lang === 'mr' || lang === 'gu') && hn.trim()) {
        const h = el('h2', 'hi', hn); h.dataset.keep = 'next'; nodes.push(h);
        continue;
      }
      if (!en.trim()) continue;
      const h = el('h2', '', en);
      h.dataset.keep = 'next';
      nodes.push(h);
      if ((lang === 'both' || lang === 'both-mr' || lang === 'both-gu') && hn.trim()) nodes.push(el('h2', 'hi', hn));
    } else if (b.type === 'p') {
      const en = tx(b.text);
      const hn = tx(hi(b, 'text'));
      if ((lang === 'hi' || lang === 'mr' || lang === 'gu') && hn.trim()) { nodes.push(el('p', 'hi', hn)); continue; }
      if (!en.trim()) continue;
      nodes.push(el('p', '', en));
      if ((lang === 'both' || lang === 'both-mr' || lang === 'both-gu') && hn.trim()) nodes.push(el('p', 'hi', hn));
    } else if (b.type === 'list') {
      const itemsEn = (b.items || []).map(i => tx(i)).filter(i => i.trim());
      const itemsHi = (b['items_' + second] || b.items_hi || []).map(i => tx(i)).filter(i => i.trim());
      if ((lang === 'hi' || lang === 'mr' || lang === 'gu') && itemsHi.length) {
        const ul = el('ul', 'hi');
        itemsHi.forEach(i => ul.appendChild(el('li', '', i)));
        nodes.push(ul);
        continue;
      }
      if (!itemsEn.length) continue;
      const ul = el('ul');
      itemsEn.forEach(i => ul.appendChild(el('li', '', i)));
      nodes.push(ul);
      if ((lang === 'both' || lang === 'both-mr' || lang === 'both-gu') && itemsHi.length) {
        const ul2 = el('ul', 'hi');
        itemsHi.forEach(i => ul2.appendChild(el('li', '', i)));
        nodes.push(ul2);
      }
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

  if (lang !== 'en') {
    (doc.blocks || []).forEach((b, i) => {
      if (b.type === 'table') return;
      const hasHi = (b['text_' + second] && String(b['text_' + second]).trim()) || (b['items_' + second] && b['items_' + second].length);
      const hasEn = (b.text && String(b.text).trim()) || (b.items && b.items.length);
      if (hasEn && !hasHi) missingHi.add(i);
    });
  }

  nodes.push(buildSignatureBlock(doc, settings, tx));
  return { nodes, missing: [...missing], missingHi: [...missingHi] };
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

function packLabel(doc) {
  const g = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});
  const packs = (g.ABHILEKH_PACKS || []).concat(PACKS || []);
  const pk = packs.find(p => p && p.id === (doc && doc.packId));
  return (pk && (pk.short || pk.name)) || '';
}

function paintChrome(page, n, total) {
  const hd = page.querySelector('.pg-hd');
  const ft = page.querySelector('.pg-ft');
  const g = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});
  const d = g.__abhilekh_ctx;
  if (!d) return;
  const { settings, doc: docu } = d;

  // Print-on-letterhead: the stationery already carries the logo and name, so the
  // page drops them and starts lower down. The controlled-copy watermark is drawn
  // on anything that has not been published, and clears itself when it is.
  const pr = settings.print || {};
  page.classList.toggle('letterhead', !!pr.letterhead);
  if (pr.letterhead) page.style.setProperty('--lh-offset', (Number(pr.letterheadOffsetMm) || 0) + 'mm');
  const wm = pr.watermark === 'off' ? false
    : pr.watermark === 'on' ? true
    : docState(docu) !== 'published';
  page.classList.toggle('wm', wm);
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
  // the label names the standard this document answers to, not whatever was typed
  // into the hospital profile, so an AYUSH document never prints "NCH"
  const label = packLabel(docu) || h.standardLabel || 'NABH';
  right.appendChild(el('div', 'hacc', h.accNo ? `Accredited by ${label}\n${h.accNo}` : label));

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
  const ov = await getOverrides();
  if (ov && Object.keys(ov).length) PACKS = applyOverrides(PACKS, ov);
  return PACKS;
}

async function loadPack() {
  const all = await loadPacks();
  return all[0];
}


// ------------------------------------------------------------------ home
async function renderHome(main) {
  const [settings, docs] = await Promise.all([getSettings(), listDocs()]);
  const ready = !!settings.hospital.name;
  main.innerHTML = '';

  main.appendChild(h('div', { class: 'row between', style: 'margin-bottom:16px' }, [
    h('div', {}, h('h1', {}, 'Abhilekh'), h('p', { class: 'small', style: 'margin:0' }, 'Accreditation documents, written once and reused.'))
  ]));

  if (DEMO) {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#cfe0e3;background:#f2f8f9' },
      h('h2', { style: 'margin-bottom:4px' }, 'This is the demo'),
      h('p', { class: 'small', style: 'margin:0 0 10px' },
        'One document from each category is open, so you can see how it works. Everything else is locked. The full app — the Windows or Linux build, or the folder on your own machine — has all 246 documents, with nothing locked and nothing sent anywhere.'),
      h('a', { class: 'btn primary', href: 'https://github.com/drsamonline/abhilekh/releases/latest' }, 'Download the full app')));
  }

  const prog = setupProgress(settings, docs);
  if (!prog.complete) {
    const next = ['', 'the hospital', 'who signs', 'the standard'][prog.step] || '';
    main.appendChild(h('div', { class: 'card', style: 'border-color:#e7c7a8;background:#fffaf4' },
      h('h2', { style: 'margin-bottom:4px' }, prog.step === 1 ? 'Start here' : 'Next: ' + next),
      h('p', { class: 'small', style: 'margin:0 0 10px' },
        prog.step === 1 ? 'Three short steps and you can print your first document.'
          : 'You are part-way through setup. Pick up where you left off.'),
      h('a', { class: 'btn primary', href: '#/start' }, prog.step === 1 ? 'Set up Abhilekh' : 'Continue setup')));
  }

  const bk = backupDue(settings, docs.length);
  if (bk.due) {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#e7c7a8;background:#fffaf4' },
      h('h2', { style: 'margin-bottom:4px' }, 'Back this up'),
      h('p', { class: 'small', style: 'margin:0 0 10px' }, bk.reason + '. Everything lives in this browser; clearing site data deletes it, and there is no server to recover from.'),
      h('div', { class: 'row' },
        h('button', {
          class: 'btn primary',
          onclick: async () => {
            const data = await exportAll();
            const g = typeof self !== 'undefined' ? self : window;
            g.Export.save('abhilekh-backup-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(data, null, 1), 'application/json');
            toast('Backup downloaded');
            renderHome(document.getElementById('app'));
          }
        }, 'Download backup'),
        h('a', { class: 'btn sm', href: '#/settings' }, 'Open settings'))));
  }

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

  const searchInput = h('input', { type: 'text', placeholder: 'Search everything written — titles, people, table cells…', style: 'margin-bottom:10px' });
  const searchOut = h('div');
  main.appendChild(searchInput);
  main.appendChild(searchOut);

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim();
    searchOut.innerHTML = '';
    if (!q) return;
    const r = searchDocs(docs, q);
    if (!r.hits.length) {
      searchOut.appendChild(h('div', { class: 'card' }, h('p', { class: 'small', style: 'margin:0' },
        'Nothing matches in ' + r.scanned + ' document' + (r.scanned === 1 ? '' : 's') + '.')));
      return;
    }
    const card = h('div', { class: 'card' });
    card.appendChild(h('div', { class: 'small', style: 'margin-bottom:8px' }, r.hits.length + ' of ' + r.scanned + ' documents match'));
    r.hits.slice(0, 25).forEach(hit => {
      card.appendChild(h('a', { class: 'check', href: `#/doc/${hit.doc.id}`, style: 'text-decoration:none;color:inherit;display:flex' },
        h('div', { style: 'min-width:0' },
          h('div', { style: 'font-weight:600' }, hit.doc.title),
          h('div', { class: 'small' }, (hit.doc.meta.document_id || '') + ' · ' + hit.snippet))));
    });
    searchOut.appendChild(card);
  });

  main.appendChild(h('div', { class: 'row between', style: 'margin:20px 0 10px' },
    h('h2', { style: 'margin:0' }, 'Recent documents'),
    h('div', { class: 'row' },
      h('button', {
        class: 'btn sm',
        onclick: () => {
          try {
            const ics = buildICS(docs, settings);
            const g = typeof self !== 'undefined' ? self : window;
            g.Export.save('abhilekh-reminders.ics', ics, 'text/calendar');
            toast('Calendar file written');
          } catch (e) { alert(e.message); }
        }
      }, 'Reminders (.ics)'),
      h('a', { class: 'btn sm', href: '#/library' }, 'New from library'))));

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
  const st = docState(d);
  const cls = st === 'published' ? 'final' : (st === 'draft' ? 'draft' : 'warn');
  const pill = h('span', { class: `pill ${cls}` }, stateLabel(d));
  return h('a', { class: 'card tight row between', href: `#/doc/${d.id}`, style: 'text-decoration:none;color:inherit;margin:0' },
    h('div', { style: 'min-width:0' },
      h('div', { style: 'font-weight:600' }, d.title),
      h('div', { class: 'small' }, `${d.meta.document_id || 'no ID'} · updated ${new Date(d.updatedAt).toLocaleDateString('en-IN')}`)),
    pill);
}

// ------------------------------------------------------------------ compare
async function previousVersions(doc) {
  const all = await listDocs();
  return all
    .filter(d => d.id !== doc.id && d.templateId === doc.templateId && d.packId === doc.packId)
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

async function renderDiff(main, id) {
  const [doc, s] = await Promise.all([getDoc(id), getSettings()]);
  if (!doc) { main.innerHTML = '<div class="card empty"><h3>Document not found</h3></div>'; return; }
  const others = await previousVersions(doc);

  main.innerHTML = '';
  main.appendChild(h('div', { class: 'row between', style: 'margin-bottom:12px' },
    h('div', {},
      h('h1', { style: 'margin:0;font-size:1.2rem' }, 'Compare versions'),
      h('div', { class: 'small' }, doc.title + ' · ' + (doc.meta.document_id || ''))),
    h('a', { class: 'btn sm', href: `#/doc/${doc.id}` }, 'Back to the document')));

  if (!others.length) {
    main.appendChild(h('div', { class: 'card empty' },
      h('h3', {}, 'Nothing to compare with'),
      h('p', {}, 'This is the only version of this template on this device. Duplicate the document to make a second version, and the two can be compared here before approval.')));
    return;
  }

  const sel = h('select', { style: 'max-width:420px;margin-bottom:14px' });
  others.forEach(o => sel.appendChild(h('option', { value: o.id },
    (o.meta.document_id || o.id) + ' · v' + (o.meta.version || '?') + ' · ' + (STATE_LABEL[docState(o)] || '') + ' · ' + new Date(o.updatedAt).toLocaleDateString('en-IN'))));
  main.appendChild(h('label', { class: 'field' }, h('span', {}, 'Compare this document against'), sel));

  const out = h('div');
  main.appendChild(out);

  const draw = async () => {
    const other = await getDoc(sel.value);
    const rows = diffDocs(other, doc);
    out.innerHTML = '';
    if (!rows.length) {
      out.appendChild(h('div', { class: 'card empty' }, h('p', {}, 'The two versions are identical.')));
      return;
    }
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, rows.length + ' difference' + (rows.length === 1 ? '' : 's')));
    card.appendChild(h('p', { class: 'small' }, 'Left is the older version, right is this one.'));

    rows.forEach(r => {
      const row = h('div', { style: 'border-top:1px solid var(--line-2);padding:10px 0' });
      if (r.kind === 'meta') {
        row.appendChild(h('div', { class: 'small', style: 'font-weight:700;color:var(--accent-dk)' }, r.label));
        row.appendChild(h('div', { class: 'small' }, h('span', { style: 'color:var(--warn)' }, r.old || '(blank)')));
        row.appendChild(h('div', { class: 'small' }, h('span', { style: 'color:var(--ok)' }, r.new || '(blank)')));
      } else if (r.kind === 'added') {
        row.appendChild(h('div', { class: 'small', style: 'color:var(--ok);font-weight:700' }, 'Added'));
        row.appendChild(h('div', { class: 'small', style: 'white-space:pre-wrap' }, r.text));
      } else if (r.kind === 'removed') {
        row.appendChild(h('div', { class: 'small', style: 'color:var(--warn);font-weight:700' }, 'Removed'));
        row.appendChild(h('div', { class: 'small', style: 'white-space:pre-wrap;text-decoration:line-through;opacity:.8' }, r.text));
      } else if (r.kind === 'replaced') {
        row.appendChild(h('div', { class: 'small', style: 'color:var(--warn);font-weight:700' }, 'Block replaced (' + r.oldType + ' → ' + r.newType + ')'));
        row.appendChild(h('div', { class: 'small', style: 'white-space:pre-wrap;text-decoration:line-through;opacity:.8' }, r.old));
        row.appendChild(h('div', { class: 'small', style: 'white-space:pre-wrap;color:var(--ok)' }, r.new));
      } else {
        row.appendChild(h('div', { class: 'small', style: 'font-weight:700;color:var(--accent-dk)' }, 'Changed'));
        const d = r.diff;
        row.appendChild(h('div', { class: 'small', style: 'white-space:pre-wrap' },
          h('span', {}, d.prefix),
          h('span', { style: 'background:#fdf1ea;color:var(--warn);text-decoration:line-through' }, d.oldMid),
          h('span', { style: 'background:#eaf5ee;color:var(--ok);font-weight:600' }, d.newMid),
          h('span', {}, d.suffix)));
      }
      card.appendChild(row);
    });
    out.appendChild(card);
  };

  sel.addEventListener('change', draw);
  await draw();
}

// ------------------------------------------------------------------ settings
async function renderSettings(main) {
  const s = await getSettings();
  if (!can('settings')) {
    main.innerHTML = '';
    main.appendChild(h('div', { class: 'card empty' },
      h('h2', {}, 'Settings'),
      h('p', {}, 'Your role is ' + roleLabel(SESSION ? SESSION.role : 'viewer') + '. Master settings are kept by an Admin.')));
    return;
  }
  main.innerHTML = '';
  main.appendChild(h('h1', {}, 'Master settings'));
  main.appendChild(h('p', { class: 'small' }, 'Fill once. Every document, signature block and register pulls from here.'));

  const tabs = h('div', { class: 'filters' });
  const body = h('div');
  const sections = ['Hospital', 'People', 'Departments', 'Committees', 'Licences', 'Users', 'Licence', 'Translations', 'Templates', 'Data'];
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

  settingsSaver = async () => { await saveSettings(s); setActor((s.actingAs || {}).name); };
  window.__settingsDraft = s;
}

function templateEditor(s) {
  const card = h('div', { class: 'card' });
  card.appendChild(h('h2', {}, 'Templates'));
  card.appendChild(h('p', { class: 'small' }, 'Add a document type, change an outline or fix a code without touching the code. Changes are stored on this device as overrides and survive an update to the shipped pack; Reset puts the shipped version back.'));

  let pack = null, template = null;
  const packSel = h('select', { style: 'min-width:240px' });
  const tplSel = h('select', { style: 'min-width:240px;margin-left:8px' });
  const body = h('div');
  const bulk = h('button', { class: 'btn primary', style: 'margin-left:auto', onclick: async () => {
    const missing = pack.templates.filter(t => !docs.some(d => d.packId === pack.id && d.templateId === t.id));
    if (!missing.length) { alert('Every document in this pack already exists.'); return; }
    const coreOnly = confirm('Create ' + missing.length + ' document' + (missing.length === 1 ? '' : 's') + ' for "' + pack.name + '"?\n\nOK = all of them.\nCancel = only the Core ones.');
    const list = coreOnly ? missing : missing.filter(t => t.core);
    const n = coreOnly ? missing.length : list.length;
    if (!n) { alert('No Core documents are missing.'); return; }
    if (!confirm('This will create ' + n + ' draft document' + (n === 1 ? '' : 's') + '. Continue?')) return;
    const r = await createPackDocuments(pack, s, { coreOnly });
    toast('Created ' + r.made + ', skipped ' + r.skipped);
    location.hash = '#/';
  } }, 'Create the whole set');

  const bar = h('div', { class: 'filters' });

  const load = async () => {
    const packs = await loadPacks();
    packSel.innerHTML = '';
    packs.forEach(pk => packSel.appendChild(h('option', { value: pk.id }, pk.name)));
    pack = packs[0];
    paintTemplates();
  };

  const paintTemplates = () => {
    tplSel.innerHTML = '';
    pack.templates.forEach(t => tplSel.appendChild(h('option', { value: t.id }, t.title + ' · ' + t.code)));
    template = pack.templates[0];
    paintEditor();
  };

  const paintEditor = () => {
    body.innerHTML = '';
    if (!template) return;
    const ovs = h('div');
    const f = h('div', { class: 'grid' });
    const mk = (label, key, type = 'text') => {
      const inp = h('input', { type, value: template[key] || '' });
      inp.addEventListener('input', () => { template[key] = inp.value; });
      return h('label', { class: 'field', style: 'margin:0' }, h('span', {}, label), inp);
    };
    f.appendChild(mk('Title', 'title'));
    f.appendChild(mk('Code', 'code'));
    f.appendChild(mk('Category', 'category'));
    f.appendChild(mk('Chapter', 'chapter'));
    body.appendChild(f);
    const sum = h('textarea', { style: 'margin-top:10px;min-height:60px' });
    sum.value = template.summary || '';
    sum.addEventListener('input', () => { template.summary = sum.value; });
    body.appendChild(h('label', { class: 'field' }, h('span', {}, 'Summary'), sum));

    body.appendChild(h('h3', { style: 'margin-top:16px' }, 'Blocks'));
    const list = h('div', { class: 'stack' });
    (template.blocks || []).forEach((b, i) => {
      const row = h('div', { class: 'card tight' });
      const head = h('div', { class: 'row between' },
        h('span', { class: 'pill' }, b.type),
        h('div', { class: 'row' },
          h('button', { class: 'btn sm', onclick: () => { if (i === 0) return; const t = template.blocks; [t[i-1], t[i]] = [t[i], t[i-1]]; paintEditor(); } }, '↑'),
          h('button', { class: 'btn sm', onclick: () => { const t = template.blocks; if (i === t.length - 1) return; [t[i+1], t[i]] = [t[i], t[i+1]]; paintEditor(); } }, '↓'),
          h('button', { class: 'btn sm danger', onclick: () => { template.blocks.splice(i, 1); paintEditor(); } }, 'Remove')));
      row.appendChild(head);
      if (b.type === 'table') {
        const colsInp = h('input', { type: 'text', value: (b.cols || []).join(' | ') });
        colsInp.addEventListener('input', () => { b.cols = colsInp.value.split('|').map(x => x.trim()).filter(Boolean); });
        row.appendChild(h('label', { class: 'field', style: 'margin:8px 0 0' }, h('span', {}, 'Columns, separated by |'), colsInp));
        const rowsInp = h('textarea', { style: 'min-height:70px' });
        rowsInp.value = (b.rows || []).map(r => (r || []).join(' | ')).join('\n');
        rowsInp.addEventListener('input', () => {
          b.rows = rowsInp.value.split('\n').filter(l => l.trim()).map(l => l.split('|').map(x => x.trim()));
        });
        row.appendChild(h('label', { class: 'field', style: 'margin:8px 0 0' }, h('span', {}, 'Rows, one per line, cells separated by |'), rowsInp));
      } else if (b.type === 'list') {
        const items = h('textarea', { style: 'min-height:70px' });
        items.value = (b.items || []).join('\n');
        items.addEventListener('input', () => { b.items = items.value.split('\n').filter(x => x.trim()); });
        row.appendChild(h('label', { class: 'field', style: 'margin:8px 0 0' }, h('span', {}, 'Items, one per line'), items));
      } else {
        const txt = h('textarea', { style: 'min-height:60px' });
        txt.value = b.text || '';
        txt.addEventListener('input', () => { b.text = txt.value; });
        row.appendChild(h('label', { class: 'field', style: 'margin:8px 0 0' }, h('span', {}, 'Text'), txt));
      }
      list.appendChild(row);
    });
    body.appendChild(list);

    body.appendChild(h('div', { class: 'filters', style: 'margin-top:10px' },
      h('span', { class: 'small', style: 'align-self:center' }, 'Add a block:'),
      ['h2', 'p', 'list', 'table', 'evidence'].map(kind => h('button', {
        class: 'btn sm',
        onclick: () => {
          template.blocks = template.blocks || [];
          if (kind === 'table') template.blocks.push({ type: 'table', cols: ['Column A', 'Column B'], rows: [['', '']] });
          else if (kind === 'list') template.blocks.push({ type: 'list', items: [''] });
          else template.blocks.push({ type: kind, text: '' });
          paintEditor();
        }
      }, kind))));

    const actions = h('div', { class: 'row', style: 'margin-top:14px' });
    actions.appendChild(h('button', {
      class: 'btn primary',
      onclick: async () => {
        const errs = validatePack({ id: 'x', name: 'y', templates: [template] });
        if (errs.length) { alert('Not saved:\n\n' + errs.join('\n')); return; }
        await saveTemplateOverride(pack.id, template);
        toast('Saved. Reopen the library to see it.');
        paintEditor();
      }
    }, 'Save this template'));
    actions.appendChild(h('button', {
      class: 'btn',
      onclick: async () => {
        if (!confirm('Reset this template to the shipped version?')) return;
        await clearTemplateOverride(pack.id, template.id);
        toast('Reset');
        location.reload();
      }
    }, 'Reset to shipped'));
    actions.appendChild(h('button', {
      class: 'btn',
      onclick: async () => {
        const copy = JSON.parse(JSON.stringify(template));
        copy.id = template.id + '-copy-' + Math.random().toString(36).slice(2, 6);
        copy.title = template.title + ' (copy)';
        copy.code = (template.code || 'DOC') + '2';
        await saveTemplateOverride(pack.id, copy);
        toast('Copied. Reopen this screen to edit it.');
      }
    }, 'Duplicate as a new type'));
    body.appendChild(actions);

    body.appendChild(h('p', { class: 'small', style: 'margin-top:10px' },
      'Overrides live on this device only. They travel with a backup file, and they do not change the pack in the repository.'));
  };

  packSel.addEventListener('change', async () => {
    const packs = await loadPacks();
    pack = packs.find(p => p.id === packSel.value) || packs[0];
    paintTemplates();
  });
  tplSel.addEventListener('change', () => {
    template = pack.templates.find(t => t.id === tplSel.value) || pack.templates[0];
    paintEditor();
  });

  bar.appendChild(packSel);
  bar.appendChild(tplSel);
  card.appendChild(bar);
  card.appendChild(body);
  load();
  return card;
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

    f.appendChild(h('h2', { style: 'margin-top:20px' }, 'Language'));
    const langSel = h('select', { 'aria-label': 'Language' });
    [['en', 'English only'],
     ['both', 'Bilingual — English, then Hindi beneath'],
     ['hi', 'Hindi only'],
     ['both-mr', 'Bilingual — English, then Marathi beneath'],
     ['mr', 'Marathi only'],
     ['both-gu', 'Bilingual — English, then Gujarati beneath'],
     ['gu', 'Gujarati only']].forEach(([v, l]) => {
      const o = h('option', { value: v }, l); if ((s.language || 'en') === v) o.selected = true; langSel.appendChild(o);
    });
    langSel.addEventListener('change', () => { s.language = langSel.value; settingsSaver(); });
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'Document language'), langSel));

    const uiSel = h('select');
    [['en', 'English'], ['hi', 'हिंदी']].forEach(([v, l]) => {
      const o = h('option', { value: v }, l); if ((s.uiLang || 'en') === v) o.selected = true; uiSel.appendChild(o);
    });
    uiSel.addEventListener('change', () => {
      s.uiLang = uiSel.value;
      settingsSaver();
      setUiLang(s.uiLang);
      document.querySelectorAll('.tabs a').forEach(a => { const k = a.dataset.nav; if (k && t(k) !== k) a.textContent = t(k); });
    });
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'Screen language'), uiSel));
    f.appendChild(h('p', { class: 'small', style: 'margin-top:-6px' }, 'Only the navigation and the document states are translated so far. The rest of the screen stays English.'));
    f.appendChild(h('p', { class: 'small', style: 'margin-top:-6px' }, 'Hindi, Marathi and Gujarati are provided where the text has been translated — the patient-facing set in every pack. Anything untranslated falls back to English and is listed under the export checks.'));

    f.appendChild(h('h2', { style: 'margin-top:20px' }, 'Printing'));
    f.appendChild(h('p', { class: 'small' }, 'Print on pre-printed letterhead drops the hospital logo and name from the header and starts the body lower down. The controlled-copy watermark prints on anything not yet published.'));
    const printGrid = h('div', { class: 'grid' });

    const lhChk = h('input', { type: 'checkbox' });
    lhChk.checked = !!(s.print && s.print.letterhead);
    lhChk.addEventListener('change', () => { s.print.letterhead = lhChk.checked; settingsSaver(); });
    printGrid.appendChild(h('label', { class: 'field', style: 'margin:0;display:flex;gap:8px;align-items:center' }, lhChk, 'Print on pre-printed letterhead'));

    const offInp = h('input', { type: 'number', min: '0', max: '80', value: (s.print && s.print.letterheadOffsetMm) || 35 });
    offInp.addEventListener('input', () => { s.print.letterheadOffsetMm = Number(offInp.value) || 0; settingsSaver(); });
    printGrid.appendChild(h('label', { class: 'field', style: 'margin:0' }, h('span', {}, 'Letterhead offset (mm)'), offInp));

    const wmSel = h('select');
    [['auto', 'Automatic — watermark until published'], ['on', 'Always'], ['off', 'Never']].forEach(([v, l]) => {
      const o = h('option', { value: v }, l); if ((s.print || {}).watermark === v) o.selected = true; wmSel.appendChild(o);
    });
    wmSel.addEventListener('change', () => { s.print.watermark = wmSel.value; settingsSaver(); });
    printGrid.appendChild(h('label', { class: 'field', style: 'margin:0' }, h('span', {}, 'Controlled-copy watermark'), wmSel));
    f.appendChild(printGrid);

    f.appendChild(h('h2', { style: 'margin-top:20px' }, 'Logos'));
    f.appendChild(h('p', { class: 'small' }, 'PNG or JPG. The hospital logo sits top-left, the accreditation logo top-right, both capped at 1.5 cm in print.'));
    const logos = h('div', { class: 'grid' });
    [['logo', 'Hospital logo'], ['accLogo', 'Accreditation logo']].forEach(([k, label]) => {
      const box = h('div', { class: 'card tight' });
      box.appendChild(h('div', { class: 'small', style: 'margin-bottom:6px' }, label));
      if (s.hospital[k]) box.appendChild(h('img', { src: s.hospital[k], style: 'max-height:60px;max-width:100%;display:block;margin-bottom:8px' }));
      const inp = h('input', { type: 'file', accept: 'image/*', 'aria-label': 'Choose a logo image' });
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
      const roleSel = h('select', { 'aria-label': 'Role' });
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

  Translations(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Translations'));
    card.appendChild(h('p', { class: 'small' }, 'Machine translation is good enough for a patient leaflet and not for a consent form. So the policy text is not machine translated: it goes out as a spreadsheet, your own staff or a translator fills it, and it comes back here.'));

    const langSel = h('select');
    [['hi', 'Hindi'], ['mr', 'Marathi'], ['gu', 'Gujarati']].forEach(([v, l]) => langSel.appendChild(h('option', { value: v }, l)));
    card.appendChild(h('label', { class: 'field' }, h('span', {}, 'Language'), langSel));

    const packSel = h('select', { 'aria-label': 'Pack' });
    card.appendChild(h('label', { class: 'field' }, h('span', {}, 'Pack'), packSel));

    const stat = h('p', { class: 'small' }, '');
    const refresh = async () => {
      const packs = await loadPacks();
      packSel.innerHTML = '';
      packs.forEach(pk => packSel.appendChild(h('option', { value: pk.id }, pk.name)));
      const pack = packs.find(x => x.id === packSel.value) || packs[0];
      const csv = translationSheet([pack], s, langSel.value);
      const lines = csv.split('\n').filter(Boolean);
      const rows = lines.length - 1;
      const lang = langSel.value;
      const iCur = splitCsvLine(lines[0]).indexOf('current_' + lang);
      const iTr = splitCsvLine(lines[0]).indexOf('translation_' + lang);
      let done = 0;
      for (let i = 1; i < lines.length; i++) {
        const c = splitCsvLine(lines[i]);
        if ((c[iCur] || '').trim() || (c[iTr] || '').trim()) done++;
      }
      const pct = rows ? Math.round(done * 100 / rows) : 0;
      stat.textContent = pack.templates.length + ' documents · ' + rows + ' blocks · ' + done + ' translated in this language (' + pct + '%).';
    };
    langSel.addEventListener('change', refresh);
    packSel.addEventListener('change', refresh);
    setTimeout(refresh, 0);
    card.appendChild(stat);

    card.appendChild(h('div', { class: 'row', style: 'margin-top:8px' },
      h('button', { class: 'btn primary', onclick: async () => {
        const packs = await loadPacks();
        const pack = packs.find(x => x.id === packSel.value);
        const csv = translationSheet([pack], s, langSel.value);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const a = h('a', { href: URL.createObjectURL(blob), download: pack.id + '-translation-' + langSel.value + '.csv' });
        document.body.appendChild(a); a.click(); a.remove();
        toast('Sheet downloaded');
      } }, 'Download the sheet')));

    card.appendChild(h('h3', { style: 'margin-top:16px' }, 'Load the filled sheet'));
    const file = h('input', { type: 'file', accept: '.csv,text/csv' });
    card.appendChild(file);
    card.appendChild(h('div', { class: 'row', style: 'margin-top:8px' },
      h('button', { class: 'btn', onclick: async () => {
        const f = file.files && file.files[0];
        if (!f) { alert('Choose a filled sheet first.'); return; }
        try {
          const text = await f.text();
          const res = parseTranslationSheet(text, langSel.value);
          s.translations = Object.assign({}, s.translations || {});
          Object.keys(res.overrides).forEach(k => {
            s.translations[k] = Object.assign({}, s.translations[k] || {}, res.overrides[k]);
          });
          await saveSettings(s);
          await audit('translations.import', langSel.value, res.added + ' blocks');
          toast('Loaded ' + res.added + ', skipped ' + res.skipped);
          refresh();
        } catch (e) { alert(e.message); }
      } }, 'Load translations')));

    card.appendChild(h('p', { class: 'small', style: 'margin-top:10px' }, 'A loaded translation is used everywhere that block appears, and beats the one built into the pack. Keep the sheet — it is your record of who translated what.'));
    return card;
  },

  Licence(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Licence'));
    const ed = licenceEdition();
    const state = !LICENCE ? 'No licence installed — the demo rules apply.'
      : LICENCE.status === 'expired' ? 'Licence expired on ' + (LICENCE.payload.expires || '') + '. Reading and printing continue; creating new documents does not.'
      : 'Licensed to ' + (LICENCE.payload.licensee || '') + ' · ' + (LICENCE.payload.edition || 'standard') +
        (LICENCE.payload.expires ? ' · expires ' + LICENCE.payload.expires : ' · no expiry');
    card.appendChild(h('p', { class: 'small' }, state));
    if (LICENCE) {
      card.appendChild(h('table', { class: 'tbl' },
        h('tbody', {},
          ...Object.keys(LICENCE.payload).filter(k => LICENCE.payload[k]).map(k =>
            h('tr', {}, h('td', {}, k), h('td', {}, String(LICENCE.payload[k])))))));
    }
    const mid = machineId();
    card.appendChild(h('p', { class: 'small' }, 'This machine: ' + mid + '. Give this code to whoever issues your licence if you want it tied to this computer. A licence without a machine code works on any machine.'));
    if (LICENCE && LICENCE.payload.machine && !licenceMatchesMachine(LICENCE)) {
      card.appendChild(h('p', { class: 'small', style: 'color:var(--warn)' }, 'This licence was issued for ' + LICENCE.payload.machine + ', not for this machine. It will not open the full app here.'));
    }
    card.appendChild(h('p', { class: 'small' }, 'A licence is a small file you are sent when you buy. Paste it below; it is checked offline with a signature this build already carries, and nothing is sent anywhere.'));
    const ta = h('textarea', { placeholder: 'Paste the two lines of your licence file', style: 'min-height:90px;font-family:ui-monospace,monospace;font-size:.8rem' });
    card.appendChild(ta);
    card.appendChild(h('div', { class: 'row', style: 'margin-top:8px' },
      h('button', { class: 'btn primary', onclick: async () => {
        try {
          const lic = await loadLicence(ta.value);
          s.licence = ta.value;
          await saveSettings(s);
          await audit('licence', '', (lic.payload.licensee || '') + ' · ' + (lic.payload.edition || ''));
          toast('Licence accepted');
          location.reload();
        } catch (e) { alert(e.message); }
      } }, 'Install licence'),
      LICENCE ? h('button', { class: 'btn', onclick: async () => {
        if (!confirm('Remove the licence from this copy?')) return;
        s.licence = ''; await saveSettings(s); toast('Licence removed'); location.reload();
      } }, 'Remove licence') : null));
    card.appendChild(h('p', { class: 'small', style: 'margin-top:10px' }, 'This build trusts one signing key. A licence not signed by it is refused.'));
    return card;
  },

  Users(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Users and roles'));
    card.appendChild(h('p', { class: 'small' }, 'Admin keeps settings and users; Quality Manager creates, reviews and publishes; Department Head creates and reviews; Viewer reads and exports. With no users added the app runs in single-user mode and asks for nothing.'));
    card.appendChild(h('p', { class: 'small', style: 'color:var(--warn)' }, 'This is a local gate, not a server. It stops a viewer editing by accident and records who did what. It does not stop someone with this computer and the developer tools.'));

    const list = h('div', { class: 'stack' });
    (s.users || []).forEach(u => {
      const row = h('div', { class: 'card tight' });
      row.appendChild(h('div', { class: 'row between' },
        h('div', {}, h('strong', {}, u.name), h('div', { class: 'small' }, roleLabel(u.role) + (u.department ? ' · ' + u.department : '') + (u.pin ? ' · PIN set' : ' · no PIN'))),
        h('button', { class: 'btn sm danger', onclick: async () => {
          if (!confirm('Remove ' + u.name + '?')) return;
          await removeUser(u.id);
          renderSettings(document.getElementById('app'));
        } }, 'Remove')));
      list.appendChild(row);
    });
    if (!(s.users || []).length) list.appendChild(h('p', { class: 'small' }, 'No users yet — single-user mode.'));
    card.appendChild(list);

    const f = h('div', { class: 'grid', style: 'margin-top:12px' });
    const nm = h('input', { type: 'text', placeholder: 'Full name' });
    const roleSel = h('select');
    Object.keys(ROLE_LABEL).forEach(r => roleSel.appendChild(h('option', { value: r }, ROLE_LABEL[r])));
    const pin = h('input', { type: 'password', placeholder: 'PIN (optional)' });
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'Name'), nm));
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'Role'), roleSel));
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'PIN'), pin));
    card.appendChild(f);
    card.appendChild(h('button', { class: 'btn primary', style: 'margin-top:8px', onclick: async () => {
      if (!nm.value.trim()) { alert('A name is required.'); return; }
      await addUser({ name: nm.value, role: roleSel.value, pin: pin.value });
      toast('User added');
      renderSettings(document.getElementById('app'));
    } }, 'Add user'));
    return card;
  },

  Templates(s) { return templateEditor(s); },

  Data(s) {
    const wrap = h('div', {});
    const sample = h('div', { class: 'card' });
    sample.appendChild(h('h2', {}, 'Sample hospital'));
    sample.appendChild(h('p', { class: 'small' }, 'Fills a plausible hospital — name, people, departments, committees, licences — and writes eight documents, two of them already through review. Useful to see what the app produces before you type your own. Everything it creates is marked, and one click removes all of it.'));
    sample.appendChild(h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: async () => {
        if (!confirm('Load the sample hospital? It replaces the hospital profile and the people on file, and adds eight sample documents.')) return;
        const r = await loadSampleData(s, 'homoeopathy-nch');
        toast('Loaded ' + r.documents + ' sample documents');
        location.reload();
      } }, 'Load sample data'),
      h('button', { class: 'btn', onclick: async () => {
        const r = await removeSampleData();
        toast('Removed ' + r.removed + ' sample documents');
        location.reload();
      } }, 'Remove sample documents')));
    wrap.appendChild(sample);
    wrap.appendChild(this.DataPanel(s));
    return wrap;
  },

  DataPanel(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Acting as'));
    card.appendChild(h('p', { class: 'small' }, 'Recorded in the audit log, and required to publish. This is interface-level only: a browser cannot prove who is at the keyboard.'));
    const acting = h('div', { class: 'grid' });
    const nameInp = h('input', { type: 'text', value: (s.actingAs && s.actingAs.name) || '', placeholder: 'Your name' });
    nameInp.addEventListener('input', () => { s.actingAs = s.actingAs || {}; s.actingAs.name = nameInp.value; settingsSaver(); });
    const roleSel = h('select');
    [['', '— choose a role —'], ['superintendent', 'Superintendent'], ['principal', 'Principal'],
     ['quality_manager', 'Quality Manager'], ['department_head', 'Department head'], ['viewer', 'Viewer']]
      .forEach(([v, l]) => { const o = h('option', { value: v }, l); if ((s.actingAs || {}).role === v) o.selected = true; roleSel.appendChild(o); });
    roleSel.addEventListener('change', () => { s.actingAs = s.actingAs || {}; s.actingAs.role = roleSel.value; settingsSaver(); });
    acting.appendChild(h('label', { class: 'field', style: 'margin:0' }, h('span', {}, 'Name'), nameInp));
    acting.appendChild(h('label', { class: 'field', style: 'margin:0' }, h('span', {}, 'Role'), roleSel));
    card.appendChild(acting);
    card.appendChild(h('div', { style: 'height:14px' }));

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
              const bad = validateBackup(payload);
              if (bad) { alert(bad); return; }
              const ok = confirm('Replace everything on this device with the backup?\n\nOK = replace.  Cancel = merge into what is here.');
              let mode = ok ? 'replace' : 'merge';
              if (!ok) {
                const here = await listDocs();
                const clashes = findIdCollisions(payload.docs || [], here);
                if (clashes.length) {
                  const fix = confirm(clashes.length + ' incoming document(s) share a document number with one already here, for example ' +
                    clashes[0].documentId + '.\n\nOK = renumber the incoming ones.  Cancel = keep both, with the same number.');
                  if (fix) mode = 'renumber';
                }
              }
              const r = await importAll(payload, mode);
              toast('Restored ' + r.imported + ' document(s)' + (r.renumbered ? ', ' + r.renumbered + ' renumbered' : '') + (r.skipped ? ', ' + r.skipped + ' skipped' : ''));
              renderSettings(document.getElementById('app'));
            } catch (e) { alert('Could not restore: ' + e.message); }
          });
          return inp;
        })())));

    card.appendChild(h('h2', { style: 'margin-top:22px' }, 'Passphrase'));
    card.appendChild(h('p', { class: 'small' }, 'Optional. With a passphrase set, every record is encrypted with AES-256-GCM before it is written, and the key is derived from the passphrase in this browser. There is no recovery: lose the passphrase and the data is unreadable.'));
    const encState = h('div', { class: 'small', style: 'margin-bottom:10px' }, '');
    const paintEnc = async () => {
      const meta = await encMeta();
      encState.textContent = meta ? 'Encryption is on for this installation.' : 'Encryption is off.';
      encState.style.color = meta ? 'var(--ok)' : 'var(--muted)';
    };
    paintEnc();
    card.appendChild(encState);
    card.appendChild(h('div', { class: 'row' },
      h('button', {
        class: 'btn',
        onclick: async () => {
          const p1 = prompt('Choose a passphrase. It cannot be recovered — write it down somewhere safe.');
          if (!p1) return;
          if (p1.length < 8) { alert('Use at least 8 characters.'); return; }
          const p2 = prompt('Repeat the passphrase.');
          if (p1 !== p2) { alert('The two do not match.'); return; }
          try {
            const r = await setPassphrase(p1);
            toast('Encrypted ' + r.docs + ' document(s)');
            paintEnc();
          } catch (e) { alert(e.message); }
        }
      }, 'Set or change passphrase'),
      h('button', {
        class: 'btn danger',
        onclick: async () => {
          if (!confirm('Remove the passphrase and store everything unencrypted? Export a backup first if you are unsure.')) return;
          try {
            const r = await clearPassphrase();
            toast('Decrypted ' + r.docs + ' document(s)');
            paintEnc();
          } catch (e) { alert(e.message); }
        }
      }, 'Remove passphrase')));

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
  const packSel = h('select', { style: 'min-width:260px', 'aria-label': 'Standard' });
  packs.forEach(pk => packSel.appendChild(h('option', { value: pk.id }, `${pk.name} — ${pk.templates.length} documents`)));
  packBar.appendChild(packSel);
  const packNote = h('p', { class: 'small', style: 'flex:1;min-width:240px;margin:0;align-self:center' }, '');
  packBar.appendChild(packNote);
  main.appendChild(packBar);

  const filters = h('div', { class: 'filters' });
  const search = h('input', { type: 'text', placeholder: 'Search documents…', style: 'flex:1;min-width:180px' });
  const coreOnly = h('input', { type: 'checkbox', id: 'coreonly' });
  const coreWrap = h('label', { class: 'btn sm', style: 'display:flex;gap:7px;align-items:center;cursor:pointer' }, coreOnly, 'Core only');
  const catSel = h('select', { 'aria-label': 'Category' });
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
      const locked = isLockedInDemo(pack, t);
      const card = h('div', { class: 'tpl' + (locked ? ' locked' : '') });
      if (locked) card.style.opacity = '0.55';
      card.appendChild(h('div', { class: 'row between' }, [
        h('h4', {}, t.title),
        t.core ? h('span', { class: 'pill warn' }, 'Core') : null,
        locked ? h('span', { class: 'pill warn' }, 'Locked in the demo') : null,
        made.has(pack.id + '/' + t.id) ? h('span', { class: 'pill final' }, 'Created') : null
      ]));
      card.appendChild(h('p', {}, t.summary || ''));
      card.appendChild(h('div', { class: 'meta' },
        h('span', { class: 'pill' }, t.category),
        h('span', { class: 'small' }, t.chapter + (t.elements && t.elements.length ? ' · ' + t.elements.join(', ') : '')),
        h('div', { class: 'spacer' }),
        locked
          ? h('button', { class: 'btn sm', onclick: () => alert('This document is not part of the demo.\n\nThe demo opens one document from each category. The full app — the Windows or Linux build, or the folder on your own machine — has all ' + pack.templates.length + ' documents and nothing locked.') }, 'Locked')
          : h('button', { class: 'btn sm primary', onclick: () => createFromTemplate(t, pack.id) }, 'Use')));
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
      const blocked = list.filter(d => !canExport(d));
      const printList = list.filter(d => canExport(d));
      if (!printList.length) return toast('Every selected document is superseded or obsolete');
      if (blocked.length) toast(blocked.length + ' superseded or obsolete document(s) skipped');
      const bad = printList.filter(d => validate(d, s).some(i => !i.ok));
      if (bad.length && !confirm(bad.length + ' document(s) are not finalised. Print them anyway?')) return;
      printMany(printList, s);
    }
  }, 'Print selected'));
  bar.appendChild(h('button', {
    class: 'btn',
    onclick: async () => {
      const withTables = docs.filter(d => (d.blocks || []).some(b => b.type === 'table'));
      if (!withTables.length) return toast('No document with a table yet');
      const names = [...new Set(withTables.map(d => d.title))];
      const pick = prompt('Compile a register from which document type?\n\n' + names.slice(0, 20).map((n, i) => (i + 1) + '. ' + n).join('\n') + '\n\nType a number.', '1');
      const idx = Number(pick) - 1;
      if (isNaN(idx) || idx < 0 || idx >= names.length) return;
      const title = names[idx];
      const sample = withTables.find(d => d.title === title);
      const reg = compileRegister(docs, sample.templateId, sample.packId);
      if (!reg.count) return alert('None of the ' + reg.considered + ' documents of that type have a filled row yet.');
      if (!confirm('Create a register with ' + reg.count + ' row(s) from ' + reg.considered + ' document(s)?')) return;

      const newDoc = {
        id: uid(),
        packId: sample.packId,
        templateId: 'register-' + sample.templateId,
        title: 'Register — ' + title,
        code: 'REG',
        category: 'Register',
        chapter: sample.chapter,
        state: 'draft',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        meta: Object.assign({}, sample.meta, {
          document_id: makeDocId(s, 'REG', docs.filter(d => d.code === 'REG').length + 1),
          version: '1.0',
          issue_date: new Date().toISOString().slice(0, 10),
          review_date: new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10)
        }),
        blocks: [
          { type: 'h2', text: '1. Register' },
          { type: 'p', text: 'Compiled from ' + reg.count + ' of ' + reg.considered + ' documents of type "' + title + '" on ' + new Date().toLocaleDateString('en-IN') + '. The register is a copy: correcting it does not correct the source document.' },
          { type: 'table', cols: reg.cols, rows: reg.rows }
        ]
      };
      await putDoc(newDoc);
      await audit('compile', newDoc.id, reg.count + ' rows from ' + title);
      location.hash = '#/doc/' + newDoc.id;
    }
  }, 'Compile a register'));
  bar.appendChild(h('button', {
    class: 'btn',
    onclick: async () => {
      const types = [...new Set(docs.map(d => d.title))];
      const candidates = [];
      for (const t of types) {
        const sample = docs.find(d => d.title === t);
        const r = compileActions(docs, sample.templateId, sample.packId);
        if (r.count) candidates.push({ t, sample, r });
      }
      if (!candidates.length) return alert('No document has a filled action table yet. Committee minutes are the usual source.');
      const pick = prompt('Gather actions from which document type?\n\n' +
        candidates.slice(0, 20).map((c, i) => (i + 1) + '. ' + c.t + ' — ' + c.r.count + ' action(s)').join('\n') + '\n\nType a number.', '1');
      const idx = Number(pick) - 1;
      if (isNaN(idx) || idx < 0 || idx >= candidates.length) return;
      const { t, sample, r } = candidates[idx];
      if (!confirm('Create an action-taken report with ' + r.count + ' action(s) from ' + r.considered + ' document(s)?')) return;

      const newDoc = {
        id: uid(),
        packId: sample.packId,
        templateId: 'atr-' + sample.templateId,
        title: 'Action Taken Report — ' + t,
        code: 'ATR',
        category: 'Register',
        chapter: sample.chapter,
        state: 'draft',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        meta: Object.assign({}, sample.meta, {
          document_id: makeDocId(s, 'ATR', docs.filter(d => d.code === 'ATR').length + 1),
          version: '1.0',
          issue_date: new Date().toISOString().slice(0, 10),
          review_date: new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10)
        }),
        blocks: [
          { type: 'h2', text: '1. Actions' },
          { type: 'p', text: 'Gathered from ' + r.count + ' action(s) across ' + r.considered + ' document(s) of type "' + t + '" on ' + new Date().toLocaleDateString('en-IN') + '. Update the status here and in the minutes; this report is a copy.' },
          { type: 'table', cols: r.cols, rows: r.rows }
        ]
      };
      await putDoc(newDoc);
      await audit('compile', newDoc.id, r.count + ' actions from ' + t);
      location.hash = '#/doc/' + newDoc.id;
    }
  }, 'Compile actions'));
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
          h('div', { class: 'small' }, `${d.meta.document_id} · ${d.chapter} · ${STATE_LABEL[docState(d)]}`)),
        h('a', { class: 'btn sm', href: `#/preview/${d.id}` }, 'Preview')));
    });
  };
  paint();
}

// ------------------------------------------------------------------ first run
async function renderStart(main) {
  const [s, docs, packs] = await Promise.all([getSettings(), listDocs(), loadPacks()]);
  const prog = setupProgress(s, docs);
  main.innerHTML = '';

  main.appendChild(h('h1', {}, 'Set up Abhilekh'));
  main.appendChild(h('p', { class: 'small' }, 'Three things and you can print a document. Each step saves as you go, and you can leave and come back.'));

  const steps = h('div', { class: 'row', style: 'gap:8px;margin:14px 0 18px;flex-wrap:wrap' });
  [['1', 'The hospital'], ['2', 'Who signs'], ['3', 'The standard']].forEach(([n, label], i) => {
    const done = prog.step > i + 1;
    const now = prog.step === i + 1;
    steps.appendChild(h('span', {
      class: 'pill ' + (done ? 'final' : (now ? 'warn' : ''))
    }, n + '. ' + label + (done ? ' ✓' : '')));
  });
  main.appendChild(steps);

  // ---- step 1: identity
  const c1 = h('div', { class: 'card' });
  c1.appendChild(h('h2', {}, '1. The hospital'));
  const g1 = h('div', { class: 'grid' });
  const f1 = (label, key, ph) => {
    const inp = h('input', { type: 'text', placeholder: ph || '', value: (s.hospital && s.hospital[key]) || '' });
    inp.addEventListener('input', async () => { s.hospital[key] = inp.value; await saveSettings(s); });
    return h('label', { class: 'field', style: 'margin:0' }, h('span', {}, label), inp);
  };
  g1.appendChild(f1('Name, as it appears on a document', 'name', 'Motiwala Homoeopathic Medical College & Hospital'));
  g1.appendChild(f1('Short name — goes into every document number', 'shortName', 'MHMCH'));
  g1.appendChild(f1('Address', 'address', 'Malegaon, Nashik'));
  g1.appendChild(f1('Phone', 'phone', '02554 …'));
  g1.appendChild(f1('Registration number', 'regNo', 'MH/CE/2024/001'));
  g1.appendChild(f1('Accreditation number', 'accNo', 'NCH-MES-2026-118'));
  c1.appendChild(g1);
  c1.appendChild(h('p', { class: 'small', style: 'margin-top:8px' }, 'The short name is the prefix of every document number. Choose it once; changing it later renumbers only new documents.'));
  main.appendChild(c1);

  // ---- step 2: signers
  const c2 = h('div', { class: 'card' });
  c2.appendChild(h('h2', {}, '2. Who signs'));
  c2.appendChild(h('p', { class: 'small' }, 'Every document carries prepared by, reviewed by and approved by. Put the names in once here.'));
  const quick = [['superintendent', 'Superintendent', 'Approved by'],
                 ['deputy_superintendent', 'Deputy Superintendent', 'Reviewed by'],
                 ['quality_manager', 'Quality Manager', 'Prepared by'],
                 ['principal', 'Principal', 'Signs the college documents']];
  const g2 = h('div', { class: 'grid' });
  quick.forEach(([role, label, note]) => {
    const person = (s.people || []).find(p => p.role === role) || {};
    const nm = h('input', { type: 'text', placeholder: 'Dr …', value: person.name || '' });
    const dg = h('input', { type: 'text', placeholder: label, value: person.designation || label });
    const save = async () => {
      if (!nm.value.trim()) return;
      s.people = s.people || [];
      let p = s.people.find(x => x.role === role);
      if (!p) { p = { id: uid(), role }; s.people.push(p); }
      p.name = nm.value.trim();
      p.designation = dg.value.trim() || label;
      await saveSettings(s);
    };
    nm.addEventListener('input', save);
    dg.addEventListener('input', save);
    g2.appendChild(h('label', { class: 'field', style: 'margin:0' },
      h('span', {}, label + ' — ' + note), nm, dg));
  });
  c2.appendChild(g2);
  main.appendChild(c2);

  // ---- step 3: the standard
  const c3 = h('div', { class: 'card' });
  c3.appendChild(h('h2', {}, '3. The standard'));
  c3.appendChild(h('p', { class: 'small' }, 'Pick the standard this hospital is assessed against. Abhilekh will create one draft document for each template, ready to work through.'));
  const pick = h('select', { style: 'max-width:520px' });
  packs.forEach(pk => pick.appendChild(h('option', { value: pk.id }, pk.name + ' — ' + pk.templates.length + ' documents')));
  c3.appendChild(h('label', { class: 'field' }, h('span', {}, 'Standard'), pick));
  const coreChk = h('input', { type: 'checkbox' });
  c3.appendChild(h('label', { class: 'field', style: 'margin:0;display:flex;gap:8px;align-items:center' }, coreChk, 'Only the Core documents first'));
  c3.appendChild(h('div', { class: 'row', style: 'margin-top:10px' },
    h('button', { class: 'btn primary', onclick: async () => {
      if (!prog.hasIdentity) { alert('Add the hospital name and short name first.'); return; }
      const pk = packs.find(p => p.id === pick.value);
      const r = await createPackDocuments(pk, s, { coreOnly: coreChk.checked });
      toast('Created ' + r.made + ' document(s)');
      location.hash = '#/';
    } }, 'Create the documents'),
    h('a', { class: 'btn', href: '#/library' }, 'Choose documents myself')));

  main.appendChild(c3);

  main.appendChild(h('div', { class: 'row', style: 'margin-top:6px' },
    h('a', { class: 'btn', href: '#/' }, 'Skip for now')));
}

// ------------------------------------------------------------------ coverage
async function renderCoverage(main) {
  const [packs, docs, s] = await Promise.all([loadPacks(), listDocs(), getSettings()]);
  let pack = packs.find(p => p.chapterStats) || packs[0];
  main.innerHTML = '';
  main.appendChild(h('h1', {}, 'Coverage'));
  main.appendChild(h('p', { class: 'small' }, 'What the standard asks for in each chapter, against what you have written. This is the gap list, not a score.'));

  const bulk = h('button', { class: 'btn primary', style: 'margin-left:auto', onclick: async () => {
    const missing = pack.templates.filter(t => !docs.some(d => d.packId === pack.id && d.templateId === t.id));
    if (!missing.length) { alert('Every document in this pack already exists.'); return; }
    const coreOnly = confirm('Create ' + missing.length + ' document' + (missing.length === 1 ? '' : 's') + ' for "' + pack.name + '"?\n\nOK = all of them.\nCancel = only the Core ones.');
    const list = coreOnly ? missing : missing.filter(t => t.core);
    const n = coreOnly ? missing.length : list.length;
    if (!n) { alert('No Core documents are missing.'); return; }
    if (!confirm('This will create ' + n + ' draft document' + (n === 1 ? '' : 's') + '. Continue?')) return;
    const r = await createPackDocuments(pack, s, { coreOnly });
    toast('Created ' + r.made + ', skipped ' + r.skipped);
    location.hash = '#/';
  } }, 'Create the whole set');

  const prov = h('p', { class: 'small', style: 'margin:0 0 10px' },
    (pack.document || '') + (pack.publisher ? ' · published by ' + pack.publisher : '') +
    (pack.effective ? ' · effective ' + pack.effective : '') +
    '. Nothing here reproduces their text; work from the edition they publish, and check it is current.');
  main.appendChild(prov);

  const bar = h('div', { class: 'filters' });
  const sel = h('select', { style: 'min-width:280px', 'aria-label': 'Standard' });
  packs.forEach(pk => sel.appendChild(h('option', { value: pk.id }, pk.name + (pk.chapterStats ? '' : ' — no chapter counts'))));
  sel.value = pack.id;
  bar.appendChild(sel);
  bar.appendChild(bulk);
  main.appendChild(bar);

  // ---- translation coverage, shown for every pack
  const tstats = translationStats(packs);
  const tCard = h('div', { class: 'card' });
  tCard.appendChild(h('h2', {}, 'Translation coverage'));
  tCard.appendChild(h('p', { class: 'small' }, 'Counted from the blocks in each pack. Tables are not translated yet, so they are left out of the denominator.'));
  const tTable = h('table', { class: 'tbl' });
  const tHead = h('thead'); const tHr = h('tr');
  ['Pack', 'Templates', 'Blocks', 'Hindi', 'Marathi', 'Gujarati', 'Docs with Hindi'].forEach(x => tHr.appendChild(h('th', {}, x)));
  tHead.appendChild(tHr); tTable.appendChild(tHead);
  const tBody = h('tbody');
  tstats.forEach(r => {
    const tr = h('tr');
    tr.appendChild(h('td', {}, r.name));
    tr.appendChild(h('td', {}, String(r.templates)));
    tr.appendChild(h('td', {}, String(r.blocks)));
    tr.appendChild(h('td', {}, r.hi + ' · ' + r.hiPct + '%'));
    tr.appendChild(h('td', {}, r.mr + ' · ' + r.mrPct + '%'));
    tr.appendChild(h('td', {}, String(r.gu)));
    tr.appendChild(h('td', {}, r.docsHi + ' of ' + r.templates));
    tBody.appendChild(tr);
  });
  tTable.appendChild(tBody);
  tCard.appendChild(tTable);
  main.appendChild(tCard);


  const body = h('div');
  main.appendChild(body);

  const draw = () => {
    body.innerHTML = '';
    const mine = docs.filter(d => d.packId === pack.id);

    if (!pack.chapterStats) {
      body.appendChild(h('div', { class: 'card' },
        h('p', { style: 'margin:0' }, pack.note || ''),
        h('p', { class: 'small', style: 'margin:10px 0 0' },
          'This standard is not organised into chapters with element counts, so there is no per-chapter gap to show. ' +
          mine.length + ' document' + (mine.length === 1 ? '' : 's') + ' from this pack are in the library, ' +
          mine.filter(d => d.state === 'final').length + ' of them finalised.')));
      return;
    }

    const chapters = Object.keys(pack.chapterStats);
    const totalElements = chapters.reduce((n, c) => n + pack.chapterStats[c].elements, 0);
    const totalCore = chapters.reduce((n, c) => n + (pack.chapterStats[c].core || 0), 0);
    const madeElements = new Set();
    mine.forEach(d => {
      const t = pack.templates.find(x => x.id === d.templateId);
      (t && t.elements || []).forEach(e => madeElements.add(e));
    });

    const summary = h('div', { class: 'grid', style: 'margin-bottom:14px' });
    [[String(totalElements), 'elements in the standard'], [String(totalCore), 'of them Core'],
     [String(pack.templates.length), 'templates available'],
     [String(mine.length), 'documents written'],
     [String(madeElements.size), 'elements with a document']]
      .forEach(([n, l]) => summary.appendChild(h('div', { class: 'card tight' },
        h('div', { style: 'font-size:1.5rem;font-weight:700;line-height:1.1' }, n),
        h('div', { class: 'small' }, l))));
    body.appendChild(summary);

    const t = h('table', { class: 'tbl' });
    const thead = h('thead'); const hr = h('tr');
    ['Chapter', 'Elements', 'Core', 'Templates', 'Written', 'Finalised', 'Coverage'].forEach(c => hr.appendChild(h('th', {}, c)));
    thead.appendChild(hr); t.appendChild(thead);
    const tb = h('tbody');
    chapters.forEach(c => {
      const st = pack.chapterStats[c];
      const tpls = pack.templates.filter(x => x.chapter === c).length;
      const written = mine.filter(d => d.chapter === c).length;
      const fin = mine.filter(d => d.chapter === c && d.state === 'final').length;
      const pct = Math.min(100, Math.round((written / Math.max(1, tpls)) * 100));
      const tr = h('tr');
      [c, String(st.elements), String(st.core || ''), String(tpls), String(written), String(fin), pct + '%'].forEach(v => tr.appendChild(h('td', {}, v)));
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    const wrap = h('div', { class: 'card' });
    wrap.appendChild(t);
    if (pack.statsNote) wrap.appendChild(h('p', { class: 'small', style: 'margin:10px 0 0' }, pack.statsNote));
    body.appendChild(wrap);

    body.appendChild(h('p', { class: 'small' },
      'Elements with a document counts the objective element codes the templates carry, not the number of elements satisfied. A document can serve several elements, and no document proves compliance on its own — the evidence column inside each template does.'));
  };

  sel.addEventListener('change', () => { pack = packs.find(p => p.id === sel.value) || packs[0]; draw(); });
  draw();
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
  const stateRow = h('div', { class: 'row', style: 'margin-top:8px' });
  const paintState = () => {
    stateRow.innerHTML = '';
    const st = docState(doc);
    stateRow.appendChild(h('span', { class: `pill ${st === 'published' ? 'final' : (st === 'draft' ? 'draft' : 'warn')}` }, stateLabel(doc)));
    nextStates(doc).forEach(nx => {
      stateRow.appendChild(h('button', {
        class: 'btn sm' + (nx === 'published' ? ' primary' : ''),
        onclick: async () => {
          if (nx === 'review' || nx === 'approved' || nx === 'published') {
            const bad = validate(doc, s).filter(i => !i.ok);
            if (bad.length) { alert('Fix these first:\n\n' + bad.map(b => '• ' + b.label).join('\n')); return; }
          }
          if (nx === 'published' && !confirm('Publish this document? Any published version of the same template becomes superseded.')) return;
          if (nx === 'superseded' || nx === 'obsolete') {
            if (!confirm('Mark this document ' + STATE_LABEL[nx].toLowerCase() + '? It can no longer be exported.')) return;
          }
          await setState(doc, nx, s);
          toast('Moved to ' + STATE_LABEL[nx]);
          renderDoc(document.getElementById('app'), doc.id);
        }
      }, '→ ' + (t(nx) || STATE_LABEL[nx])));
    });
  };
  paintState();
  head.appendChild(h('div', {},
    h('div', { class: 'row' },
      h('a', { class: 'btn sm', href: '#/' }, 'Home'),
      h('a', { class: 'btn sm', href: `#/diff/${doc.id}` }, 'Compare'),
      h('a', { class: 'btn sm', href: `#/preview/${doc.id}` }, 'Preview'),
      h('button', {
        class: 'btn sm',
        onclick: async () => {
          if (!canEditDoc(doc)) { alert(docLockReason(doc)); return; }
          if (!confirm('Create a new draft version of this document? The text is copied and the version number goes up.')) return;
          const copy = await duplicateDoc(doc, s);
          toast('New draft: ' + copy.meta.document_id + ' v' + copy.meta.version);
          location.hash = '#/doc/' + copy.id;
        }
      }, 'New version')),
    stateRow));
  main.appendChild(head);

  const grid = h('div', { class: 'editor-grid' });
  const left = h('div');
  const right = h('div');
  grid.appendChild(left);
  grid.appendChild(right);
  main.appendChild(grid);

  // ---- blocks
  const editable = canEdit(doc);
  const blocksCard = h('div', { class: 'card' });
  blocksCard.appendChild(h('h2', {}, 'Content'));
  if (!editable) {
    blocksCard.appendChild(h('div', { class: 'small', style: 'background:#fffaf4;border:1px solid #e7c7a8;border-radius:8px;padding:9px 11px;margin-bottom:10px' },
      'This document is ' + STATE_LABEL[docState(doc)].toLowerCase() + ' and can no longer be edited. Duplicate it to make a new version.'));
  }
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

  // the repertorisation panel, shown only where the document has such a table
  const repTable = (doc.blocks || []).find(b => b.type === 'table' && (b.cols || []).some(c => /^rubric$/i.test(String(c).trim())));
  if (repTable) {
    const repCard = h('div', { class: 'card' });
    repCard.appendChild(h('h2', {}, 'Repertorise'));
    repCard.appendChild(h('p', { class: 'small' }, 'Paste rubrics from your own repertory, one per line, as "rubric text | REM 3, REM 2". Grades run 1 to 3. Nothing is fetched; no rubric text ships with the app.'));

    let rubrics = [];
    const listBox = h('div');
    const rankBox = h('div');

    // search the bundled repertory, loaded on first use
    const searchRow = h('div', { class: 'filters' });
    // One source is wired into the panel today. A second (Hering 1889) loads through
    // loadRepertory(file) and searches with searchRepertory(); its switch is not
    // surfaced because the re-render path for it is not reliable yet, and a button
    // that does nothing is worse than no button. Recorded in docs/STATUS.md.
    const CHOSEN = REP_SOURCES[0].file;
    searchRow.appendChild(repInput);
    searchRow.appendChild(chapSel);
    repCard.appendChild(searchRow);
    repCard.appendChild(results);

    let REPDATA = null;
    const doSearch = () => {
      if (!REPDATA) return;
      const ci = chapSel.value === '' ? null : Number(chapSel.value);
      const hits = searchRepertory(REPDATA, repInput.value, ci, 25);
      results.innerHTML = '';
      if (!repInput.value.trim()) { results.appendChild(h('p', { class: 'small' }, 'Type to search ' + REPDATA.rubrics.length + ' rubrics from ' + REPDATA.meta.title + '.')); return; }
      if (!hits.length) { results.appendChild(h('p', { class: 'small' }, 'No rubric matches.')); return; }
      const t = h('table', { class: 'tbl' });
      const thead = h('thead'); const hr = h('tr');
      ['Rubric', 'Remedies', 'Grade', ''].forEach(x => hr.appendChild(h('th', {}, x)));
      thead.appendChild(hr); t.appendChild(thead);
      const tb = h('tbody');
      hits.forEach(hit => {
        const tr = h('tr');
        tr.appendChild(h('td', {}, hit.text));
        tr.appendChild(h('td', {}, String((hit.links || []).length)));
        const gsel = h('select', { style: 'width:70px' });
        [1, 2, 3].forEach(g => gsel.appendChild(h('option', { value: g, selected: g === 2 ? 'selected' : null }, String(g))));
        const gtd = h('td', {}); gtd.appendChild(gsel); tr.appendChild(gtd);
        const atd = h('td', {});
        atd.appendChild(h('button', { class: 'btn sm primary', onclick: () => {
          const entry = rubricToCase(REPDATA, hit);
          // the grade chosen here is the weight every remedy in the rubric carries
          const chosen = Number(gsel.value);
          Object.keys(entry.remedies).forEach(k => { entry.remedies[k] = Math.min(entry.remedies[k], chosen); });
          rubrics = rubrics.concat([entry]);
          paint();
        } }, 'Add'));
        tr.appendChild(atd);
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      results.appendChild(t);
    };

    const loadSource = () => {
      const chosen = CHOSEN || REP_SOURCES[0].file;
      results.innerHTML = '';
      results.appendChild(h('p', { class: 'small' }, 'Loading…'));
      chapSel.innerHTML = '';
      chapSel.appendChild(h('option', { value: '' }, 'All chapters'));
      loadRepertory(chosen).then(rep => {
        REPDATA = rep;
        (rep.chapters || []).forEach((name, i) => chapSel.appendChild(h('option', { value: i }, name)));
        results.innerHTML = '';
        const graded = rep.meta.graded !== false;
        results.appendChild(h('p', { class: 'small' }, 'Ready: ' + rep.rubrics.length + ' rubrics, ' + rep.remedies.length + ' remedies. ' + rep.meta.title + ', ' + rep.meta.year + '.'));
        if (!graded) {
          results.appendChild(h('p', { class: 'small', style: 'color:var(--warn)' },
            'This source carries no grades — the OCR did not capture the italics and bold that mark them. Use it to find remedies, not to rank them; anything added lands at grade 1.'));
        }
      }).catch(e => {
        results.innerHTML = '';
        results.appendChild(h('p', { class: 'small', style: 'color:var(--warn)' }, e.message + ' You can still paste rubrics below.'));
      });
    };
    loadSource();
    repInput.addEventListener('input', doSearch);
    chapSel.addEventListener('change', doSearch);

    repCard.appendChild(h('p', { class: 'small', style: 'margin-top:10px' }, 'Or paste rubrics from any other repertory, one per line, as "rubric text | REM 3, REM 2". Grades run 1 to 3.'));
    const ta = h('textarea', { placeholder: 'Fear of death | ACON 3, ARS 2\nRestless at night | ARS 3, ACON 1', style: 'min-height:90px;font-family:ui-monospace,monospace;font-size:.85rem' });
    const btn = h('button', { class: 'btn sm primary', onclick: () => {
      const parsed = parseRubrics(ta.value);
      if (!parsed.length) { alert('No rubrics recognised. Each line needs a rubric and at least one remedy with a grade.'); return; }
      rubrics = rubrics.concat(parsed);
      paint();
    } }, 'Add pasted rubrics');

    const paint = () => {
      listBox.innerHTML = '';
      if (!rubrics.length) { listBox.appendChild(h('p', { class: 'small' }, 'No rubrics yet.')); rankBox.innerHTML = ''; return; }
      const t = h('table', { class: 'tbl' });
      const thead = h('thead'); const hr = h('tr');
      ['Rubric', 'Remedies', ''].forEach(x => hr.appendChild(h('th', {}, x)));
      thead.appendChild(hr); t.appendChild(thead);
      const tb = h('tbody');
      rubrics.forEach((r, i) => {
        const tr = h('tr');
        tr.appendChild(h('td', {}, r.rubric));
        tr.appendChild(h('td', {}, Object.keys(r.remedies).map(k => k + ' ' + r.remedies[k]).join(', ')));
        const td = h('td', {});
        td.appendChild(h('button', { class: 'btn sm', onclick: () => { rubrics.splice(i, 1); paint(); } }, '×'));
        tr.appendChild(td);
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      listBox.appendChild(t);

      const scored = scoreRepertorisation(rubrics);
      rankBox.innerHTML = '';
      const rt = h('table', { class: 'tbl' });
      const rhead = h('thead'); const rhr = h('tr');
      ['Remedy', 'Score', 'In rubrics', 'Breadth', ''].forEach(x => rhr.appendChild(h('th', {}, x)));
      rhead.appendChild(rhr); rt.appendChild(rhead);
      const rtb = h('tbody');
      scored.slice(0, 10).forEach(row => {
        const tr = h('tr');
        tr.appendChild(h('td', { style: 'font-weight:600' }, row.remedy));
        tr.appendChild(h('td', {}, String(row.total)));
        tr.appendChild(h('td', {}, row.coverage + ' of ' + row.of));
        tr.appendChild(h('td', {}, row.breadth + '%'));
        const td = h('td', {});
        td.appendChild(h('button', { class: 'btn sm', onclick: () => {
          const top = scored.slice(0, 3);
          repTable.rows = [0, 1, 2].map(i => {
            const r = rubrics[i];
            if (!r) return ['', '', '', '', ''];
            const ordered = top.map(t2 => t2.remedy + ' ' + (r.remedies[t2.remedy] || ''));
            return [r.rubric, String(Math.max.apply(null, Object.values(r.remedies))), ordered[0] || '', ordered[1] || '', ordered[2] || ''];
          });
          save();
          drawBlocks();
          toast('Top three written into the case record table');
        } }, 'Use top 3 in the table'));
        tr.appendChild(td);
        rtb.appendChild(tr);
      });
      rt.appendChild(rtb);
      rankBox.appendChild(h('h3', {}, 'Ranking'));
      rankBox.appendChild(rt);
      rankBox.appendChild(h('p', { class: 'small' }, 'Score is the sum of grades. Breadth is how many of your rubrics the remedy appears in — a remedy strong in one rubric is not the same as one that runs through all of them.'));
    };

    repCard.appendChild(ta);
    repCard.appendChild(h('div', { class: 'row', style: 'margin:8px 0 14px' }, btn));
    repCard.appendChild(listBox);
    repCard.appendChild(rankBox);
    left.appendChild(repCard);
    paint();
  }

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

  if ((s.language || 'en') !== 'en') {
    const bh = buildDocNodes(doc, s).missingHi || [];
    const nm = (s.language === 'mr' || s.language === 'both-mr') ? 'Marathi'
      : (s.language === 'gu' || s.language === 'both-gu') ? 'Gujarati' : 'Hindi';
    out.push({ ok: bh.length === 0, label: bh.length ? `${bh.length} block(s) have no ${nm} yet` : `${nm} present for every block` });
  }

  const hasContent = (doc.blocks || []).some(b => (b.text && b.text.trim()) || (b.items && b.items.length) || (b.type === 'table'));
  out.push({ ok: hasContent, label: 'Document has content' });

  return out;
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
      h('button', { class: 'btn sm primary', onclick: () => {
        if (!canExport(doc)) { alert('This document is ' + STATE_LABEL[docState(doc)].toLowerCase() + ' and cannot be exported.'); return; }
        if (bad.length) { alert('Fix these first:\n\n' + bad.map(b => '• ' + b.label).join('\n')); return; }
        printDoc(doc, s);
      } }, 'Print / Save PDF')));
  main.appendChild(head);

  const left = graceLeft(doc);
  if (left !== null && left > 0) {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#e7c7a8;background:#fffaf4' },
      h('strong', {}, 'Superseded — printable for ' + left + ' more day' + (left === 1 ? '' : 's') + '.'),
      h('p', { class: 'small', style: 'margin:8px 0 0' }, 'A newer version has been published. Replace printed copies, then this one stops printing.')));
  }

  if (!canExport(doc)) {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#d9b3a3;background:#fdf1ea' },
      h('strong', {}, 'This document is ' + STATE_LABEL[docState(doc)].toLowerCase() + ' and cannot be exported.'),
      h('p', { class: 'small', style: 'margin:8px 0 0' }, 'Export is blocked for superseded and obsolete documents, so an old copy cannot be printed and filed by mistake. Duplicate it to create a current version.')));
  }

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


/* ---------------------------------------------------------------- diff */
// A word-level diff, small enough to read and honest about what it does: common
// prefix and suffix are matched exactly, and whatever sits between them is shown
// as the change. It is not a minimal edit script, and it does not pretend to be.
function diffText(oldText, newText) {
  const a = String(oldText == null ? '' : oldText);
  const b = String(newText == null ? '' : newText);
  if (a === b) return { same: true, prefix: a, oldMid: '', newMid: '', suffix: '' };

  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  let j = 0;
  while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;

  return {
    same: false,
    prefix: a.slice(0, i),
    oldMid: a.slice(i, a.length - j),
    newMid: b.slice(i, b.length - j),
    suffix: j ? a.slice(a.length - j) : ''
  };
}

function blockText(b) {
  if (!b) return '';
  if (b.type === 'list') return (b.items || []).join('\n');
  if (b.type === 'table') return (b.cols || []).join(' | ') + '\n' + (b.rows || []).map(r => (r || []).join(' | ')).join('\n');
  return b.text || '';
}

// Compare two versions of the same document. Blocks are matched by position,
// because that is how a person reads two drafts side by side.
function diffDocs(oldDoc, newDoc) {
  const out = [];
  const metaKeys = [
    ['document_id', 'Document ID'], ['version', 'Version'], ['issue_date', 'Issue date'],
    ['review_date', 'Review date'], ['effective_date', 'Effective date'],
    ['document_owner', 'Owner'], ['prepared_by', 'Prepared by'], ['reviewed_by', 'Reviewed by'],
    ['approved_by', 'Approved by'], ['supersedes', 'Supersedes'], ['committee', 'Committee']
  ];
  const om = (oldDoc && oldDoc.meta) || {};
  const nm = (newDoc && newDoc.meta) || {};
  metaKeys.forEach(([k, label]) => {
    const a = String(om[k] == null ? '' : om[k]);
    const b = String(nm[k] == null ? '' : nm[k]);
    if (a !== b) out.push({ kind: 'meta', label, old: a, new: b });
  });

  const ob = (oldDoc && oldDoc.blocks) || [];
  const nb = (newDoc && newDoc.blocks) || [];
  const max = Math.max(ob.length, nb.length);
  for (let i = 0; i < max; i++) {
    const a = ob[i], b = nb[i];
    if (!a) { out.push({ kind: 'added', index: i, text: blockText(b) }); continue; }
    if (!b) { out.push({ kind: 'removed', index: i, text: blockText(a) }); continue; }
    const ta = blockText(a), tb = blockText(b);
    if (ta === tb && a.type === b.type) continue;
    if (a.type !== b.type) { out.push({ kind: 'replaced', index: i, old: ta, new: tb, oldType: a.type, newType: b.type }); continue; }
    out.push({ kind: 'changed', index: i, diff: diffText(ta, tb) });
  }
  return out;
}

/* ---------------------------------------------------------------- ui strings */
// Only the strings listed here are translated. Everything else stays English,
// and the app does not pretend otherwise.
const UI = {
  en: {
    home: 'Home', library: 'Library', set: 'Set', coverage: 'Coverage', settings: 'Settings',
    draft: 'Draft', review: 'Under review', approved: 'Approved', published: 'Published',
    superseded: 'Superseded', obsolete: 'Obsolete',
    preview: 'Preview', compare: 'Compare', print: 'Print / Save PDF', use: 'Use'
  },
  hi: {
    home: 'होम', library: 'लाइब्रेरी', set: 'सेट', coverage: 'कवरेज', settings: 'सेटिंग्स',
    draft: 'ड्राफ्ट', review: 'समीक्षा के अंतर्गत', approved: 'स्वीकृत', published: 'प्रकाशित',
    superseded: 'अतिस्थापित', obsolete: 'अप्रचलित',
    preview: 'पूर्वावलोकन', compare: 'तुलना', print: 'प्रिंट / पीडीएफ सहेजें', use: 'उपयोग'
  }
};

let UI_LANG = 'en';
function setUiLang(lang) { UI_LANG = lang === 'hi' ? 'hi' : 'en'; }
function t(key) { return (UI[UI_LANG] && UI[UI_LANG][key]) || UI.en[key] || key; }

/* ---------------------------------------------------------------- repertory */
// The case record has a repertorisation table and no engine behind it. This is the
// engine. No rubric data ships with the app: the repertory texts worth using are
// public domain but the compilations in this estate are GPL or attribution-bound,
// so the doctor brings their own text and pastes it in. See data/SOURCE.md.
function normaliseRemedy(name) {
  return String(name || '').trim().toUpperCase().replace(/\s+/g, ' ').slice(0, 24);
}

// Accepts lines of the form:  rubric text | ARN 3, BELL 2, PULS 1
// or tab separated, or comma separated between remedies. Grades are 1–3.
function parseRubrics(text) {
  const out = [];
  String(text || '').split(/\r?\n/).forEach(line => {
    const raw = line.trim();
    if (!raw || raw.startsWith('#')) return;
    const parts = raw.split(/\s*[|\t]\s*/);
    if (parts.length < 2) return;
    const rubric = parts[0].trim();
    const remedies = {};
    parts.slice(1).join(',').split(',').forEach(chunk => {
      const m = chunk.trim().match(/^([A-Za-z][A-Za-z .'\-]*?)\s*[:\s]\s*([1-3])$/);
      if (!m) return;
      const key = normaliseRemedy(m[1]);
      if (key) remedies[key] = Math.max(remedies[key] || 0, Number(m[2]));
    });
    if (rubric && Object.keys(remedies).length) out.push({ rubric, remedies });
  });
  return out;
}

// Grade-weighted scoring. The engine itself is repertory-kit.js, the estate's own
// scoring core, vendored here so there is one implementation and not two. This
// adapter converts the app's rubric shape into the kit's and back again.
function scoreRepertorisation(rubrics) {
  const g = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});
  const RK = g.Repertory || (typeof require === 'function' ? require('./repertory-kit.js') : null);
  const list = (rubrics || []).filter(r => r && r.remedies);

  if (RK && typeof RK.analyse === 'function') {
    const kit = list.map(r => ({
      name: r.rubric || r.name || '',
      remedies: Object.keys(r.remedies).map(k => [k, Number(r.remedies[k]) || 1])
    }));
    const out = RK.analyse(kit);
    return out.remedies.map(row => ({
      remedy: row.remedy,
      total: row.total,
      coverage: row.count,
      of: out.rubricCount,
      top: Math.max.apply(null, row.rubrics.map(x => x.grade)),
      breadth: out.rubricCount ? Math.round((row.count / out.rubricCount) * 100) : 0
    }));
  }

  // Fallback if the kit has not loaded: the same arithmetic, in eight lines.
  const byRemedy = new Map();
  list.forEach(r => {
    Object.keys(r.remedies).forEach(rem => {
      const grade = Number(r.remedies[rem]) || 0;
      if (!grade) return;
      if (!byRemedy.has(rem)) byRemedy.set(rem, { remedy: rem, total: 0, coverage: 0, grades: [] });
      const row = byRemedy.get(rem);
      row.total += grade; row.coverage += 1; row.grades.push(grade);
    });
  });
  const rows = [...byRemedy.values()].map(r => ({
    remedy: r.remedy, total: r.total, coverage: r.coverage, of: list.length,
    top: Math.max.apply(null, r.grades),
    breadth: list.length ? Math.round((r.coverage / list.length) * 100) : 0
  }));
  rows.sort((a, b) => b.total - a.total || b.coverage - a.coverage || a.remedy.localeCompare(b.remedy));
  return rows;
}

/* ---------------------------------------------------------------- machine id */
// A stable-enough fingerprint of the machine, so a licence can be tied to one
// computer. It is built from things that survive a reboot and change when the
// machine changes. It is not a hardware serial — browsers do not expose one — and
// a licence that carries no machine field is not tied to anything at all.
function machineId(env) {
  const e = env || (typeof navigator !== 'undefined' ? navigator : {});
  const parts = [
    String(e.userAgent || ''),
    String(e.platform || e.platform_ || ''),
    String(e.hardwareConcurrency || ''),
    String(e.deviceMemory || ''),
    String(typeof screen !== 'undefined' ? screen.width + 'x' + screen.height : ''),
    String(typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : ''),
    String(e.language || '')
  ];
  // FNV-1a over the joined parts, printed in hex in two blocks for legibility
  let h = 0x811c9dc5;
  const str = parts.join('|');
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  let h2 = 0x01000193;
  for (let i = str.length - 1; i >= 0; i--) {
    h2 ^= str.charCodeAt(i);
    h2 = Math.imul(h2, 0x811c9dc5) >>> 0;
  }
  const hex = (h.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).toUpperCase();
  return hex.slice(0, 4) + '-' + hex.slice(4, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16);
}

// A licence with a machine field only works on that machine.
function licenceMatchesMachine(licence, env) {
  if (!licence || !licence.payload) return true;
  const want = String(licence.payload.machine || '').trim().toUpperCase();
  if (!want) return true;
  return want === machineId(env);
}

/* ---------------------------------------------------------------- translations */
// What is translated and what is not, counted rather than estimated, so the
// remaining work is a number somebody can plan against.
function translationStats(packs) {
  const out = [];
  (packs || []).forEach(pk => {
    let blocks = 0, hi = 0, mr = 0, gu = 0, docsHi = 0, docsMr = 0;
    (pk.templates || []).forEach(t => {
      let anyHi = false, anyMr = false;
      (t.blocks || []).forEach(b => {
        if (b.type === 'table') return;                    // tables are not translated yet
        const hasEn = (b.text && String(b.text).trim()) || (b.items && b.items.length);
        if (!hasEn) return;
        blocks++;
        const h = (b.text_hi && String(b.text_hi).trim()) || (b.items_hi && b.items_hi.length);
        const m = (b.text_mr && String(b.text_mr).trim()) || (b.items_mr && b.items_mr.length);
        const g2 = (b.text_gu && String(b.text_gu).trim()) || (b.items_gu && b.items_gu.length);
        if (h) { hi++; anyHi = true; }
        if (m) { mr++; anyMr = true; }
        if (g2) gu++;
      });
      if (anyHi) docsHi++;
      if (anyMr) docsMr++;
    });
    out.push({
      id: pk.id, name: pk.name, templates: (pk.templates || []).length,
      blocks, hi, mr, gu,
      docsHi, docsMr,
      hiPct: blocks ? Math.round((hi / blocks) * 100) : 0,
      mrPct: blocks ? Math.round((mr / blocks) * 100) : 0
    });
  });
  return out;
}

/* ---------------------------------------------------------------- repertory data */
// The Boericke pack is 528 KB, so it is not in the first paint: it is injected as a
// script the first time someone opens a repertorisation panel.
// Two sources, both CC0 / public domain. Boericke carries grades; Hering's does not,
// because the library's OCR did not capture italics and bold, so it can be searched
// but not scored — the panel says so rather than treating every link as grade 1.
// One source ships. The open JSON library was audited for a second (see
// data/SOURCE.md): its repertory books carry no grades — the OCR did not capture the
// italics and bold that mark them — and the rubric text is noisy, so they cannot
// rank remedies. tools/import-repertory.py converts any of its CC0 books if a better
// extraction turns up.
const REP_SOURCES = [
  { id: 'boericke', name: "Boericke's Clinical Repertory (1927)", file: 'packs/repertory-boericke.pack.js', graded: true }
];

let REP_CHOSEN = null;
let DEMO = false;
const REP_CACHE = {};
const REP_PENDING = {};

function loadRepertory(src) {
  const file = src || REP_SOURCES[0].file;
  if (REP_CACHE[file]) return Promise.resolve(REP_CACHE[file]);
  const g = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});
  if (g.ABHILEKH_REPERTORY && file === REP_SOURCES[0].file) { REP_CACHE[file] = g.ABHILEKH_REPERTORY; return Promise.resolve(REP_CACHE[file]); }
  if (REP_PENDING[file]) return REP_PENDING[file];
  REP_PENDING[file] = new Promise((resolve, reject) => {
    if (typeof document === 'undefined') { reject(new Error('No document to load the repertory into.')); return; }
    // snapshot the globals so the one this file adds can be identified, rather than
    // falling back to whichever repertory happened to load first
    const before = Object.keys(g).filter(k => k.indexOf('ABHILEKH_REPERTORY') === 0);
    const el = document.createElement('script');
    el.src = file;
    el.onload = () => {
      const added = Object.keys(g)
        .filter(k => k.indexOf('ABHILEKH_REPERTORY') === 0 && before.indexOf(k) === -1)
        .map(k => g[k])
        .filter(v => v && v.rubrics);
      const loaded = added[0] || (file === REP_SOURCES[0].file ? g.ABHILEKH_REPERTORY : null);
      if (loaded) { REP_CACHE[file] = loaded; resolve(loaded); }
      else reject(new Error('The repertory file loaded but carried no data.'));
    };
    el.onerror = () => reject(new Error('The repertory file could not be loaded: ' + file));
    document.head.appendChild(el);
  });
  return REP_PENDING[file];
}

// Search the repertory. Chapter filter, word AND, and a cap so the list stays usable.
function searchRepertory(rep, query, chapterIndex, limit) {
  if (!rep || !Array.isArray(rep.rubrics)) return [];
  const q = String(query || '').trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];
  const out = [];
  for (const row of rep.rubrics) {
    const [c, text, links] = row;
    if (chapterIndex != null && chapterIndex >= 0 && c !== chapterIndex) continue;
    const low = String(text).toLowerCase();
    if (terms.length && !terms.every(t => low.includes(t))) continue;
    out.push({ chapter: c, text: text, links: links });
    if (out.length >= (limit || 60)) break;
  }
  return out;
}

// Turn one repertory rubric into the engine's {rubric, remedies} shape.
function rubricToCase(rep, row) {
  const remedies = {};
  (row.links || []).forEach(([idx, grade]) => {
    const name = (rep.remedies || [])[idx];
    if (name) remedies[normaliseRemedy(name)] = Number(grade) || 1;
  });
  return { rubric: row.text, remedies };
}

/* ---------------------------------------------------------------- search */
// Search across what is actually written, not just titles: metadata, paragraphs,
// list items and table cells. Client-side, no index to maintain, and it says how
// many documents it looked at so an empty result is not mistaken for "nothing here".
function docHaystack(doc) {
  const parts = [doc.title, doc.category, doc.chapter, doc.code];
  const m = doc.meta || {};
  ['document_id', 'document_owner', 'prepared_by', 'reviewed_by', 'approved_by', 'committee', 'supersedes']
    .forEach(k => { if (m[k]) parts.push(String(m[k])); });
  (doc.blocks || []).forEach(b => {
    if (b.text) parts.push(b.text);
    if (b.text_hi) parts.push(b.text_hi);
    if (Array.isArray(b.items)) b.items.forEach(i => parts.push(i));
    if (Array.isArray(b.items_hi)) b.items_hi.forEach(i => parts.push(i));
    if (Array.isArray(b.cols)) b.cols.forEach(c => parts.push(String(c)));
    if (Array.isArray(b.rows)) b.rows.forEach(r => (r || []).forEach(c => parts.push(String(c))));
  });
  return parts.join(' \n ');
}

function searchDocs(docs, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return { query: '', hits: [], scanned: (docs || []).length };
  const terms = q.split(/\s+/).filter(Boolean);
  const hits = [];
  (docs || []).forEach(doc => {
    const hay = docHaystack(doc).toLowerCase();
    const title = String(doc.title || '').toLowerCase();
    if (!terms.every(t => hay.includes(t))) return;
    let score = 0;
    if (hay.includes(q)) score += 20;            // the whole phrase, as typed
    terms.forEach(t => { if (title.includes(t)) score += 5; });
    score += terms.filter(t => hay.includes(t)).length;
    // a short snippet around the first term that is not in the title
    const at = Math.max(0, hay.indexOf(terms[0]));
    const snippet = hay.slice(Math.max(0, at - 40), at + 120).replace(/\s+/g, ' ').trim();
    hits.push({ doc, score, snippet });
  });
  hits.sort((a, b) => b.score - a.score || (b.doc.updatedAt || 0) - (a.doc.updatedAt || 0));
  return { query: q, hits, scanned: (docs || []).length };
}

/* ---------------------------------------------------------------- registers */
// A register is not a new kind of document: it is the rows already written in the
// forms of one type, gathered in one place. This reads them rather than asking
// anyone to type them twice.
function compileRegister(docs, templateId, packId) {
  const same = (docs || []).filter(d => d.templateId === templateId && (!packId || d.packId === packId));
  if (!same.length) return { cols: [], rows: [], count: 0, considered: 0 };

  const tables = d => (d.blocks || []).filter(b => b.type === 'table' && Array.isArray(b.cols) && b.cols.length);
  const filled = t => (t.rows || []).some(r => (r || []).some(c => String(c == null ? '' : c).trim()));

  // Which table did people actually fill? Count, per table position, how many
  // documents have a filled row there, and take the winner. A form can carry a
  // key-and-value block and a list; the list is the one that becomes a register.
  const scores = [];
  same.forEach(d => {
    tables(d).forEach((t, i) => {
      if (!scores[i]) scores[i] = { filled: 0, cols: t.cols.slice() };
      if (filled(t)) scores[i].filled++;
    });
  });
  let best = -1, bestScore = 0;
  scores.forEach((sc, i) => {
    if (!sc) return;
    if (sc.filled > bestScore || (sc.filled === bestScore && sc.cols.length > (scores[best] ? scores[best].cols.length : 0))) {
      best = i; bestScore = sc.filled;
    }
  });
  if (best < 0) return { cols: [], rows: [], count: 0, considered: same.length };

  const cols = scores[best].cols;
  const rows = [];
  same.forEach(d => {
    const t = tables(d)[best];
    if (!t) return;
    const cells = (t.rows || []).find(r => (r || []).some(c => String(c == null ? '' : c).trim()));
    if (!cells) return;
    const row = cols.map((_, i) => String(cells[i] == null ? '' : cells[i]).trim());
    if (!row.some(Boolean)) return;
    rows.push(row);
  });

  return {
    cols: ['Document ID', 'Issued'].concat(cols),
    rows: rows.map((r, i) => {
      const d = same[i] || {};
      return [(d.meta && d.meta.document_id) || '', (d.meta && d.meta.issue_date) || ''].concat(r);
    }),
    count: rows.length,
    considered: same.length,
    tableIndex: best
  };
}

/* ---------------------------------------------------------------- actions */
// Committee minutes already carry the actions. The action-taken report is the same
// rows, gathered across meetings, so it is read rather than retyped.
const ACTION_HINTS = ['action', 'responsibility', 'target', 'owner', 'status'];

function looksLikeActions(cols) {
  const joined = (cols || []).join(' ').toLowerCase();
  const hits = ACTION_HINTS.filter(h => joined.includes(h)).length;
  return hits >= 2;
}

function compileActions(docs, templateId, packId) {
  const same = (docs || []).filter(d => d.templateId === templateId && (!packId || d.packId === packId));
  if (!same.length) return { cols: [], rows: [], count: 0, considered: 0 };

  const rows = [];
  let width = 0;
  same.forEach(d => {
    const tables = (d.blocks || []).filter(b => b.type === 'table' && Array.isArray(b.cols) && b.cols.length);
    const t = tables.find(x => looksLikeActions(x.cols));
    if (!t) return;
    width = Math.max(width, t.cols.length);
    (t.rows || []).forEach(r => {
      const cells = (r || []).map(c => String(c == null ? '' : c).trim());
      if (!cells.some(Boolean)) return;                     // a blank template row
      if (!cells.slice(1).some(Boolean)) return;            // only a serial number
      rows.push({
        docId: (d.meta && d.meta.document_id) || '',
        date: (d.meta && d.meta.issue_date) || '',
        cells
      });
    });
  });

  if (!rows.length) return { cols: [], rows: [], count: 0, considered: same.length };

  const sample = same.find(d => (d.blocks || []).some(b => b.type === 'table' && looksLikeActions(b.cols)));
  const sampleTable = (sample.blocks || []).find(b => b.type === 'table' && looksLikeActions(b.cols));
  const cols = ['Meeting', 'Document ID'].concat(sampleTable.cols);

  return {
    cols,
    rows: rows.map(r => {
      const padded = r.cells.slice();
      while (padded.length < width) padded.push('');
      return [r.date, r.docId].concat(padded);
    }),
    count: rows.length,
    considered: same.length
  };
}

/* ---------------------------------------------------------------- translations */
// Machine translation is good enough for a patient leaflet and not good enough for a
// consent form or a disciplinary policy. So the internal text is not machine
// translated: it goes out as a spreadsheet a translator or the hospital's own staff
// fill in, and comes back as overrides keyed by pack, template and block index.
function translationKey(packId, templateId, index) { return packId + '|' + templateId + '|' + index; }

function csvCell(v) {
  const t = String(v == null ? '' : v);
  return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
}

function translationSheet(packs, settings, language) {
  const lang = language || 'hi';
  const overrides = (settings && settings.translations) || {};
  const rows = [['pack', 'template_id', 'template_title', 'block', 'type', 'english', 'current_' + lang, 'translation_' + lang]];
  packs.forEach(pack => {
    (pack.templates || []).forEach(t => {
      (t.blocks || []).forEach((b, i) => {
        const english = b.text || (b.items ? b.items.join(' | ') : '');
        if (!english) return;
        const key = translationKey(pack.id, t.id, i);
        const ov = (overrides[key] || {})[lang] || '';
        const built = b['text_' + lang] || (b['items_' + lang] ? b['items_' + lang].join(' | ') : '');
        rows.push([pack.id, t.id, t.title, i, b.type, english, built, ov]);
      });
    });
  });
  return rows.map(r => r.map(csvCell).join(',')).join('\n') + '\n';
}

// Reads back what a translator filled in. Accepts the sheet with or without the
// extra columns, and ignores rows where the translation is empty.
function parseTranslationSheet(csvText, language) {
  const lang = language || 'hi';
  const lines = String(csvText || '').split(/\r?\n/).filter(l => l.trim());
  if (!lines.length) return { added: 0, skipped: 0, overrides: {} };
  const header = splitCsvLine(lines[0]);
  const col = name => header.indexOf(name);
  const iPack = col('pack'), iTpl = col('template_id'), iBlk = col('block');
  const iTr = col('translation_' + lang);
  if (iPack < 0 || iTpl < 0 || iBlk < 0 || iTr < 0) throw new Error('That sheet is missing a column. Expected pack, template_id, block and translation_' + lang + '.');
  const overrides = {};
  let added = 0, skipped = 0;
  for (let n = 1; n < lines.length; n++) {
    const c = splitCsvLine(lines[n]);
    const text = (c[iTr] || '').trim();
    if (!text) { skipped++; continue; }
    overrides[translationKey(c[iPack], c[iTpl], c[iBlk])] = { [lang]: text };
    added++;
  }
  return { added, skipped, overrides };
}

function splitCsvLine(line) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') q = false;
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

/* ---------------------------------------------------------------- licence */
// Offline licence: an ECDSA P-256 signature over the licence JSON, checked with the
// public key compiled into the app. No server, nothing phoned home. An Electron
// binary can be unpacked and the check removed — this is here so payment is the easy
// path, not so copying is impossible.
//
//   node tools/make-licence.mjs init     # creates a key pair, prints the public key
//   node tools/make-licence.mjs issue --to "Motiwala Trust" --edition standard
const GLOBAL = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : {}));
let LICENCE_PUBKEY = GLOBAL.ABHILEKH_LICENCE_PUBKEY || '';
const REQUIRE_LICENCE = true;    // a copy without a licence is the demo, on every machine

let LICENCE = null;   // { payload, status }

function b64urlToBytes(s) {
  let t = String(s).replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
  while (t.length % 4) t += '=';
  return bytesFromB64(t);
}

async function verifyLicenceSignature(payloadB64, sigB64) {
  if (!LICENCE_PUBKEY) throw new Error('This build carries no licence public key.');
  const key = await crypto.subtle.importKey('jwk', LICENCE_PUBKEY, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64urlToBytes(sigB64), bytesFromB64(payloadB64));
}

// A licence file is two lines: the base64 payload, then the base64 signature.
function parseLicenceFile(text) {
  const lines = String(text || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length < 2) throw new Error('A licence file is two lines: the payload, then the signature.');
  let payload;
  try { payload = JSON.parse(new TextDecoder().decode(bytesFromB64(lines[0]))); }
  catch (e) { throw new Error('The first line of the licence is not readable JSON.'); }
  return { payloadB64: lines[0], sigB64: lines[1], payload };
}

async function loadLicence(text) {
  const parsed = parseLicenceFile(text);
  const ok = await verifyLicenceSignature(parsed.payloadB64, parsed.sigB64);
  if (!ok) throw new Error('That licence is not signed by the key this build trusts.');
  const p = parsed.payload;
  const today = new Date().toISOString().slice(0, 10);
  const expired = !!(p.expires && String(p.expires) < today);
  const licence = { payload: p, status: expired ? 'expired' : 'valid', loadedAt: new Date().toISOString() };
  LICENCE = licence;
  return licence;
}

function licenceEdition() {
  if (LICENCE && LICENCE.status === 'valid') return LICENCE.payload.edition || 'standard';
  if (LICENCE && LICENCE.status === 'expired') return 'expired';
  return null;
}

// The demo rule: no licence means one document per category. A build that demands a
// licence does the same on desktop; otherwise a copy opened from disk is the full app.
function demoActive(hostname, search) {
  if (LICENCE && LICENCE.status === 'valid' && licenceMatchesMachine(LICENCE)) return false;   // a paid licence, on the machine it was issued for
  if (REQUIRE_LICENCE) return true;
  return isDemo(hostname, search);
}

/* ---------------------------------------------------------------- demo mode */
// The hosted copy is a demonstration, not the product: one document per category is
// usable, the rest are locked. The desktop builds and any copy opened from disk are
// the full app. Nothing here is a security boundary — it is a shop window.
const DEMO_HOSTS = ['drsamonline.github.io', 'abhilekh.pages.dev'];

function isDemo(hostname, search) {
  const q = String(search || '');
  if (/[?&]full=1/.test(q)) return false;
  if (/[?&]demo=1/.test(q)) return true;
  const host = String(hostname || '');
  return DEMO_HOSTS.some(h => host === h || host.endsWith('.' + h));
}

// One template per category is unlocked: the first by title, so the choice is stable
// and not an accident of file order.
function demoUnlockedIds(pack) {
  const byCat = new Map();
  (pack.templates || []).forEach(t => {
    const cat = t.category || 'Other';
    const cur = byCat.get(cat);
    if (!cur || String(t.title).localeCompare(String(cur.title)) < 0) byCat.set(cat, t);
  });
  return new Set([...byCat.values()].map(t => t.id));
}

function isLockedInDemo(pack, template) {
  if (!DEMO) return false;
  return !demoUnlockedIds(pack).has(template.id);
}

/* ---------------------------------------------------------------- first run */
// Three screens between an empty install and a printed document: who the hospital
// is, who signs, and which standard to build. Everything is skippable, because a
// person may only want to change one of them.
function setupProgress(settings, docs) {
  const h = settings.hospital || {};
  const people = settings.people || [];
  const hasIdentity = !!(h.name && h.shortName);
  const hasSigners = people.filter(p => ['superintendent', 'deputy_superintendent', 'quality_manager', 'principal'].includes(p.role)).length >= 2;
  const hasDocs = (docs || []).length > 0;
  return {
    hasIdentity, hasSigners, hasDocs,
    step: !hasIdentity ? 1 : (!hasSigners ? 2 : (!hasDocs ? 3 : 4)),
    complete: hasIdentity && hasSigners && hasDocs
  };
}

/* ---------------------------------------------------------------- sample data */
// An empty app is hard to judge. This fills a plausible hospital and a handful of
// written documents so a visitor can see what the thing actually produces, and
// removes every trace of it in one click.
const SAMPLE_FLAG = 'sample';

const SAMPLE_HOSPITAL = {
  name: 'Motiwala Homoeopathic Medical College & Hospital',
  shortName: 'MHMCH',
  address: 'Malegaon, Nashik, Maharashtra 423203',
  phone: '02554 234567',
  email: 'quality@mhmch.example',
  regNo: 'MH/HOM/2019/0042',
  accNo: 'NCH-MES/2026/0118',
  beds: '50',
  standardLabel: 'NCH Minimum Essential Standards'
};

const SAMPLE_PEOPLE = [
  { name: 'Dr C. R. Momin', designation: 'Medical Superintendent', role: 'superintendent' },
  { name: 'Dr S. A. Shaikh', designation: 'Deputy Superintendent', role: 'deputy_superintendent' },
  { name: 'Dr A. P. Kulkarni', designation: 'Quality Manager', role: 'quality_manager' },
  { name: 'Dr R. N. Deshmukh', designation: 'Principal', role: 'principal' },
  { name: 'Sr. M. J. Pawar', designation: 'Nursing Superintendent', role: 'nursing_head' }
];

const SAMPLE_DEPARTMENTS = ['Pharmacy', 'Nursing', 'Registration and Records', 'Laboratory', 'Housekeeping'];

const SAMPLE_COMMITTEES = [
  { name: 'Quality and Safety Committee', chair: 'Dr C. R. Momin', secretary: 'Dr A. P. Kulkarni', frequency: 'Monthly' },
  { name: 'Medical Audit Committee', chair: 'Dr S. A. Shaikh', secretary: 'Dr R. N. Deshmukh', frequency: 'Quarterly' },
  { name: 'Infection Control Committee', chair: 'Sr. M. J. Pawar', secretary: 'Dr A. P. Kulkarni', frequency: 'Monthly' }
];

async function loadSampleData(settings, packId, packList) {
  const s = JSON.parse(JSON.stringify(settings));
  s.hospital = Object.assign({}, s.hospital, SAMPLE_HOSPITAL);
  s.people = SAMPLE_PEOPLE.map((p, i) => Object.assign({ id: 'sp' + i }, p));
  s.departments = SAMPLE_DEPARTMENTS.map((n, i) => ({ id: 'sd' + i, name: n }));
  s.committees = SAMPLE_COMMITTEES.map((c, i) => Object.assign({ id: 'sc' + i }, c, {
    members: [
      { name: c.chair, designation: 'Chairperson', role: 'Chairperson' },
      { name: c.secretary, designation: 'Member secretary', role: 'Member secretary' }
    ]
  }));
  s.licences = [
    { id: 'sl1', name: 'Clinical Establishment Registration', number: 'MH/CE/2024/0087', validTo: '2029-03-31' },
    { id: 'sl2', name: 'Biomedical Waste Authorisation', number: 'MPCB/BW/2025/114', validTo: '2027-06-30' }
  ];
  await saveSettings(s);

  const packs = packList || await loadPacks();
  const pack = packs.find(p => p.id === (packId || 'homoeopathy-nch')) || packs[0];
  const wanted = pack.templates.slice(0, 8);
  const made = [];
  for (let i = 0; i < wanted.length; i++) {
    const doc = shapeDoc(wanted[i], s, i + 1, pack.id);
    doc.meta.department = SAMPLE_DEPARTMENTS[i % SAMPLE_DEPARTMENTS.length];
    doc[SAMPLE_FLAG] = true;
    // the first two are taken through review so the screens show a real state mix
    if (i === 0) doc.state = 'approved';
    if (i === 1) doc.state = 'under_review';
    await putDoc(doc);
    made.push(doc.id);
  }
  await audit('sample.load', pack.id, made.length + ' sample documents');
  return { documents: made.length, pack: pack.name };
}

async function removeSampleData() {
  const docs = await listDocs();
  let removed = 0;
  for (const d of docs) {
    if (d[SAMPLE_FLAG]) { await delDoc(d.id); removed++; }
  }
  await audit('sample.remove', '', removed + ' sample documents');
  return { removed };
}

/* ---------------------------------------------------------------- bulk create */
// Starting from nothing, a hospital needs ninety documents, not ninety clicks. This
// creates one document per template in a pack, skipping any that already exist, so
// running it twice does not duplicate the library.
async function createPackDocuments(pack, settings, opts) {
  const options = opts || {};
  const existing = await listDocs();
  const have = new Set(existing.map(d => d.packId + '::' + d.templateId));
  const wanted = (pack.templates || [])
    .filter(t => (options.coreOnly ? t.core : true))
    .filter(t => !isLockedInDemo(pack, t));
  const made = [];
  const skipped = [];

  for (const t of wanted) {
    const key = pack.id + '::' + t.id;
    if (have.has(key)) { skipped.push(t.title); continue; }
    const seq = existing.filter(d => d.templateId === t.id).length + made.filter(d => d.templateId === t.id).length + 1;
    const doc = shapeDoc(t, settings, seq, pack.id);
    if (options.department) doc.meta.department = options.department;
    await putDoc(doc);
    made.push(doc);
  }

  await audit('create.bulk', pack.id, made.length + ' documents created, ' + skipped.length + ' already present');
  return { made: made.length, skipped: skipped.length, ids: made.map(d => d.id) };
}

/* ---------------------------------------------------------------- duplicate */
// To revise an approved document you make a new version, not an edit. The new one
// starts in draft, carries the old one's text, and records what it supersedes.
async function duplicateDoc(doc, settings) {
  const all = await listDocs();
  const seq = all.filter(d => d.templateId === doc.templateId).length + 1;
  const parts = String((doc.meta && doc.meta.version) || '1.0').split('.');
  const major = Number(parts[0]) || 1;
  const minor = Number(parts[1]) || 0;

  const copy = JSON.parse(JSON.stringify(doc));
  copy.id = uid();
  copy.state = 'draft';
  copy.createdAt = Date.now();
  copy.updatedAt = Date.now();
  copy.publishedAt = null;
  copy.supersededAt = null;
  copy.supersededBy = null;
  copy.meta.version = major + '.' + (minor + 1);
  copy.meta.document_id = makeDocId(settings, doc.code, seq);
  copy.meta.supersedes = (doc.meta && doc.meta.document_id) || '';
  copy.meta.issue_date = new Date().toISOString().slice(0, 10);
  copy.meta.review_date = new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10);
  copy.meta.effective_date = copy.meta.issue_date;
  copy.duplicatedFrom = doc.id;

  await putDoc(copy);
  await audit('duplicate', copy.id, 'from ' + doc.id + ' (' + copy.meta.document_id + ')');
  return copy;
}

/* ---------------------------------------------------------------- workflow */
// The six states the brief asks for. A document is not "done" because the text
// is written; it is done when it has been reviewed, approved and published.
const STATES = ['draft', 'review', 'approved', 'published', 'superseded', 'obsolete'];

const STATE_LABEL = {
  draft: 'Draft',
  review: 'Under review',
  approved: 'Approved',
  published: 'Published',
  superseded: 'Superseded',
  obsolete: 'Obsolete',
  final: 'Published'          // legacy value from 0.1–0.6, treated as published
};

function stateLabel(doc) {
  const st = docState(doc);
  return t(st) || STATE_LABEL[st] || 'Draft';
}

const STATE_NEXT = {
  draft: ['review', 'obsolete'],
  review: ['approved', 'draft'],
  approved: ['published', 'review'],
  published: ['superseded', 'obsolete'],
  superseded: ['obsolete'],
  obsolete: [],
  final: ['superseded', 'obsolete']
};

function docState(doc) {
  const st = (doc && doc.state) || 'draft';
  return st === 'final' ? 'published' : st;
}

const GRACE_DAYS = 30;

// A superseded document stays downloadable for thirty days, so a ward with a
// printed copy on the wall has time to replace it. Obsolete is immediate.
function graceLeft(doc) {
  if (docState(doc) !== 'superseded') return null;
  const at = doc.supersededAt || doc.stateChangedAt || 0;
  if (!at) return GRACE_DAYS;
  const used = Math.floor((Date.now() - at) / 86400000);
  return Math.max(0, GRACE_DAYS - used);
}

function canExport(doc) {
  const st = docState(doc);
  if (st === 'obsolete') return false;
  if (st === 'superseded') { const left = graceLeft(doc); return left !== null && left > 0; }
  return true;
}

function canEdit(doc) {
  return ['draft', 'review'].includes(docState(doc));
}

async function setState(doc, to, settings) {
  const from = docState(doc);
  if (to === 'published') {
    if (!canPublish(settings)) {
      throw new Error('Publishing needs an approver. Set who you are, and a role of Superintendent or Principal, in Settings > Data.');
    }
  }
  if (!STATES.includes(to)) throw new Error('Unknown state: ' + to);
  if (!(STATE_NEXT[from] || []).includes(to)) throw new Error('Cannot go from ' + from + ' to ' + to);
  doc.state = to;
  doc.stateChangedAt = Date.now();
  if (to === 'published') doc.publishedAt = Date.now();
  await putDoc(doc);
  await audit('state', doc.id, from + ' -> ' + to);

  if (to === 'published') {
    // publishing a new version supersedes the previous published one
    const all = await listDocs();
    for (const other of all) {
      if (other.id === doc.id) continue;
      if (other.templateId === doc.templateId && other.packId === doc.packId && docState(other) === 'published') {
        other.state = 'superseded';
        other.supersededBy = doc.id;
        other.stateChangedAt = Date.now();
        other.supersededAt = Date.now();
        await putDoc(other);
        await audit('state', other.id, 'published -> superseded by ' + doc.id);
      }
    }
  }
  return doc;
}

// Who may publish. Interface-level only: a browser cannot prove who is at the
// keyboard, and the README says so.
const APPROVER_ROLES = ['superintendent', 'principal'];

function canPublish(settings) {
  const a = (settings && settings.actingAs) || {};
  return !!a.name && APPROVER_ROLES.includes(a.role);
}

function nextStates(doc) {
  return STATE_NEXT[docState(doc)] || [];
}

/* ---------------------------------------------------------------- id clashes */
// Two offline machines will both issue HOSP-QM-001. On import, that is a real
// clash and the app says so rather than quietly holding two documents with one
// number.
function findIdCollisions(incoming, existing) {
  const byId = new Map();
  (existing || []).forEach(d => { if (d && d.meta && d.meta.document_id) byId.set(d.meta.document_id, d); });
  const clashes = [];
  (incoming || []).forEach(d => {
    const id = d && d.meta && d.meta.document_id;
    if (!id) return;
    const other = byId.get(id);
    if (other && other.id !== d.id) clashes.push({ documentId: id, existing: other, incoming: d });
  });
  return clashes;
}

// Give an incoming document a number that is free, keeping the same prefix.
function renumber(doc, taken, seq) {
  const id = (doc.meta && doc.meta.document_id) || 'HOSP-DOC-001';
  const parts = id.split('-');
  const tail = parts.pop();
  const prefix = parts.join('-');
  const n = String(seq || 1).padStart(tail.length, '0');
  let candidate = prefix + '-' + n;
  let i = 1;
  while (taken.has(candidate)) { i++; candidate = prefix + '-' + String(i).padStart(tail.length, '0'); }
  taken.add(candidate);
  doc.meta.document_id = candidate;
  return candidate;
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
  // a template that speaks about a committee gets the first one by default, so the
  // document is not born with three unresolved fields
  const usesCommittee = (template.blocks || []).some(b => /\{committee_/.test(JSON.stringify(b)));
  const firstCommittee = ((settings.committees || [])[0] || {}).name || '';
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
      supersedes: '',
      committee: usesCommittee ? firstCommittee : '',
      department: ''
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

/* ---------------------------------------------------------------- reminders */
// No server means no email. A calendar file is what actually gets looked at.
function buildICS(docs, settings) {
  const pad = n => String(n).padStart(2, '0');
  const stamp = d => d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + '00Z';
  const esc = t => String(t || '').replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');

  const events = [];
  docs.forEach(d => {
    const due = d.meta && d.meta.review_date;
    if (!due) return;
    const day = String(due).replace(/-/g, '');
    events.push([
      'BEGIN:VEVENT',
      'UID:' + d.id + '@abhilekh',
      'DTSTAMP:' + stamp(new Date()),
      'DTSTART;VALUE=DATE:' + day,
      'DTEND;VALUE=DATE:' + day,
      'SUMMARY:' + esc('Review: ' + (d.meta.document_id || '') + ' ' + d.title),
      'DESCRIPTION:' + esc('Document review due. Version ' + (d.meta.version || '1.0') + '. State: ' + STATE_LABEL[docState(d)] + '.'),
      'BEGIN:VALARM', 'TRIGGER:-P30D', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc('Review in 30 days: ' + d.title), 'END:VALARM',
      'END:VEVENT'
    ].join('\r\n'));
  });

  (settings.licences || []).forEach(l => {
    if (!l.expiry) return;
    const day = String(l.expiry).replace(/-/g, '');
    events.push([
      'BEGIN:VEVENT',
      'UID:licence-' + esc(l.type) + '-' + day + '@abhilekh',
      'DTSTAMP:' + stamp(new Date()),
      'DTSTART;VALUE=DATE:' + day,
      'DTEND;VALUE=DATE:' + day,
      'SUMMARY:' + esc('Licence expires: ' + (l.type || 'Licence') + ' ' + (l.number || '')),
      'DESCRIPTION:' + esc('Issued by ' + (l.authority || '') + '. Renewal owner: ' + (l.owner || '') + '.'),
      'BEGIN:VALARM', 'TRIGGER:-P90D', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc('Licence expires in 90 days: ' + l.type), 'END:VALARM',
      'END:VEVENT'
    ].join('\r\n'));
  });

  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Abhilekh//Reminders//EN',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:Abhilekh reminders'
  ].concat(events).concat(['END:VCALENDAR']).join('\r\n') + '\r\n';
}

/* ---------------------------------------------------------------- print-all */
// A browser cannot write a PDF without the print dialog. What it can do is hand
// you one file that prints the whole set in a single job, with the pagination
// already done — the pages are built here, serialised, and shipped as static
// HTML with the stylesheet inlined.
function collectPrintCss() {
  const g = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});
  if (g.ABHILEKH_CSS) return g.ABHILEKH_CSS;   // reliable on file://, where cssRules is blocked
  let out = '';
  try {
    for (const sheet of Array.from(document.styleSheets)) {
      let rules;
      try { rules = sheet.cssRules; } catch (e) { continue; }
      if (!rules) continue;
      for (const rule of Array.from(rules)) out += rule.cssText + '\n';
    }
  } catch (e) { /* a cross-origin sheet would be skipped, and there are none */ }
  return out;
}

function buildPrintAllHTML(docs, settings) {
  const g = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});
  const root = document.getElementById('printroot');
  if (!root) throw new Error('No print root on the page.');
  root.innerHTML = '';
  let pages = 0;
  docs.forEach(doc => {
    g.__abhilekh_ctx = { doc, settings };
    const { nodes } = buildDocNodes(doc, settings);
    pages += paginate(nodes, root, { append: true }).length;
  });
  const body = root.innerHTML;
  root.innerHTML = '';

  const css = collectPrintCss();
  const title = (settings.hospital && settings.hospital.name ? settings.hospital.name + ' — ' : '') + 'document set';

  return [
    '<!DOCTYPE html>',
    '<html lang="en"><head><meta charset="utf-8">',
    '<title>' + title.replace(/</g, '&lt;') + '</title>',
    '<style>' + css + '</style>',
    '<style>body{margin:0;background:#e9edee}#printroot{position:static;left:auto}',
    '.bar{position:fixed;top:0;left:0;right:0;background:#12232b;color:#fff;padding:10px 16px;font:14px -apple-system,Segoe UI,Arial,sans-serif;z-index:9}',
    '.bar button{margin-left:12px;padding:6px 12px;border-radius:6px;border:0;background:#0f6e6e;color:#fff;font-weight:600;cursor:pointer}',
    '.pad{height:52px}',
    '@media print{.bar,.pad{display:none}}',
    '</style>',
    '</head><body>',
    '<div class="bar">' + docs.length + ' document(s), ' + pages + ' A4 page(s). <button onclick="window.print()">Print / Save PDF</button></div>',
    '<div class="pad"></div>',
    '<div id="printroot">' + body + '</div>',
    '</body></html>'
  ].join('\n');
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
  try {
    files.push({ name: 'print-all.html', data: buildPrintAllHTML(docs, settings) });
  } catch (e) { /* the JSON is still a usable archive if this fails */ }

  files.push({
    name: 'HOW-TO-PRINT.txt',
    data: [
      'Abhilekh set export',
      'Exported: ' + new Date().toISOString(),
      'Documents: ' + docs.length,
      '',
      'Two ways to get the PDFs out of this archive.',
      '',
      'A. The whole set in one job (recommended)',
      '   1. Open print-all.html in Chrome or Edge. It is self-contained: the pages',
      '      are already laid out, with the running header, footer and page numbers.',
      '   2. Click Print / Save PDF. Choose A4, margins None, browser headers and',
      '      footers OFF.',
      '   3. Save. Every document in the set comes out in order, one after another.',
      '',
      'B. One document at a time',
      '   1. Open Abhilekh, then Settings > Data > Restore from file, and merge the',
      '      files you need.',
      '   2. Open a document, choose Preview, then Print / Save PDF.',
      '',
      'The .json files are the documents themselves, so nothing is lost. A browser',
      'cannot write a PDF file directly without the print dialog; that is the only',
      'reason the PDFs are not already in this archive.',
      ''
    ].join('\n')
  });
  return files;
}

/* ---------------------------------------------------------------- boot */
function renderLock(app) {
  app.innerHTML = '';
  const card = h('div', { class: 'card', style: 'max-width:460px;margin:60px auto' });
  card.appendChild(h('h2', {}, 'Locked'));
  card.appendChild(h('p', { class: 'small' }, 'This installation is encrypted. Enter the passphrase to open it.'));
  const inp = h('input', { type: 'password', placeholder: 'Passphrase', autocomplete: 'current-password' });
  const err = h('div', { class: 'small', style: 'color:var(--warn);min-height:20px;margin-top:6px' }, '');
  const go = async () => {
    err.textContent = '';
    try {
      await unlockWith(inp.value);
      await startApp(document.getElementById('app'));
    } catch (e) { err.textContent = e.message || 'Could not unlock.'; }
  };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  card.appendChild(inp);
  card.appendChild(err);
  card.appendChild(h('button', { class: 'btn primary', style: 'margin-top:8px', onclick: go }, 'Unlock'));
  card.appendChild(h('p', { class: 'small', style: 'margin-top:14px' }, 'There is no recovery. If the passphrase is lost, the data cannot be read — that is what encryption means. Keep a backup of the passphrase somewhere safe.'));
  app.appendChild(card);
}

function renderSignIn(app, settings) {
  app.innerHTML = '';
  const card = h('div', { class: 'card', style: 'max-width:460px;margin:60px auto' });
  card.appendChild(h('h2', {}, 'Who is using this?'));
  card.appendChild(h('p', { class: 'small' }, 'Every change is recorded against a name. Your role decides what you can do.'));
  const sel = h('select');
  sel.appendChild(h('option', { value: '' }, 'Choose your name'));
  (settings.users || []).forEach(u => sel.appendChild(h('option', { value: u.name }, u.name + ' — ' + roleLabel(u.role))));
  const pin = h('input', { type: 'password', placeholder: 'PIN, if you set one', autocomplete: 'off' });
  const err = h('div', { class: 'small', style: 'color:var(--warn);min-height:20px;margin-top:6px' }, '');
  const go = async () => {
    err.textContent = '';
    try {
      await signIn(sel.value || (sel.options[1] && sel.options[1].value) || '', pin.value);
      location.reload();
    } catch (e) { err.textContent = e.message; }
  };
  pin.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  card.appendChild(h('label', { class: 'field' }, h('span', {}, 'Name'), sel));
  card.appendChild(h('label', { class: 'field' }, h('span', {}, 'PIN'), pin));
  card.appendChild(err);
  card.appendChild(h('button', { class: 'btn primary', style: 'margin-top:8px', onclick: go }, 'Sign in'));
  app.appendChild(card);
}

async function boot() {
  if (typeof document === 'undefined') return;
  const app = document.getElementById('app');
  // a licence, if one has been installed, decides everything; otherwise the demo
  // rule applies and the hostname decides what "demo" means
  try {
    const st0 = await getSettings();
    if (st0.licence) {
      try { await loadLicence(st0.licence); } catch (e) { console.warn('Stored licence rejected:', e.message); }
    }
  } catch (e) { /* settings unreadable is handled further down */ }
  DEMO = demoActive(location.hostname, location.search);
  const meta = await encMeta();
  if (meta && !SKEY) { renderLock(app); return; }

  const st = await getSettings();
  if ((st.users || []).length && !SESSION) { renderSignIn(app, st); return; }
  await startApp(app);
}

async function startApp(app) {
  if (app.__started) return;
  app.__started = true;
  const VERSION = '0.11.4';
  const verEl = document.getElementById('ver');
  if (verEl) verEl.textContent = VERSION + ' · ' + new Date().toISOString().slice(0, 10);

  function setNav(name) {
    document.querySelectorAll('.tabs a').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === name);
      const key = a.dataset.nav;
      if (key && t(key) !== key) a.textContent = t(key);
    });
  }

  async function route() {
    const hash = location.hash.replace(/^#/, '') || '/';
    const parts = hash.split('/').filter(Boolean);
    app.innerHTML = '';
    try {
      if (parts[0] === 'settings') { setNav('settings'); await renderSettings(app); }
      else if (parts[0] === 'library') { setNav('library'); await renderLibrary(app); }
      else if (parts[0] === 'set') { setNav('set'); await renderSet(app); }
      else if (parts[0] === 'start') { setNav(''); await renderStart(app); }
      else if (parts[0] === 'coverage') { setNav('coverage'); await renderCoverage(app); }
      else if (parts[0] === 'diff' && parts[1]) { setNav(''); await renderDiff(app, parts[1]); }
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

  const who = document.getElementById('who');
  if (who) {
    if (SESSION) {
      who.textContent = SESSION.name + ' · ' + roleLabel(SESSION.role);
      who.style.display = '';
      who.title = 'Signed in. Click to sign out.';
      who.onclick = () => { if (confirm('Sign out?')) { signOut(); location.reload(); } };
    } else {
      who.style.display = 'none';
    }
  }

  getSettings().then(st => {
    setActor((st.actingAs || {}).name);
    setUiLang(st.uiLang || 'en');
    setNav('');
  }).catch(() => {});

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    // updateViaCache: none so the worker file itself is never served from the HTTP
    // cache; a new worker takes over at once and the page reloads into the new build.
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
        .then(reg => {
          let reloaded = false;
          navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (reloaded) return;
            reloaded = true;
            location.reload();
          });
          reg.update().catch(() => {});
        })
        .catch(() => {});
    });
  }

  route();
}

  return {
    ROLES, TOKEN_GROUPS, buildTokenMap, resolve, findTokens, personByRole, fmtDate,
    DEFAULT_SETTINGS, validate, uid, makeDocId, shapeDoc, validatePack,
    auditHash, verifyChain, auditLog, audit, validateBackup,
    getSettings, saveSettings, listDocs, getDoc, putDoc, delDoc,
    exportAll, importAll, storageMode, useMemoryStorage,
    REPEATERS, repeatRows, buildDocNodes, paginate, printMany, buildSetZip, setIndexCsv,
    STATES, STATE_LABEL, STATE_NEXT, docState, canExport, canEdit, nextStates, setState, buildICS,
    canPublish, APPROVER_ROLES, setActor, diffText, diffDocs, blockText, backupDue, exportAll,
    UI, t, setUiLang, stateLabel,
    findIdCollisions, renumber, duplicateDoc, createPackDocuments, setupProgress, graceLeft, GRACE_DAYS, deriveKey,
    isDemo, demoUnlockedIds, isLockedInDemo, isDemoMode: () => DEMO, setDemo: v => { DEMO = !!v; },
    machineId, licenceMatchesMachine,
    translationSheet, parseTranslationSheet, splitCsvLine, translationKey, loadSampleData, removeSampleData, SAMPLE_FLAG,
    loadLicence, parseLicenceFile, verifyLicenceSignature, licenceEdition, demoActive,
    getLicencePubKey: () => LICENCE_PUBKEY, setLicencePubKey: k => { LICENCE_PUBKEY = k || ''; },
    ROLE_PERMS, ROLE_LABEL, roleLabel, permsFor, can, canEditDoc, docLockReason, addUser, removeUser, signIn, signOut, currentUser, hashPin, renderSignIn,
    searchDocs, compileRegister, docHaystack, compileActions, looksLikeActions,
    parseRubrics, scoreRepertorisation, normaliseRemedy,
    loadRepertory, searchRepertory, rubricToCase, translationStats, REP_SOURCES,
    getOverrides, saveOverrides, saveTemplateOverride, clearTemplateOverride, applyOverrides, encryptJSON, decryptJSON, b64FromBytes, bytesFromB64,
    isLocked, unlockWith, setPassphrase, clearPassphrase, encMeta,
    buildPrintAllHTML, boot
  };
});
