/* Wildcard engine (AOF.W). Deterministic: hand-written templates + curated pools,
   drawn with a seeded generator. Nothing here calls an AI service.
   Rules kept here:
   - A wildcard never becomes canon. Accepting it makes a proposed fact (origin wildcard:<id>).
   - Contradiction wildcards never quote or target locked canon.
   - Recently shown and rejected draws are avoided. */
(function (root) {
  'use strict';
  const AOF = root.AOF;
  const S = AOF.Story;
  const W = (AOF.W = {});

  W.CATEGORIES = [
    ['random', 'Random', 'An unexpected but fitting possibility.'],
    ['unconventional', 'Unconventional', 'Challenges a familiar horror convention.'],
    ['disturbing', 'Disturbing', 'Pushes into unsettling psychological, biological or moral territory.'],
    ['surreal', 'Surreal', 'Dream logic and impossible relationships.'],
    ['historical', 'Historical', 'A documented practice or object, with the fiction clearly marked.'],
    ['contradiction', 'Contradiction', 'Works against an expectation without breaking confirmed canon.'],
    ['combination', 'Combination', 'Fuses two or more existing ideas.'],
    ['restriction', 'Restriction', 'A constraint that forces a different approach.'],
    ['reverse', 'Reverse', 'Inverts an assumption, motive or expectation.'],
    ['cabinet', 'From your own material', 'Builds on ideas you have already saved or written.']
  ];
  W.categoryLabel = (k) => (W.CATEGORIES.find((c) => c[0] === k) || [k, k])[1];
  W.INTENSITY = { 1: 'Subtle and plausible', 2: 'Strange', 3: 'Experimental', 4: 'Grotesque', 5: 'Philosophically disturbing' };
  W.PACKS = [
    ['all', 'Auto-match my story'],
    ['medical', 'Medical & Body'],
    ['domestic', 'Domestic & Gothic'],
    ['folk', 'Folk & Rural'],
    ['institutional', 'Institutional & Social'],
    ['psych', 'Psychological & Identity'],
    ['architectural', 'Architectural & Liminal'],
    ['cosmic', 'Occult & Cosmic']
  ];
  W.HIST_CAUTION = 'The documented part is a summary. Check specifics in a reliable source before you rely on them. Everything after "What if" is fiction.';

  W.POOLS = {};
  W.TEMPLATES = [];
  W.COMBINERS = [];
  W.HISTORY = [];
  W.addPools = (p) => Object.assign(W.POOLS, p);
  W.addTemplates = (list) => { W.TEMPLATES.push(...list); };

  const err = (code, msg, extra) => Object.assign(new Error(msg), { code }, extra || {});

  // mulberry32: small, fast, good enough for creative draws. Seeded so a draw can be explained and repeated.
  W.rng = function (seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const newSeed = () => (Math.floor(Math.random() * 4294967295) ^ Date.now()) >>> 0;

  // Pool items are strings or [text, minIntensity].
  const itemText = (it) => (Array.isArray(it) ? it[0] : typeof it === 'object' && it ? it.name : it);
  const itemMin = (it) => (Array.isArray(it) ? it[1] : 1);

  const slotNames = (text) => Array.from(new Set((String(text).match(/\{[a-zA-Z]+(?:#\d)?\}/g) || []).map((s) => s.slice(1, -1))));
  const poolOf = (slot) => slot.replace(/#\d$/, '');

  W.list = (repo, pid, opts) => repo.list('wildcards', opts).filter((r) => r.projectId === pid)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  W.text = (r) => (r && (r.editedText || r.text)) || '';

  // Material from the author's own work, used by cabinet and combination draws.
  W.ownMaterial = function (repo, pid) {
    const bid = S.activeBranch(repo, pid);
    const out = [];
    W.list(repo, pid).filter((r) => r.state === 'saved').forEach((r) => out.push({ text: W.text(r), from: 'saved wildcard' }));
    S.inBranch(repo, 'answers', pid, bid).forEach((a) => {
      if (a.customText && String(a.customText).trim()) out.push({ text: String(a.customText).trim(), from: 'your own answer' });
    });
    S.inBranch(repo, 'facts', pid, bid).filter((f) => f.origin === 'author' && f.status !== 'rejected')
      .forEach((f) => out.push({ text: f.statement, from: 'your story bible' }));
    return out.filter((m) => m.text && m.text.length <= 400);
  };

  // Expectations a contradiction may push against: never locked or confirmed canon.
  W.softExpectations = function (repo, pid) {
    const bid = S.activeBranch(repo, pid);
    return S.inBranch(repo, 'facts', pid, bid)
      .filter((f) => !f.locked && (f.status === 'proposed' || f.status === 'open') && f.statement)
      .map((f) => f.statement);
  };

  // Story-aware helper: pull real cast, rooms, motifs, and threat/institution from the active project
  // so wildcards feel written FOR your story instead of random Victorian mad-libs.
  function storyPools(repo, pid, tags) {
    const bid = S.activeBranch(repo, pid);
    const chars = S.inBranch(repo, 'characters', pid, bid).map((c) => c.name).filter(Boolean);
    const rels = S.inBranch(repo, 'relationships', pid, bid).map((r) => {
      const a = repo.get('characters', r.a), b = repo.get('characters', r.b);
      return a && b && !a.deletedAt && !b.deletedAt ? a.name + ' and ' + b.name : null;
    }).filter(Boolean);
    if (!rels.length && chars.length >= 2) rels.push(chars[0] + ' and ' + chars[1]);

    const fg = AOF.Forge ? AOF.Forge.get(repo, pid, bid) : null;
    const rooms = (fg && fg.floorplan && Array.isArray(fg.floorplan.rooms))
      ? fg.floorplan.rooms.map((r) => r.name).filter(Boolean).map((n) => /^(the|a|an)\s/i.test(n) ? n : 'the ' + n)
      : [];
    const motifs = (fg && Array.isArray(fg.motifs))
      ? fg.motifs.map((m) => m.term).filter(Boolean).map((n) => /^(the|a|an)\s/i.test(n) ? n : 'the ' + n.toLowerCase())
      : [];
    const insts = [];
    if (fg && fg.threatAutopsy && fg.threatAutopsy.name) insts.push(fg.threatAutopsy.name);
    if (fg && fg.anatomy && fg.anatomy.surfaceMask) insts.push(fg.anatomy.surfaceMask.slice(0, 65));

    // Genre-aware filter: suppress monastic/Victorian fallbacks unless story is religious or historical
    const allowMonastic = tags.has('genre:religious') || tags.has('genre:historical') || tags.has('genre:gothic');
    return { roles: chars, relationships: rels, places: rooms, objects: motifs, institutions: insts, allowMonastic };
  }

  const MONASTIC_RE = /\b(novice|abbess|convent|seminary|compline|sacristy|hymnal|communion|baptismal|ossuary|reliquary|parish|clergy|choir child|refectory|bell tower|chapel|vestry|monastic)\b/i;

  function context(repo, pid, opts) {
    const tags = AOF.Q ? AOF.Q.tagsFor(repo, pid) : new Set();
    const q = opts.questionId && AOF.Q ? AOF.Q.get(opts.questionId) : null;
    const sp = storyPools(repo, pid, tags);
    return {
      tags, q, story: sp, pack: opts.pack || 'all',
      option: q ? (q.options || []).map((o) => o.label) : [],
      cabinet: W.ownMaterial(repo, pid).map((m) => m.text),
      expectation: W.softExpectations(repo, pid)
    };
  }

  function poolItems(pool, ctx, intensity) {
    if (pool === 'option' || pool === 'cabinet') return ctx[pool] || [];
    if (pool === 'expectation') return (ctx.expectation || []).concat((W.POOLS.expectations || []).map(itemText));
    if (pool === 'hist') return W.HISTORY;

    // Prefer the author's own story elements (cast, rooms, motifs, institution) strongly when present!
    const own = (ctx.story && ctx.story[pool]) || [];
    let base = (W.POOLS[pool] || []).filter((it) => itemMin(it) <= intensity);
    if (ctx.story && !ctx.story.allowMonastic) {
      const modern = base.filter((it) => !MONASTIC_RE.test(itemText(it)));
      if (modern.length >= 4) base = modern;
    }
    if (own.length) {
      // Weight story elements 4x so 80%+ of draws use YOUR real characters, rooms, and motifs
      const weighted = [];
      for (let k = 0; k < 4; k++) weighted.push(...own);
      return weighted.concat(base.slice(0, Math.max(3, own.length)));
    }
    return base;
  }

  function usable(t, ctx, intensity) {
    if (intensity < t.min || intensity > t.max) return false;
    if (t.q && !ctx.q) return false;
    const explicitPack = ctx.pack && ctx.pack !== 'all' && t.pack === ctx.pack;
    if (t.when && !explicitPack && !(AOF.Q && AOF.Q.passes(t.when, ctx.tags))) return false;
    for (const s of slotNames(t.text)) {
      const p = poolOf(s);
      const unique = new Set(poolItems(p, ctx, intensity).map(itemText));
      const need = slotNames(t.text).filter((x) => poolOf(x) === p).length;
      if (unique.size < need) return false;
    }
    return true;
  }

  function fill(t, ctx, intensity, rand, keep) {
    const slots = {};
    const used = {};
    let hist = null;
    for (const s of slotNames(t.text)) {
      const p = poolOf(s);
      used[p] = used[p] || new Set();
      if (keep && keep[s] != null) {
        slots[s] = keep[s];
        used[p].add(keep[s]);
        if (p === 'hist') hist = W.HISTORY.find((h) => h.name === keep[s]) || null;
        continue;
      }
      const items = poolItems(p, ctx, intensity).filter((it) => !used[p].has(itemText(it)));
      const it = items[Math.floor(rand() * items.length)];
      slots[s] = itemText(it);
      used[p].add(slots[s]);
      if (p === 'hist') hist = it;
    }
    return { slots, hist };
  }

  // Grammar & fluency cleaner: eliminates awkward mad-lib collisions ("the a room", "a ordinary", "object a key", trailing double punctuation).
  W.render = function (text, slots) {
    let out = String(text).replace(/\{([a-zA-Z]+(?:#\d)?)\}/g, (m, s) => (slots[s] != null ? String(slots[s]).replace(/[.]+$/, '') : m));
    out = out
      .replace(/\b(the)\s+(the|a|an)\s+/gi, '$2 ')
      .replace(/\bthe object\s+(a|an|the)\s+/gi, '$1 ')
      .replace(/\bin\s+the\s+(the|a|an)\s+/gi, 'in $1 ')
      .replace(/\ba\s+([aeiou][a-z]+)/gi, (_, w) => (/^(uni|use|one|eu)/i.test(w) ? 'a ' : 'an ') + w)
      .replace(/\ban\s+([bcdfghjklmnpqrstvwxyz][a-z]+)/gi, (_, w) => (/^(honest|hour|heir)/i.test(w) ? 'an ' : 'a ') + w)
      .replace(/\s+([,.;:?!])/g, '$1')
      .replace(/([?!.])\./g, '$1')
      .replace(/(^|[.?!]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase());
    return out;
  };

  const sigOf = (templateId, slots) => templateId + '|' + Object.keys(slots).sort().map((k) => slots[k]).join('|');

  function pickTemplate(repo, pid, cat, intensity, ctx, rand, avoidId) {
    let pool = W.TEMPLATES.filter((t) => t.cat === cat && usable(t, ctx, intensity));
    if (ctx.pack && ctx.pack !== 'all') {
      const exactCatPack = pool.filter((t) => t.pack === ctx.pack);
      if (exactCatPack.length) pool = exactCatPack;
      else if (cat === 'random') {
        const anyCatPack = W.TEMPLATES.filter((t) => t.pack === ctx.pack && usable(t, ctx, intensity));
        if (anyCatPack.length) pool = anyCatPack;
      }
    }
    if (ctx.q) {
      const qs = pool.filter((t) => t.q);
      if (qs.length) pool = qs;
    }
    if (!pool.length) return null;
    const recent = W.list(repo, pid).slice(0, 6).map((r) => r.templateId).concat(W._recent[pid] || []);
    const fresh = pool.filter((t) => t.id !== avoidId && !recent.includes(t.id));
    const choose = fresh.length ? fresh : pool.filter((t) => t.id !== avoidId).length ? pool.filter((t) => t.id !== avoidId) : pool;
    const weights = choose.map((t) => (ctx.pack !== 'all' && t.pack === ctx.pack ? 5 : t.when ? 3 : 1));
    let total = weights.reduce((a, b) => a + b, 0);
    let x = rand() * total;
    for (let i = 0; i < choose.length; i++) { x -= weights[i]; if (x < 0) return choose[i]; }
    return choose[choose.length - 1];
  }
  W._recent = {};

  function rejectedSigs(repo, pid) {
    return new Set(W.list(repo, pid).filter((r) => r.state === 'rejected').map((r) => r.sig));
  }

  function build(repo, pid, cat, intensity, ctx, seed, keepSlots, keepTemplate, avoidId) {
    const rejected = rejectedSigs(repo, pid);
    for (let attempt = 0; attempt < 12; attempt++) {
      const rand = W.rng(seed + attempt * 7919);
      const t = keepTemplate || pickTemplate(repo, pid, cat, intensity, ctx, rand, avoidId);
      if (!t) return null;
      const f = fill(t, ctx, intensity, rand, keepSlots);
      const sig = sigOf(t.id, f.slots);
      if (rejected.has(sig) && attempt < 11) continue;
      return { t, slots: f.slots, hist: f.hist, sig, seed: seed + attempt * 7919 };
    }
    return null;
  }

  function recordFrom(pid, branchId, cat, intensity, opts, b, prev) {
    const t = b.t;
    return {
      id: prev ? prev.id : AOF.newId('wld'), type: 'wildcard', projectId: pid, branchId,
      category: cat, intensity, templateId: t.id, seed: b.seed, slots: b.slots,
      slotLocks: prev ? prev.slotLocks || {} : {}, locked: false,
      text: W.render(t.text, b.slots), editedText: '', move: t.move || '', teach: t.teach || '',
      historical: b.hist ? { name: b.hist.name, documented: b.hist.documented, caution: W.HIST_CAUTION } : null,
      questionId: opts.questionId || null, parents: [], state: 'shown', sig: b.sig
    };
  }

  // Draw a new wildcard. opts: { category, intensity (1-5), questionId, seed }
  W.draw = async function (repo, pid, opts) {
    opts = opts || {};
    const cat = opts.category || 'random';
    const intensity = Math.max(1, Math.min(5, Number(opts.intensity) || 2));
    if (!W.CATEGORIES.some((c) => c[0] === cat)) throw err('category', 'Unknown wildcard category.');
    const ctx = context(repo, pid, opts);
    if (cat === 'cabinet' && !ctx.cabinet.length) {
      throw err('empty', 'There is nothing of yours to draw from yet. Save a wildcard, write a custom answer, or add a fact to your story bible first.');
    }
    const b = build(repo, pid, cat, intensity, ctx, opts.seed != null ? opts.seed >>> 0 : newSeed());
    if (!b) throw err('none', 'No wildcard of this kind fits here at this intensity. Try another intensity or category.');
    (W._recent[pid] = W._recent[pid] || []).unshift(b.t.id);
    W._recent[pid] = W._recent[pid].slice(0, 6);
    return repo.save('wildcards', recordFrom(pid, S.activeBranch(repo, pid), cat, intensity, opts, b));
  };

  // Reroll keeps locked slots (and therefore the template); otherwise it draws a fresh template.
  // A shown draw is replaced in place; a saved draw is kept and the reroll becomes a new draw.
  W.reroll = async function (repo, id, opts) {
    const r = repo.get('wildcards', id);
    if (!r) throw err('missing', 'That wildcard no longer exists.');
    if (r.locked) throw err('locked', 'This wildcard is locked. Unlock it to reroll.');
    const ctx = context(repo, r.projectId, { questionId: r.questionId });
    const keep = {};
    Object.keys(r.slotLocks || {}).forEach((s) => { if (r.slotLocks[s] && r.slots && r.slots[s] != null) keep[s] = r.slots[s]; });
    const keepT = Object.keys(keep).length ? W.TEMPLATES.find((t) => t.id === r.templateId) : null;
    const intensity = (opts && opts.intensity) || r.intensity;
    const b = build(repo, r.projectId, r.category, intensity, ctx, newSeed(), keep, keepT, keepT ? null : r.templateId);
    if (!b) throw err('none', 'No other wildcard of this kind fits. Try another category.');
    const inPlace = r.state === 'shown';
    const rec = recordFrom(r.projectId, r.branchId, r.category, intensity, { questionId: r.questionId }, b, inPlace ? r : null);
    if (!inPlace) rec.slotLocks = Object.assign({}, r.slotLocks || {});
    if (inPlace) rec.createdAt = r.createdAt;
    return repo.save('wildcards', rec);
  };

  async function patch(repo, id, fn) {
    const r = repo.get('wildcards', id);
    if (!r) throw err('missing', 'That wildcard no longer exists.');
    const c = AOF.clone(r);
    fn(c);
    return repo.save('wildcards', c);
  }

  W.lock = (repo, id, on) => patch(repo, id, (r) => { r.locked = on !== false; });
  W.lockSlot = (repo, id, slot, on) => patch(repo, id, (r) => {
    if (!r.slots || r.slots[slot] == null) throw err('slot', 'That part of the wildcard cannot be locked.');
    r.slotLocks = Object.assign({}, r.slotLocks || {}, { [slot]: on !== false });
  });
  W.save = (repo, id) => patch(repo, id, (r) => { r.state = 'saved'; });
  W.unsave = (repo, id) => patch(repo, id, (r) => { r.state = 'shown'; });
  W.edit = (repo, id, text) => patch(repo, id, (r) => {
    const t = String(text || '').trim();
    r.editedText = t && t !== r.text ? t : '';
  });
  W.reject = (repo, id) => patch(repo, id, (r) => {
    if (r.locked) throw err('locked', 'This wildcard is locked. Unlock it before rejecting.');
    r.state = 'rejected';
  });
  W.restore = (repo, id) => patch(repo, id, (r) => { r.state = 'saved'; });
  W.markUsed = (repo, id) => patch(repo, id, (r) => { r.state = 'accepted'; });

  // Add to the story bible as a possibility. Never canon.
  W.accept = async function (repo, id, opts) {
    const r = repo.get('wildcards', id);
    if (!r) throw err('missing', 'That wildcard no longer exists.');
    const f = await S.newFact(repo, r.projectId, {
      kind: (opts && opts.kind) || 'other', statement: W.text(r),
      note: 'From a ' + W.categoryLabel(r.category).toLowerCase() + ' wildcard' + (r.move ? ': ' + r.move : '.'),
      branchId: S.activeBranch(repo, r.projectId)
    }, { origin: 'wildcard:' + r.id });
    await patch(repo, id, (x) => { x.state = 'accepted'; x.factId = f.id; });
    return f;
  };

  // Explore in a new version: fork the active version and add the wildcard there as a possibility.
  // The active version is not switched, so nothing in the current story changes.
  W.branch = async function (repo, id, name) {
    const r = repo.get('wildcards', id);
    if (!r) throw err('missing', 'That wildcard no longer exists.');
    const from = S.activeBranch(repo, r.projectId);
    const label = String(name || '').trim() || ('What if: ' + W.text(r).slice(0, 48)).trim();
    const br = await S.forkBranch(repo, r.projectId, from, label, 'Started from a wildcard.');
    const f = await S.newFact(repo, r.projectId, { kind: 'other', statement: W.text(r), note: 'The wildcard this version explores.', branchId: br.id }, { origin: 'wildcard:' + r.id });
    await patch(repo, id, (x) => { x.state = 'branched'; x.targetBranchId = br.id; x.factId = f.id; });
    return { branch: br, fact: f };
  };

  // Combine two or three wildcards into a new combination wildcard.
  W.combine = async function (repo, pid, ids, opts) {
    const parts = (ids || []).map((i) => repo.get('wildcards', i)).filter(Boolean);
    if (parts.length < 2 || parts.length > 3) throw err('count', 'Choose two or three wildcards to combine.');
    const rand = W.rng(newSeed());
    const pool = W.COMBINERS.filter((c) => c.n === parts.length);
    const c = pool[Math.floor(rand() * pool.length)];
    const slots = { a: W.text(parts[0]), b: W.text(parts[1]) };
    if (parts[2]) slots.c = W.text(parts[2]);
    const text = c.text.replace(/\{([abc])\}/g, (m, k) => '“' + slots[k].replace(/[.?!]+$/, '') + '”');
    return repo.save('wildcards', {
      id: AOF.newId('wld'), type: 'wildcard', projectId: pid, branchId: S.activeBranch(repo, pid),
      category: 'combination', intensity: Math.max.apply(null, parts.map((p) => p.intensity || 2)),
      templateId: c.id, seed: 0, slots: {}, slotLocks: {}, locked: false, text, editedText: '',
      move: c.move, teach: c.teach, historical: null, questionId: (opts && opts.questionId) || null,
      parents: parts.map((p) => p.id), state: 'saved', sig: c.id + '|' + parts.map((p) => p.id).join('|')
    });
  };

  // Clean up unsaved draws (state 'shown') left behind, e.g. when a panel closes.
  W.discardShown = async function (repo, pid, keepId) {
    for (const r of W.list(repo, pid).filter((x) => x.state === 'shown' && !x.locked && x.id !== keepId)) await repo.purge('wildcards', r.id);
  };

  W.validate = function () {
    const problems = [];
    const ids = new Set();
    for (const t of W.TEMPLATES) {
      if (ids.has(t.id)) problems.push('Duplicate template id ' + t.id);
      ids.add(t.id);
      if (!W.CATEGORIES.some((c) => c[0] === t.cat)) problems.push(t.id + ': unknown category');
      if (!t.move || !t.teach) problems.push(t.id + ': needs a move and a teaching note');
      if (!(t.min >= 1 && t.max <= 5 && t.min <= t.max)) problems.push(t.id + ': bad intensity range');
      for (const s of slotNames(t.text)) {
        const p = poolOf(s);
        if (!['option', 'cabinet', 'expectation', 'hist'].includes(p) && !W.POOLS[p]) problems.push(t.id + ': no pool ' + p);
        if (p === 'option' && !t.q) problems.push(t.id + ': uses question options but is not a question template');
      }
    }
    for (const h of W.HISTORY) if (!h.name || !h.documented) problems.push('Historical item needs a name and a documented note');
    return problems;
  };

  W.counts = function () {
    const out = {};
    W.CATEGORIES.forEach((c) => { out[c[0]] = W.TEMPLATES.filter((t) => t.cat === c[0]).length; });
    out.combination += W.COMBINERS.length;
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
