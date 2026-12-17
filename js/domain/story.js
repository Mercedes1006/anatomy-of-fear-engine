/* Story bible (Narrative DNA) rules: Canon Lock, conflict checks, versions (branches) and snapshots.
   Every change to facts goes through this file, so the lock cannot be bypassed by a screen. */
(function (g) {
  'use strict';
  const AOF = g.AOF;
  const S = AOF.Story = {};
  const MAIN = 'main';
  S.MAIN = MAIN;

  S.FACT_KINDS = {
    setting: 'Setting', character: 'Character', rule: 'Rule of the horror', event: 'Event', history: 'Historical context',
    theme: 'Theme', symbol: 'Symbol', mechanism: 'Horror mechanism', knowledge: 'Who knows what', voice: 'Narrative voice',
    style: 'Literary style', other: 'Other'
  };
  S.STATUSES = {
    canon: { name: 'Confirmed canon', text: 'True in this version of the story. Locked against accidental change.' },
    proposed: { name: 'Possibility', text: 'An idea under consideration. Nothing depends on it yet.' },
    unresolved: { name: 'Unresolved decision', text: 'Something the story must settle, still open.' },
    rejected: { name: 'Rejected', text: 'Set aside, kept so the idea is not lost.' }
  };
  S.READER = { unknown: 'Reader does not know yet', hinted: 'Reader has been given hints', revealed: 'Reader has been told' };
  const EDITABLE = ['kind', 'statement', 'subject', 'attribute', 'value', 'status', 'knownBy', 'readerKnows', 'note'];
  const LOCKED_FIELDS = ['kind', 'statement', 'subject', 'attribute', 'value', 'status'];

  const norm = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  S.norm = norm;
  const err = (code, message, extra) => Object.assign(new Error(message), { code }, extra || {});

  // ---------- versions (branches) ----------
  S.activeBranch = (repo, pid) => { const p = repo.get('projects', pid); return (p && p.activeBranchId) || MAIN; };
  S.branches = (repo, pid) => [{ id: MAIN, name: 'Main version', implicit: true }]
    .concat(repo.list('branches').filter((b) => b.projectId === pid).sort((a, b) => a.createdAt.localeCompare(b.createdAt)));
  S.branchName = (repo, pid, bid) => (S.branches(repo, pid).find((b) => b.id === bid) || { name: 'Unknown version' }).name;
  S.inBranch = (repo, coll, pid, bid, opts) => repo.list(coll, opts).filter((r) => r.projectId === pid && (r.branchId || MAIN) === bid);

  S.switchBranch = async (repo, pid, bid) => {
    const p = repo.get('projects', pid);
    if (bid !== MAIN && !repo.get('branches', bid)) throw err('missing', 'That version no longer exists.');
    p.activeBranchId = bid; return repo.save('projects', p);
  };

  const CRAFT_KINDS = { style: 1, theme: 1, symbol: 1, voice: 1 };
  S.isCraftFact = (f) => !!(f && (f.category === 'craft' || CRAFT_KINDS[f.kind] || f.origin === 'questionnaire:C-034'));

  // Copy-on-fork: every live fact, character, relationship, answer and forge workbench of the source version is copied, with links kept.
  S.forkBranch = async (repo, pid, fromBid, name, note) => {
    const br = await repo.save('branches', { id: AOF.newId('brn'), type: 'branch', projectId: pid, name: String(name || '').trim() || 'Untitled version', parentBranchId: fromBid, note: note || '' });
    const idMap = {};
    const groups = {};
    for (const c of ['characters', 'facts', 'relationships', 'answers', 'forges']) {
      groups[c] = S.inBranch(repo, c, pid, fromBid);
      groups[c].forEach((r) => { idMap[r.id] = AOF.newId(AOF.ID_PREFIX[c]); });
    }
    for (const c of ['characters', 'facts', 'relationships', 'answers', 'forges']) {
      for (const r0 of groups[c]) {
        const r = AOF.remapRefs(AOF.clone(r0), idMap);
        r.id = idMap[r0.id]; r.branchId = br.id; r.createdAt = undefined;
        if (c === 'facts') r.history = (r.history || []).concat([{ at: AOF.now(), note: 'Copied into version “' + br.name + '”' }]);
        await repo.save(c, r);
      }
    }
    br.idMap = idMap; // not stored; lets callers find the copy of a record
    return br;
  };

  // Side-by-side comparison between two branches of the same project.
  S.diffBranches = (repo, pid, bidA, bidB) => {
    const fA = S.inBranch(repo, 'facts', pid, bidA), fB = S.inBranch(repo, 'facts', pid, bidB);
    const keyOf = (f) => (f.origin && f.origin !== 'author' ? f.origin + '|' : '') + norm(f.subject) + '|' + norm(f.attribute) + '|' + norm(f.kind);
    const mapA = new Map(), mapB = new Map();
    fA.forEach((f) => mapA.set(keyOf(f) + '#' + (mapA.has(keyOf(f)) ? f.id : ''), f));
    fB.forEach((f) => mapB.set(keyOf(f) + '#' + (mapB.has(keyOf(f)) ? f.id : ''), f));
    const diffs = [];
    const seen = new Set();
    fA.forEach((a) => {
      const match = fB.find((b) => keyOf(b) === keyOf(a) && !seen.has(b.id));
      if (!match) diffs.push({ kind: 'only-a', a, b: null });
      else { seen.add(match.id); if (a.statement !== match.statement || a.status !== match.status) diffs.push({ kind: 'changed', a, b: match }); }
    });
    fB.forEach((b) => { if (!seen.has(b.id)) diffs.push({ kind: 'only-b', a: null, b }); });
    return {
      factDiffs: diffs,
      countsA: { facts: fA.length, canon: fA.filter((f) => f.status === 'canon').length, characters: S.inBranch(repo, 'characters', pid, bidA).length, relationships: S.inBranch(repo, 'relationships', pid, bidA).length },
      countsB: { facts: fB.length, canon: fB.filter((f) => f.status === 'canon').length, characters: S.inBranch(repo, 'characters', pid, bidB).length, relationships: S.inBranch(repo, 'relationships', pid, bidB).length }
    };
  };

  // Cherry-pick facts or forge workbenches from another version into Main (takes an automatic snapshot first).
  S.mergeBranchToMain = async (repo, pid, fromBid, scope) => {
    if (fromBid === MAIN) throw err('invalid', 'Already on Main version.');
    scope = scope || 'facts';
    await S.takeSnapshot(repo, pid, 'Before merging “' + S.branchName(repo, pid, fromBid) + '” into Main', 'before-merge');
    let merged = 0;
    if (scope === 'facts' || scope === 'all') {
      const srcFacts = S.inBranch(repo, 'facts', pid, fromBid);
      const dstFacts = S.inBranch(repo, 'facts', pid, MAIN);
      for (const sf of srcFacts) {
        const match = dstFacts.find((df) => S.sameKey(df, sf) || (sf.origin && df.origin === sf.origin && sf.attribute === df.attribute));
        if (match) {
          if (match.statement !== sf.statement || match.value !== sf.value || match.status !== sf.status) {
            await S.editFact(repo, match.id, { statement: sf.statement, value: sf.value, status: sf.status }, { confirmLocked: true, allowConflict: true, by: 'merge:' + fromBid });
            merged++;
          }
        } else {
          await S.newFact(repo, pid, Object.assign(AOF.clone(sf), { branchId: MAIN }), { origin: 'author', allowConflict: true });
          merged++;
        }
      }
    }
    if (scope === 'forge' || scope === 'all') {
      const srcForge = S.inBranch(repo, 'forges', pid, fromBid)[0];
      if (srcForge) {
        const dstForge = S.inBranch(repo, 'forges', pid, MAIN)[0];
        const next = Object.assign(AOF.clone(srcForge), { id: dstForge ? dstForge.id : AOF.newId('fge'), branchId: MAIN, projectId: pid });
        await repo.save('forges', next);
        merged++;
      }
    }
    return { merged };
  };

  // Split legacy semicolon-bundled multi-select facts (e.g. "What happens to bodies; What their good fortune costs") into atomic facts.
  S.splitBundledFacts = async (repo, pid, bid) => {
    const facts = S.inBranch(repo, 'facts', pid, bid || S.activeBranch(repo, pid)).filter((f) => f.status !== 'rejected' && String(f.value || '').includes(';'));
    let splitCount = 0;
    for (const f of facts) {
      const parts = String(f.value).split(';').map((x) => x.trim()).filter(Boolean);
      if (parts.length < 2) continue;
      splitCount++;
      const prefix = f.statement && f.statement.includes(':') ? f.statement.slice(0, f.statement.indexOf(':') + 1) + ' ' : '';
      await S.editFact(repo, f.id, { value: parts[0], statement: (prefix ? prefix + parts[0] : parts[0]).replace(/([^.!?])$/, '$1.') }, { confirmLocked: true, allowConflict: true });
      for (let i = 1; i < parts.length; i++) {
        await S.newFact(repo, pid, {
          branchId: f.branchId || MAIN, kind: f.kind, subject: f.subject, attribute: f.attribute, value: parts[i],
          statement: (prefix ? prefix + parts[i] : parts[i]).replace(/([^.!?])$/, '$1.'),
          status: f.status, knownBy: f.knownBy || [], readerKnows: f.readerKnows || 'unknown', note: f.note || ''
        }, { origin: f.status === 'canon' ? 'author' : (f.origin || 'author'), allowConflict: true });
      }
    }
    return splitCount;
  };

  // ---------- facts and Canon Lock ----------
  S.newFact = async (repo, pid, data, opts) => {
    opts = opts || {};
    const origin = opts.origin || 'author';
    let status = data.status || 'proposed';
    // Only the author may declare canon. Anything generated arrives as a possibility.
    if (origin !== 'author') status = 'proposed';
    const kind = data.kind || 'other';
    const f = {
      id: AOF.newId('fct'), type: 'fact', projectId: pid, branchId: data.branchId || S.activeBranch(repo, pid),
      kind, category: data.category || ((CRAFT_KINDS[kind] || origin === 'questionnaire:C-034') ? 'craft' : 'diegetic'),
      statement: String(data.statement || '').trim(), statementOverride: !!data.statementOverride,
      subject: String(data.subject || '').trim(), subjectRef: data.subjectRef || null, attribute: String(data.attribute || '').trim(), value: String(data.value || '').trim(),
      status, locked: status === 'canon', origin, knownBy: data.knownBy || [], readerKnows: data.readerKnows || 'unknown', note: data.note || '',
      history: [{ at: AOF.now(), to: status, by: origin }]
    };
    if (status === 'canon') {
      const c = S.conflictsFor(repo, f);
      if (c.length && !opts.allowConflict) throw err('conflict', 'This contradicts confirmed canon.', { conflicts: c });
    }
    return repo.save('facts', f);
  };

  // A fact can be checked only when it has a subject and an attribute.
  S.isCheckable = (f) => !!(norm(f.subject) && norm(f.attribute));
  S.sameKey = (a, b) => S.isCheckable(a) && S.isCheckable(b) && norm(a.subject) === norm(b.subject) && norm(a.attribute) === norm(b.attribute);
  S.conflictsFor = (repo, f) => S.inBranch(repo, 'facts', f.projectId, f.branchId || MAIN)
    .filter((o) => o.id !== f.id && o.status === 'canon' && S.sameKey(o, f) && norm(o.value) !== norm(f.value));

  // Change a fact. A locked fact changes only with confirmLocked: true, and its old wording goes into history.
  S.editFact = async (repo, id, patch, opts) => {
    opts = opts || {};
    const f = repo.get('facts', id);
    if (!f) throw err('missing', 'That fact no longer exists.');
    const changes = {};
    for (const k of EDITABLE.concat(['subjectRef', 'category', 'statementOverride'])) if (k in patch && JSON.stringify(patch[k]) !== JSON.stringify(f[k])) changes[k] = patch[k];
    if ('locked' in patch && patch.locked !== f.locked) changes.locked = !!patch.locked;
    if (!Object.keys(changes).length) return f;
    const touchesLock = LOCKED_FIELDS.some((k) => k in changes) || ('locked' in changes && changes.locked === false);
    if (f.locked && touchesLock && !opts.confirmLocked) throw err('locked', 'This fact is confirmed canon and locked. Confirm the change to go ahead.');
    const next = Object.assign({}, f, changes);
    if (next.status === 'canon' && (changes.status || changes.subject || changes.attribute || changes.value)) {
      const c = S.conflictsFor(repo, next);
      if (c.length && !opts.allowConflict) throw err('conflict', 'This would contradict confirmed canon.', { conflicts: c });
    }
    if (changes.status === 'canon' && !('locked' in changes)) next.locked = true;
    if (changes.status && changes.status !== 'canon' && !('locked' in changes)) next.locked = false;
    const entry = { at: AOF.now(), by: opts.by || 'author' };
    const before = {};
    LOCKED_FIELDS.concat(['locked']).forEach((k) => { if (k in changes) before[k] = f[k]; });
    if (Object.keys(before).length) { entry.before = before; if (changes.status) { entry.from = f.status; entry.to = changes.status; } }
    else entry.note = 'Details updated';
    next.history = (f.history || []).concat([entry]).slice(-50);
    return repo.save('facts', next);
  };

  // Resolve a possibility that contradicts canon.
  S.resolveConflict = async (repo, proposedId, action, opts) => {
    opts = opts || {};
    const f = repo.get('facts', proposedId);
    if (!f) throw err('missing', 'That fact no longer exists.');
    const conflicts = S.conflictsFor(repo, f);
    if (action === 'keep') return { fact: await S.editFact(repo, f.id, { status: 'rejected' }, { confirmLocked: true }) };
    if (action === 'replace') {
      for (const c of conflicts) await S.editFact(repo, c.id, { status: 'rejected' }, { confirmLocked: true });
      return { fact: await S.editFact(repo, f.id, { status: 'canon' }, { confirmLocked: true }) };
    }
    if (action === 'branch') {
      const br = await S.forkBranch(repo, f.projectId, f.branchId || MAIN, opts.name || ('What if: ' + (f.statement || '').slice(0, 60)), 'Made to explore a contradiction with canon.');
      const copy = repo.get('facts', br.idMap[f.id]);
      const clash = S.conflictsFor(repo, copy);
      for (const c of clash) await S.editFact(repo, c.id, { status: 'rejected' }, { confirmLocked: true });
      await S.editFact(repo, copy.id, { status: 'canon' }, { confirmLocked: true });
      return { branch: br };
    }
    throw err('invalid', 'Unknown choice.');
  };

  // ---------- checks (Mechanical + Phase 4 6-Rule Horror Health Audit) ----------
  S.check = (repo, pid, bid) => {
    const facts = S.inBranch(repo, 'facts', pid, bid);
    const chars = S.inBranch(repo, 'characters', pid, bid);
    const rels = S.inBranch(repo, 'relationships', pid, bid);
    const charIds = new Set(chars.map((c) => c.id));
    const factIds = new Set(facts.map((f) => f.id));
    const out = [];
    const canon = facts.filter((f) => f.status === 'canon');
    for (let i = 0; i < canon.length; i++) for (let j = i + 1; j < canon.length; j++) {
      const a = canon[i], b = canon[j];
      if (S.sameKey(a, b) && norm(a.value) !== norm(b.value)) out.push({ kind: 'conflict', title: 'Two confirmed facts disagree', ids: [a.id, b.id], text: a.subject + ' / ' + a.attribute + ': “' + a.value + '” and “' + b.value + '”.' });
    }
    facts.filter((f) => f.status === 'proposed' || f.status === 'unresolved').forEach((f) => {
      const c = S.conflictsFor(repo, f);
      if (c.length) out.push({ kind: 'conflict', title: 'A possibility contradicts canon', ids: [f.id].concat(c.map((x) => x.id)), text: '“' + f.statement + '” cannot become canon until you choose what happens.', proposedId: f.id });
    });
    rels.forEach((r) => {
      if (!charIds.has(r.a) || !charIds.has(r.b)) out.push({ kind: 'conflict', title: 'A relationship points to a missing character', ids: [r.id], text: 'One of its characters was deleted or belongs to another version.' });
    });
    facts.forEach((f) => (f.knownBy || []).forEach((cid) => { if (!charIds.has(cid)) out.push({ kind: 'notice', title: 'A fact lists a missing character as knowing it', ids: [f.id], text: '“' + f.statement + '”' }); }));
    chars.forEach((c) => (c.knows || []).forEach((fid) => { if (!factIds.has(fid)) out.push({ kind: 'notice', title: c.name + ' knows a fact that no longer exists', ids: [c.id], text: 'The fact was deleted or rejected elsewhere.' }); }));
    facts.filter((f) => f.status === 'canon' && f.readerKnows === 'revealed' && (f.knownBy || []).length === 0 && f.kind === 'knowledge' && !S.isCraftFact(f))
      .forEach((f) => out.push({ kind: 'notice', title: 'The reader knows something no character knows', ids: [f.id], text: 'That can be deliberate dramatic irony. “' + f.statement + '”' }));
    const unkeyed = facts.filter((f) => f.status !== 'rejected' && !S.isCheckable(f)).length;
    return { findings: out, unkeyed, counts: { facts: facts.length, characters: chars.length, relationships: rels.length } };
  };

  // ---------- snapshots (Phase 6: Structural Delta Snapshots + No-Op Deduplication) ----------
  const SNAP_COLLS = ['projects', 'branches', 'facts', 'characters', 'relationships', 'answers', 'forges'];
  const SNAP_LIMIT = 200000;
  const AUTO_KEEP = 10;
  S.snapshots = (repo, pid) => repo.list('snapshots').filter((s) => s.projectId === pid).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  function buildFullSnapPayload(repo, pid) {
    const payload = {};
    for (const c of SNAP_COLLS) payload[c] = repo.list(c, { includeDeleted: true }).filter((r) => (c === 'projects' ? r.id === pid : r.projectId === pid));
    return payload;
  }

  function readSnap(repo, snap) {
    if (snap.payload) {
      if (AOF.fnv1a(snap.payload) !== snap.checksum) throw err('corrupt', 'This snapshot failed its integrity check, so it was not used.');
      return JSON.parse(snap.payload);
    }
    if (snap.deltaPayload && snap.baseSnapId) {
      if (AOF.fnv1a(snap.deltaPayload) !== snap.deltaChecksum) throw err('corrupt', 'This delta snapshot failed its integrity check.');
      const baseSnap = repo.get('snapshots', snap.baseSnapId);
      if (!baseSnap) throw err('corrupt', 'The baseline snapshot for this delta is missing.');
      const baseData = readSnap(repo, baseSnap);
      const delta = JSON.parse(snap.deltaPayload);
      for (const c of SNAP_COLLS) {
        if (!delta[c]) continue;
        const map = new Map((baseData[c] || []).map((r) => [r.id, r]));
        (delta[c].upsert || []).forEach((r) => map.set(r.id, r));
        (delta[c].remove || []).forEach((id) => map.delete(id));
        baseData[c] = Array.from(map.values());
      }
      return baseData;
    }
    throw err('corrupt', 'Snapshot payload is missing.');
  }

  S.takeSnapshot = async (repo, pid, label, reason) => {
    const payload = buildFullSnapPayload(repo, pid);
    const json = JSON.stringify(payload);
    const fullChecksum = AOF.fnv1a(json);
    const existing = S.snapshots(repo, pid);
    // No-op deduplication: never store identical back-to-back snapshots.
    if (existing.length && existing[0].checksum === fullChecksum && reason === 'manual') {
      return Object.assign(AOF.clone(existing[0]), { deduplicated: true });
    }
    if (json.length > SNAP_LIMIT) throw err('too_big', 'This project is too large for a snapshot inside your account. Make a backup file instead.');
    const counts = {}; SNAP_COLLS.forEach((c) => { counts[c] = payload[c].filter((r) => !r.deletedAt).length; });
    const sha = AOF.sha256 ? await AOF.sha256(json) : null;

    // Try structural delta against the newest baseline snapshot for compact storage.
    const baseSnap = existing.find((s) => s.payload && !s.deltaPayload);
    let recData = null;
    if (baseSnap) {
      const baseData = readSnap(repo, baseSnap);
      const delta = {};
      for (const c of SNAP_COLLS) {
        const bMap = new Map((baseData[c] || []).map((r) => [r.id, AOF.stableStringify(r)]));
        const cMap = new Map((payload[c] || []).map((r) => [r.id, r]));
        const upsert = [], remove = [];
        cMap.forEach((r, id) => { if (bMap.get(id) !== AOF.stableStringify(r)) upsert.push(r); });
        bMap.forEach((_, id) => { if (!cMap.has(id)) remove.push(id); });
        if (upsert.length || remove.length) delta[c] = { upsert, remove };
      }
      const deltaJson = JSON.stringify(delta);
      if (deltaJson.length < json.length * 0.85) {
        recData = {
          id: AOF.newId('snp'), type: 'snapshot', projectId: pid, label: String(label || '').trim() || 'Snapshot',
          reason: reason || 'manual', counts, kind: 'delta', baseSnapId: baseSnap.id,
          deltaPayload: deltaJson, deltaChecksum: AOF.fnv1a(deltaJson),
          checksum: fullChecksum, sha256: sha, fullBytes: json.length, storedBytes: deltaJson.length
        };
      }
    }
    if (!recData) {
      recData = {
        id: AOF.newId('snp'), type: 'snapshot', projectId: pid, label: String(label || '').trim() || 'Snapshot',
        reason: reason || 'manual', counts, kind: 'base',
        payload: json, checksum: fullChecksum, sha256: sha, fullBytes: json.length, storedBytes: json.length
      };
    }
    const snap = await repo.save('snapshots', recData);
    if (reason && reason !== 'manual') {
      const autos = S.snapshots(repo, pid).filter((s) => s.reason !== 'manual');
      for (const old of autos.slice(AUTO_KEEP)) {
        // Never purge a baseline still referenced by deltas
        const inUse = S.snapshots(repo, pid).some((d) => d.baseSnapId === old.id);
        if (!inUse) await repo.purge('snapshots', old.id);
      }
    }
    return snap;
  };

  S.snapshotAsNewProject = async (repo, snapId) => {
    const snap = repo.get('snapshots', snapId);
    const data = readSnap(repo, snap);
    const p = (data.projects || [])[0];
    const created = await AOF._writeCopy(repo, data, { titleSuffix: '(from snapshot ' + AOF.formatDate(snap.createdAt) + ')' });
    return created || p;
  };

  S.rollBack = async (repo, snapId) => {
    const snap = repo.get('snapshots', snapId);
    const data = readSnap(repo, snap);
    const pid = snap.projectId;
    await S.takeSnapshot(repo, pid, 'Before rolling back to “' + snap.label + '”', 'before-rollback');
    const keep = new Set();
    for (const c of SNAP_COLLS) for (const r of data[c] || []) { keep.add(c + '/' + r.id); await repo.putRaw(c, r); }
    let binned = 0;
    for (const c of SNAP_COLLS) {
      if (c === 'projects') continue;
      for (const r of repo.list(c).filter((x) => x.projectId === pid)) if (!keep.has(c + '/' + r.id)) { await repo.trash(c, r.id); binned++; }
    }
    return { binned };
  };

  // Safe snapshot deletion: if deleting a baseline referenced by delta snapshots,
  // promote the oldest dependent delta to a new baseline and rebase remaining deltas so nothing is orphaned.
  S.deleteSnapshot = async (repo, snapId) => {
    const target = repo.get('snapshots', snapId);
    if (!target) return;
    const deps = S.snapshots(repo, target.projectId)
      .filter((s) => s.id !== snapId && s.baseSnapId === snapId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    if (deps.length) {
      const first = deps[0];
      const firstData = readSnap(repo, first);
      const firstJson = JSON.stringify(firstData);
      const promoted = Object.assign({}, first, {
        kind: 'base',
        payload: firstJson,
        checksum: AOF.fnv1a(firstJson),
        fullBytes: firstJson.length,
        storedBytes: firstJson.length
      });
      delete promoted.deltaPayload;
      delete promoted.deltaChecksum;
      delete promoted.baseSnapId;
      await repo.save('snapshots', promoted);
      for (const d of deps.slice(1)) {
        const dData = readSnap(repo, d);
        const delta = {};
        for (const c of SNAP_COLLS) {
          const bMap = new Map((firstData[c] || []).map((r) => [r.id, AOF.stableStringify(r)]));
          const cMap = new Map((dData[c] || []).map((r) => [r.id, r]));
          const upsert = [], remove = [];
          cMap.forEach((r, id) => { if (bMap.get(id) !== AOF.stableStringify(r)) upsert.push(r); });
          bMap.forEach((_, id) => { if (!cMap.has(id)) remove.push(id); });
          if (upsert.length || remove.length) delta[c] = { upsert, remove };
        }
        const deltaJson = JSON.stringify(delta);
        await repo.save('snapshots', Object.assign({}, d, {
          baseSnapId: promoted.id,
          deltaPayload: deltaJson,
          deltaChecksum: AOF.fnv1a(deltaJson),
          storedBytes: deltaJson.length
        }));
      }
    }
    await repo.purge('snapshots', snapId);
  };
})(typeof window !== 'undefined' ? window : globalThis);
