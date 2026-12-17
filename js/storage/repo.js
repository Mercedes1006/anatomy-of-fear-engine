/* Repository: the only code that talks to a StorageAdapter.
   Keeps an in-memory cache, stamps envelopes, runs migrations on read, soft-deletes into the recycle bin. */
(function (g) {
  'use strict';
  const AOF = g.AOF;

  // ---- migrations: MIGRATIONS[n] upgrades a record from schemaVersion n to n+1 ----
  const CRAFT_KINDS = { style: 1, theme: 1, symbol: 1, voice: 1 };
  AOF.MIGRATIONS = {
    // 0 -> 1: records written before versioning existed (also used by tests).
    0: function (r) {
      if (!r.createdAt) r.createdAt = r.updatedAt || AOF.now();
      if (!r.updatedAt) r.updatedAt = r.createdAt;
      if (r.deletedAt === undefined) r.deletedAt = null;
      return r;
    },
    // 1 -> 2: normalize facts (diegetic vs craft, subjectRef, statementOverride) and answers (skippedAt/answeredAt).
    1: function (r) {
      if (r.type === 'fact') {
        if (!r.category) r.category = (CRAFT_KINDS[r.kind] || r.origin === 'questionnaire:C-034') ? 'craft' : 'diegetic';
        if (r.subjectRef === undefined) r.subjectRef = null;
        if (r.statementOverride === undefined) r.statementOverride = false;
      }
      if (r.type === 'answer') {
        if (r.customText === undefined) r.customText = '';
        if (!Array.isArray(r.blankFills)) r.blankFills = [];
        if (r.state === 'skipped' && !r.skippedAt) r.skippedAt = r.updatedAt || r.createdAt || AOF.now();
        if (r.state === 'answered' && !r.answeredAt) r.answeredAt = r.updatedAt || r.createdAt || AOF.now();
      }
      return r;
    }
  };

  AOF.migrateRecord = function (rec) {
    let r = AOF.clone(rec), changed = false;
    let v = typeof r.schemaVersion === 'number' ? r.schemaVersion : 0;
    if (v > AOF.SCHEMA_VERSION) {
      const e = new Error('This record was saved by a newer version of the app (schema ' + v + ').');
      e.code = 'newer_schema'; throw e;
    }
    while (v < AOF.SCHEMA_VERSION) {
      const step = AOF.MIGRATIONS[v];
      if (!step) throw new Error('No migration from schema ' + v);
      r = step(r); v += 1; r.schemaVersion = v; changed = true;
    }
    return { record: r, changed };
  };

  // ---- validation per collection (minimal, grows with later batches) ----
  AOF.VALIDATORS = {
    projects: (r) => {
      if (typeof r.title !== 'string' || !r.title.trim()) return 'A project needs a title.';
      if (r.title.length > 200) return 'Project titles can be at most 200 characters.';
      if (!Array.isArray(r.genreTags)) return 'Genre tags must be a list.';
      return null;
    },
    settings: () => null,
    meta: () => null,
    branches: (r) => (!r.projectId ? 'A version must belong to a project.' : !String(r.name || '').trim() ? 'A version needs a name.' : null),
    facts: (r) => {
      if (!r.projectId) return 'A fact must belong to a project.';
      if (!String(r.statement || '').trim()) return 'A fact needs a statement.';
      if (!['canon', 'proposed', 'unresolved', 'rejected'].includes(r.status)) return 'Unknown fact status.';
      return null;
    },
    characters: (r) => (!r.projectId ? 'A character must belong to a project.' : !String(r.name || '').trim() ? 'A character needs a name.' : null),
    relationships: (r) => (!r.projectId ? 'A relationship must belong to a project.' : (!r.a || !r.b) ? 'A relationship needs two characters.' : r.a === r.b ? 'A relationship needs two different characters.' : null),
    answers: (r) => (!r.projectId ? 'An answer must belong to a project.' : !r.questionId ? 'An answer must name its question.' : !['answered', 'skipped', 'revisit'].includes(r.state) ? 'Unknown answer state.' : null),
    chapters: (r) => (!r.projectId ? 'A chapter must belong to a project.' : String(r.title || '').length > 300 ? 'Chapter titles can be at most 300 characters.' : null),
    scenes: (r) => (!r.projectId || !r.chapterId ? 'A scene must belong to a chapter.' : String(r.text || '').length > 150000 ? 'This scene is longer than 150,000 characters. Split it into two scenes so it can be saved.' : null),
    revisions: (r) => (!r.projectId || !r.sceneId ? 'A revision must belong to a scene.' : String(r.text || '').length > 150000 ? 'This revision is too long to save.' : null),
    fragments: (r) => (!r.projectId ? 'A fragment must belong to a project.' : !String(r.text || '').trim() ? 'A fragment needs some text.' : !['candidate', 'approved', 'rejected'].includes(r.status) ? 'Unknown fragment status.' : String(r.text).length > 60000 ? 'This fragment is too long. Keep fragments under 60,000 characters.' : null),
    wildcards: (r) => (!r.projectId ? 'A wildcard must belong to a project.' : !String(r.text || '').trim() ? 'A wildcard needs its text.' : !['shown', 'saved', 'rejected', 'accepted', 'branched'].includes(r.state) ? 'Unknown wildcard state.' : null),
    lessonuser: (r) => (typeof r.lessonId !== 'string' || !r.lessonId ? 'A lesson record must name its lesson.' : String(r.practice || '').length > 20000 ? 'Practice notes can be at most 20,000 characters.' : null),
    lexuser: (r) => (typeof r.entryId !== 'string' || !r.entryId ? 'A lexicon note must name its entry.' : ![null, undefined, 'draft', 'reviewed', 'flagged'].includes(r.review) ? 'Unknown review status.' : String(r.note || '').length > 2000 ? 'Lexicon notes can be at most 2,000 characters.' : null),
    snapshots: (r) => (!r.projectId ? 'A snapshot must belong to a project.' : (!r.payload && !r.deltaPayload) ? 'A snapshot needs its saved copy.' : null),
    forges: (r) => (!r.projectId ? 'A forge workbench record must belong to a project.' : null)
  };

  AOF.validateRecord = function (coll, r) {
    if (!r || typeof r !== 'object') return 'Not a record.';
    if (!AOF.isSafeId(r.id)) return 'Invalid record id.';
    if (r.type !== AOF.typeOf(coll) && r.type !== coll.replace(/s$/, '') && r.type !== coll) return 'Record type does not match its collection.';
    const v = AOF.VALIDATORS[coll];
    return v ? v(r) : null;
  };

  AOF.createRepo = function (adapter) {
    const cache = {};           // coll -> Map(id -> record)
    let unconfirmed = [];       // collections whose load was not confirmed by the store
    let pending = 0;

    function bucket(c) { if (!cache[c]) cache[c] = new Map(); return cache[c]; }
    function track(p) {
      pending++; AOF.emit('save-state', { pending });
      return p.then((x) => { pending--; AOF.emit('save-state', { pending }); return x; },
        (e) => { pending--; AOF.emit('save-state', { pending, error: e }); throw e; });
    }

    const repo = {
      adapter,
      async loadAll(collections) {
        unconfirmed = [];
        const problems = [];
        const colls = collections || AOF.COLLECTIONS;
        // Load every collection at once, so a slow account costs one wait, not one per collection.
        const loaded = await Promise.all(colls.map((c) => adapter.loadAll(c)));
        for (let i = 0; i < colls.length; i++) {
          const c = colls[i], res = loaded[i];
          if (!res.confirmed) unconfirmed.push(c);
          const b = bucket(c); b.clear();
          for (const raw of res.records) {
            try {
              const { record, changed } = AOF.migrateRecord(raw);
              b.set(record.id, record);
              // Write back migrated records only when the load was confirmed (never from stale cache).
              if (changed && res.confirmed) await track(adapter.put(c, record));
            } catch (e) { problems.push({ coll: c, id: raw && raw.id, message: e.message }); }
          }
        }
        return { unconfirmed: unconfirmed.slice(), problems };
      },
      isConfirmed: () => unconfirmed.length === 0,
      pendingWrites: () => pending,

      list(c, opts) {
        opts = opts || {};
        const all = Array.from(bucket(c).values());
        return all.filter((r) => opts.deleted ? !!r.deletedAt : (opts.includeDeleted || !r.deletedAt))
          .map(AOF.clone);
      },
      get(c, id) { const r = bucket(c).get(id); return r ? AOF.clone(r) : null; },

      async save(c, rec) {
        const now = AOF.now();
        const r = AOF.clone(rec);
        if (!r.id) r.id = AOF.newId(c.slice(0, 3));
        if (!r.type) r.type = AOF.typeOf(c);
        if (!r.createdAt) r.createdAt = now;
        if (r.deletedAt === undefined) r.deletedAt = null;
        r.updatedAt = now;
        r.schemaVersion = AOF.SCHEMA_VERSION;
        const problem = AOF.validateRecord(c, r);
        if (problem) { const e = new Error(problem); e.code = 'invalid'; throw e; }
        const before = bucket(c).get(r.id);
        bucket(c).set(r.id, r);
        try { await track(adapter.put(c, r)); }
        catch (e) { if (before) bucket(c).set(r.id, before); else bucket(c).delete(r.id); throw e; }
        AOF.emit('changed', { coll: c, id: r.id });
        return AOF.clone(r);
      },

      async trash(c, id) {
        const r = repo.get(c, id); if (!r) return null;
        r.deletedAt = AOF.now();
        return repo.save(c, r);
      },
      async restore(c, id) {
        const r = repo.get(c, id); if (!r) return null;
        r.deletedAt = null;
        return repo.save(c, r);
      },
      async purge(c, id) {
        const before = bucket(c).get(id);
        bucket(c).delete(id);
        try { await track(adapter.remove(c, id)); }
        catch (e) { if (before) bucket(c).set(id, before); throw e; }
        AOF.emit('changed', { coll: c, id });
      },
      // Write a record exactly as given (used by restore-from-backup; keeps timestamps).
      async putRaw(c, rec) {
        const { record } = AOF.migrateRecord(rec);
        const problem = AOF.validateRecord(c, record);
        if (problem) { const e = new Error(problem); e.code = 'invalid'; throw e; }
        const before = bucket(c).get(record.id);
        bucket(c).set(record.id, record);
        try { await track(adapter.put(c, record)); }
        catch (e) { if (before) bucket(c).set(record.id, before); else bucket(c).delete(record.id); throw e; }
        return AOF.clone(record);
      },
      counts() {
        const out = {};
        for (const c of AOF.COLLECTIONS) {
          const all = Array.from(bucket(c).values());
          out[c] = { live: all.filter((r) => !r.deletedAt).length, trashed: all.filter((r) => r.deletedAt).length };
        }
        return out;
      }
    };
    return repo;
  };
})(typeof window !== 'undefined' ? window : globalThis);
