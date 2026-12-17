/* Anatomy of Fear Engine: core utilities. Classic script, attaches to the AOF namespace. */
(function (g) {
  'use strict';
  const AOF = g.AOF = g.AOF || {};
  AOF.VERSION = '5.2.0';
  AOF.SCHEMA_VERSION = 2;

  // Collections known to this build. Later batches append to this list.
  AOF.COLLECTIONS = ['meta', 'settings', 'projects', 'branches', 'facts', 'characters', 'relationships', 'snapshots', 'answers', 'wildcards', 'chapters', 'scenes', 'revisions', 'fragments', 'lexuser', 'lessonuser', 'forges'];
  // Record type stored in each collection ("branches" holds "branch" records).
  AOF.typeOf = (c) => ({ branches: 'branch', meta: 'meta', settings: 'settings', forges: 'forge' })[c] || c.replace(/s$/, '');

  // Charter section 19 genres (used for project genre tags).
  AOF.GENRES = ['Body horror', 'Psychological horror', 'Gothic horror', 'Religious horror', 'Existential horror',
    'Cosmic horror', 'Medical horror', 'Biological horror', 'Folk horror', 'Historical horror', 'Domestic horror',
    'Forensic horror', 'Surrealist horror', 'Philosophical horror', 'Literary horror', 'Occult horror',
    'Institutional horror', 'Architectural horror', 'Environmental horror', 'Identity horror', 'Social horror',
    'Weird fiction'];

  AOF.MODES = {
    apprentice: { name: 'The Apprentice', text: 'Guided development: questions, word banks, sentence starters and demonstrations.' },
    experimentalist: { name: 'The Experimentalist', text: 'Unconventional exploration: wildcards, collisions, restrictions and mutations.' },
    author: { name: 'The Author', text: 'Independent writing: manuscript, chapters, scenes, notes and revision history.' },
    collaborator: { name: 'The Collaborator', text: 'Optional assistance: fragments, alternatives and Copy AI Prompt for your own AI chats.' }
  };

  // ---- ids ----
  // Time-sortable, lowercase, hash-safe: letters, digits and hyphens only.
  let lastT = 0, seq = 0;
  AOF.newId = function (prefix) {
    let t = Date.now();
    if (t === lastT) seq++; else { seq = 0; lastT = t; }
    let rand = '';
    for (let i = 0; i < 6; i++) rand += Math.floor(Math.random() * 36).toString(36);
    return prefix + '-' + t.toString(36) + seq.toString(36) + rand;
  };
  AOF.isSafeId = (id) => typeof id === 'string' && /^[a-z]{2,4}-[a-z0-9]{6,40}$/.test(id);

  AOF.now = () => new Date().toISOString();

  // ---- text ----
  AOF.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  };
  AOF.countWords = (s) => (String(s || '').trim().match(/\S+/g) || []).length;

  AOF.formatDate = function (iso) {
    if (!iso) return 'never';
    const d = new Date(iso);
    if (isNaN(d)) return 'unknown';
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) + ', ' +
      d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  };
  AOF.daysSince = (iso) => iso ? (Date.now() - new Date(iso).getTime()) / 86400000 : Infinity;

  AOF.debounce = function (fn, ms) {
    let t = null, lastArgs = null;
    const d = function (...args) { lastArgs = args; clearTimeout(t); t = setTimeout(() => { t = null; fn(...lastArgs); }, ms); };
    d.flush = function () { if (t) { clearTimeout(t); t = null; fn(...lastArgs); } };
    return d;
  };

  AOF.clone = (o) => JSON.parse(JSON.stringify(o));

  // Deterministic JSON (sorted keys) so checksums do not depend on key order.
  AOF.stableStringify = function stable(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
    return '{' + Object.keys(v).sort().filter((k) => v[k] !== undefined)
      .map((k) => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
  };

  // FNV-1a 32-bit, hex. Used as the backup checksum (integrity against truncation and accidental edits, not security).
  AOF.fnv1a = function (str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  };

  // SHA-256 hex digest (Web Crypto when available, deterministic fallback otherwise).
  AOF.sha256 = async function (str) {
    try {
      if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(str)));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (e) { /* fallback */ }
    return 'fnv-' + AOF.fnv1a(String(str));
  };

  // ---- tiny event bus ----
  const listeners = {};
  AOF.on = (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); return () => AOF.off(ev, fn); };
  AOF.off = (ev, fn) => { listeners[ev] = (listeners[ev] || []).filter((f) => f !== fn); };
  AOF.emit = (ev, data) => { (listeners[ev] || []).slice().forEach((f) => { try { f(data); } catch (e) { console.error(e); } }); };
})(typeof window !== 'undefined' ? window : globalThis);
