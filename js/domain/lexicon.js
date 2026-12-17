/* The Grand Lexicon of Fear: entry format, search, cross-references, review and favorites.
   Entries are written for this app. Etymology stays empty unless checked against a named source. */
(function (root) {
  'use strict';
  const AOF = root.AOF;
  const L = AOF.LEX = {};

  L.LIBRARIES = [
    ['fear', 'Lexicon of Fear', 'Fear, dread, apprehension, terror, panic and the states around them.'],
    ['verbs', 'Verbs of Horror', 'Precise verbs for perception, movement, transformation, decay and reaction.'],
    ['visceral', 'Visceral Dictionary', 'The body: its tissues, sensations and involuntary responses.'],
    ['sacred', 'Sacred Lexicon', 'Religious places, objects, practices and the language of reverence and desecration.'],
    ['atmos', 'Atlas of Atmosphere', 'Rooms, light, air and weather: the evidence a place gives.'],
    ['decay', 'Dictionary of Decay', 'Rot, corrosion, wear and the slow failure of materials.'],
    ['uncanny', 'Dictionary of the Uncanny', 'Familiar things made strange: doubles, thresholds and disturbed perception.'],
    ['sensory', 'Sensory Compendium', 'Sound, smell, taste, touch, temperature and the physical texture of a scene.'],
    ['devices', 'Literary Device Library', 'Horror craft techniques and narrative structures, each with an original demonstration.'],
    ['suffering', 'Lexicon of Suffering', 'Grief, shame, guilt, anguish, complicity, helplessness, resentment and numbness.'],
    ['material', 'Macabre Material Library', 'Bone, wax, steel, linoleum, gauze, vellum, plaster and the histories objects carry.'],
    ['movement', 'Dictionary of Movement', 'Human, animal, involuntary, predatory and unnatural motion.'],
    ['light', 'Color, Light and Shadow', 'Colours, glare, fluorescent sterile light, shadow, translucency and the look of skin.'],
    ['dialogue', 'Dialogue and Silence', 'How people speak, deflect, soothe, interrupt, lie politely and fall silent.'],
    ['behavior', 'Dictionary of Character Behavior', 'Gestures, micro-habits, hypervigilance and ways of hiding terror or complicity.']
  ];
  L.GENRES = { any: 'Any horror', psych: 'Psychological', gothic: 'Gothic', religious: 'Religious', body: 'Body horror', cosmic: 'Cosmic', folk: 'Folk', domestic: 'Domestic', medical: 'Medical', historical: 'Historical', existential: 'Existential', weird: 'Weird fiction' };
  L.REGISTERS = { neutral: 'Neutral', literary: 'Literary', archaic: 'Archaic', clinical: 'Clinical', colloquial: 'Colloquial', ecclesiastical: 'Ecclesiastical', technical: 'Technical' };
  L.INTENSITY = { 1: 'faint', 2: 'mild', 3: 'marked', 4: 'strong', 5: 'extreme' };
  L.REVIEW = { draft: 'Draft (written by Claude, not yet reviewed by you)', reviewed: 'Reviewed by you', flagged: 'Flagged by you for a fix' };
  L.entries = [];

  const slug = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const list = (s, sep) => (s ? String(s).split(sep || ';').map((x) => x.trim()).filter(Boolean) : []);
  L.norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  // Row: [term, pos, register, intensity, definition, connotation, synonyms "word: nuance; word: nuance",
  //       contrasts "a, b", example, applications, genres "key key", extras {mis, beh, phys, sens, ctx, pron}]
  L.add = function (lib, rows) {
    rows.forEach((r) => {
      const [term, pos, register, intensity, definition, connotation, syn, contrasts, example, applications, genres, x] = r;
      const ex = x || {};
      const e = {
        id: 'lx-' + lib + '-' + slug(term), term, library: lib, pos, register, intensity, definition, connotation,
        synonyms: list(syn).map((s) => { const i = s.indexOf(':'); return i < 0 ? { term: s, nuance: '' } : { term: s.slice(0, i).trim(), nuance: s.slice(i + 1).trim() }; }),
        contrasts: list(contrasts, ','), examples: [example], applications, genres: list(genres, ' '),
        misuses: ex.mis || null, behavioral: list(ex.beh), physical: list(ex.phys), sensory: list(ex.sens), contexts: list(ex.ctx),
        pronunciation: ex.pron || null, etymology: null, historicalUsage: null,
        provenance: { documented: ['definition', 'pos'].concat(ex.pron ? ['pronunciation'] : []), interpretive: ['connotation', 'intensity', 'register', 'applications', 'examples', 'synonyms'].concat(ex.beh ? ['behavioral'] : [], ex.phys ? ['physical'] : []) },
        review: { status: 'draft' }
      };
      L.entries.push(e);
    });
  };

  L.get = (id) => L.entries.find((e) => e.id === id) || null;
  L.libraryLabel = (k) => (L.LIBRARIES.find((l) => l[0] === k) || [k, k])[1];
  L.byTerm = (t) => { const n = L.norm(t); return L.entries.filter((e) => L.norm(e.term) === n); };

  // Cross-references: entries named as synonyms or contrasts, and entries that name this one.
  L.related = function (e) {
    const names = new Set(e.synonyms.map((s) => L.norm(s.term)).concat(e.contrasts.map(L.norm)));
    const me = L.norm(e.term);
    return L.entries.filter((o) => o.id !== e.id && (names.has(L.norm(o.term)) || L.norm(o.term) === me ||
      o.synonyms.some((s) => L.norm(s.term) === me) || o.contrasts.some((c) => L.norm(c) === me)));
  };

  // ---------- search ----------
  function haystack(e) {
    if (e._hay) return e._hay;
    e._hay = {
      term: L.norm(e.term), syn: L.norm(e.synonyms.map((s) => s.term).join(' | ')),
      text: L.norm([e.definition, e.connotation, e.applications, e.misuses, e.examples.join(' '), e.behavioral.join(' '), e.physical.join(' '), e.sensory.join(' '), e.contexts.join(' '), e.synonyms.map((s) => s.nuance).join(' ')].join(' '))
    };
    return e._hay;
  }
  // opts: { library, pos, register, genre, minI, maxI, only: Set of ids }
  L.search = function (q, opts) {
    opts = opts || {};
    const words = L.norm(q).split(/[^a-z0-9'-]+/).filter(Boolean);
    const out = [];
    for (const e of L.entries) {
      if (opts.library && e.library !== opts.library) continue;
      if (opts.pos && !e.pos.split('/').map((p) => p.trim()).includes(opts.pos)) continue;
      if (opts.register && e.register !== opts.register) continue;
      if (opts.genre && !(e.genres.includes(opts.genre) || e.genres.includes('any'))) continue;
      if (opts.minI && e.intensity < opts.minI) continue;
      if (opts.maxI && e.intensity > opts.maxI) continue;
      if (opts.only && !opts.only.has(e.id)) continue;
      let score = 0;
      if (words.length) {
        const hy = haystack(e), full = L.norm(q).trim();
        if (hy.term === full) score += 100;
        else if (hy.term.startsWith(full)) score += 60;
        let all = true;
        for (const w of words) {
          if (hy.term.includes(w)) score += 30;
          else if (hy.syn.includes(w)) score += 20;
          else if (new RegExp('\\b' + w.replace(/[^a-z0-9]/g, '')).test(hy.text)) score += 8;
          else { all = false; break; }
        }
        if (!all) continue;
      }
      out.push({ e, score });
    }
    out.sort((a, b) => b.score - a.score || a.e.term.localeCompare(b.e.term));
    return out.map((x) => x.e);
  };
  L.partsOfSpeech = () => Array.from(new Set(L.entries.flatMap((e) => e.pos.split('/').map((p) => p.trim())))).sort();

  // ---------- your notes on entries: favorites and review ----------
  // Record ids must be short and plain (see AOF.isSafeId), so the entry id is compacted and hashed.
  function hash36(str) { let x = 2166136261; for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); }
  const uid = (eid) => 'lxu-' + String(eid).replace(/[^a-z0-9]/g, '').slice(0, 30) + hash36(String(eid));
  L.user = (repo, eid) => repo.get('lexuser', uid(eid)) || null;
  async function patchUser(repo, eid, fn) {
    const cur = L.user(repo, eid);
    const r = cur ? AOF.clone(cur) : { id: uid(eid), type: 'lexuser', entryId: eid, favorite: false, review: null, note: '' };
    fn(r); return repo.save('lexuser', r);
  }
  L.toggleFavorite = (repo, eid) => patchUser(repo, eid, (r) => { r.favorite = !r.favorite; });
  L.setReview = (repo, eid, status, note) => patchUser(repo, eid, (r) => { r.review = status; if (note != null) r.note = String(note).slice(0, 2000); });
  L.status = (repo, e) => { const u = repo && L.user(repo, e.id); return (u && u.review) || e.review.status; };
  L.favorites = (repo) => new Set(repo.list('lexuser').filter((u) => u.favorite && L.get(u.entryId)).map((u) => u.entryId));

  L.counts = function (repo) {
    const c = { total: L.entries.length, byLibrary: {}, byStatus: { draft: 0, reviewed: 0, flagged: 0 } };
    L.LIBRARIES.forEach(([k]) => { c.byLibrary[k] = 0; });
    L.entries.forEach((e) => { c.byLibrary[e.library] = (c.byLibrary[e.library] || 0) + 1; c.byStatus[L.status(repo, e)]++; });
    return c;
  };

  // A plain word bank of favorites (or any list of entries), grouped by library.
  L.wordBank = function (entries, title) {
    const out = [(title || 'Word bank') + ' (' + entries.length + ' words)', ''];
    L.LIBRARIES.forEach(([k, label]) => {
      const es = entries.filter((e) => e.library === k).sort((a, b) => a.term.localeCompare(b.term));
      if (!es.length) return;
      out.push(label.toUpperCase());
      es.forEach((e) => out.push('- ' + e.term + ' (' + e.pos + '): ' + e.definition));
      out.push('');
    });
    return out.join('\n');
  };

  // ---------- checks on the library itself ----------
  L.validate = function () {
    const problems = [], ids = new Set();
    const libs = new Set(L.LIBRARIES.map((l) => l[0]));
    L.entries.forEach((e) => {
      const where = e.id + ': ';
      if (ids.has(e.id)) problems.push(where + 'duplicate id'); ids.add(e.id);
      if (!libs.has(e.library)) problems.push(where + 'unknown library');
      ['term', 'pos', 'definition', 'connotation', 'applications'].forEach((k) => { if (!e[k] || String(e[k]).trim().length < 2) problems.push(where + 'missing ' + k); });
      if (!L.REGISTERS[e.register]) problems.push(where + 'unknown register ' + e.register);
      if (!(e.intensity >= 1 && e.intensity <= 5)) problems.push(where + 'intensity out of range');
      if (!e.examples[0] || e.examples[0].length < 20) problems.push(where + 'needs an original example');
      if (!e.genres.length || e.genres.some((g) => !L.GENRES[g])) problems.push(where + 'genre problem');
      if (e.definition.length < 15) problems.push(where + 'definition too short');
      if (e.etymology) problems.push(where + 'etymology needs a checked source');
    });
    return problems;
  };
})(typeof window !== 'undefined' ? window : globalThis);
