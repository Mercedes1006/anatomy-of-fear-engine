/* Backup and restore. Pure functions over a repo; the UI handles files and downloads. */
(function (g) {
  'use strict';
  const AOF = g.AOF;
  const FORMAT = 'anatomy-of-fear-backup', FORMAT_VERSION = 1;
  // Collections that belong to the person rather than to one project.
  const GLOBAL = ['settings', 'lexuser', 'lessonuser'];
  const NEVER_EXPORT = ['meta'];

  function projectRecords(repo, pid) {
    const out = {};
    for (const c of AOF.COLLECTIONS) {
      if (NEVER_EXPORT.includes(c) || GLOBAL.includes(c)) continue;
      const rows = repo.list(c, { includeDeleted: true })
        .filter((r) => (c === 'projects' ? r.id === pid : r.projectId === pid));
      if (rows.length) out[c] = rows;
    }
    return out;
  }

  AOF.buildBackup = function (repo, scope) {
    scope = scope || { kind: 'all' };
    let collections = {};
    if (scope.kind === 'project') {
      collections = projectRecords(repo, scope.projectId);
    } else {
      for (const c of AOF.COLLECTIONS) {
        if (NEVER_EXPORT.includes(c)) continue;
        const rows = repo.list(c, { includeDeleted: true });
        if (rows.length) collections[c] = rows;
      }
    }
    if (scope.excludeSnapshots) delete collections.snapshots;
    const counts = {};
    Object.keys(collections).forEach((c) => { counts[c] = collections[c].length; });
    const stable = AOF.stableStringify(collections);
    return {
      format: FORMAT, formatVersion: FORMAT_VERSION, appVersion: AOF.VERSION, schemaVersion: AOF.SCHEMA_VERSION,
      exportedAt: AOF.now(), scope, counts, collections,
      checksum: AOF.fnv1a(stable),
      checksumAlgorithm: 'fnv1a+sha256'
    };
  };

  AOF.buildBackupAsync = async function (repo, scope) {
    const b = AOF.buildBackup(repo, scope);
    if (AOF.sha256) b.sha256 = await AOF.sha256(AOF.stableStringify(b.collections));
    return b;
  };

  AOF.backupFilename = function (backup, projectTitle) {
    const d = new Date();
    const stamp = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const slug = projectTitle ? '-' + projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) : '';
    return 'anatomy-of-fear' + (backup.scope.kind === 'project' ? slug : '-full') + '-' + stamp + '.json';
  };

  // Returns {ok, error} or {ok:true, backup, preview, warnings}
  AOF.readBackup = function (text) {
    let b;
    try { b = JSON.parse(text); } catch (e) { return { ok: false, error: 'This file is not valid JSON, so it is not an Anatomy of Fear backup.' }; }
    if (!b || b.format !== FORMAT) return { ok: false, error: 'This file is not an Anatomy of Fear backup.' };
    if (typeof b.formatVersion !== 'number' || b.formatVersion > FORMAT_VERSION) return { ok: false, error: 'This backup was made by a newer version of the app. Update the app before restoring it.' };
    if (!b.collections || typeof b.collections !== 'object' || Array.isArray(b.collections)) return { ok: false, error: 'The backup has no records section.' };
    if (b.checksum !== AOF.fnv1a(AOF.stableStringify(b.collections))) return { ok: false, error: 'The backup failed its integrity check. It may be incomplete or edited. Nothing was restored.' };
    const warnings = [], preview = { projects: [], counts: {} };
    for (const c of Object.keys(b.collections)) {
      const rows = b.collections[c];
      if (!AOF.COLLECTIONS.includes(c) || NEVER_EXPORT.includes(c)) { warnings.push('Skipped unknown section "' + c + '".'); continue; }
      if (!Array.isArray(rows)) return { ok: false, error: 'The section "' + c + '" is damaged.' };
      for (const raw of rows) {
        let rec;
        try { rec = AOF.migrateRecord(raw).record; } catch (e) { return { ok: false, error: e.message }; }
        const problem = AOF.validateRecord(c, rec);
        if (problem) return { ok: false, error: 'A record in "' + c + '" is damaged: ' + problem };
      }
      preview.counts[c] = rows.length;
      if (c === 'projects') preview.projects = rows.map((r) => ({ id: r.id, title: r.title, deleted: !!r.deletedAt }));
    }
    return { ok: true, backup: b, preview, warnings };
  };

  // Phase 4: Compare backup projects against current browser storage before restoring.
  AOF.diffBackup = function (repo, backup) {
    const col = (backup && backup.collections) || {};
    const bProjs = (col.projects || []).filter((p) => !p.deletedAt);
    const TRACK = ['projects', 'facts', 'characters', 'relationships', 'answers', 'chapters', 'scenes', 'forges'];
    const maxTime = (rows) => rows.reduce((m, r) => { const t = String(r.updatedAt || r.createdAt || ''); return t > m ? t : m; }, '');
    const countInBackup = (c, pid) => (col[c] || []).filter((r) => !r.deletedAt && r.projectId === pid).length;
    const wordsInBackup = (pid) => (col.scenes || []).filter((s) => !s.deletedAt && s.projectId === pid).reduce((n, s) => n + (s.wordCount || AOF.countWords(s.text)), 0);
    const countLocal = (c, pid) => repo.list(c).filter((r) => r.projectId === pid).length;
    const wordsLocal = (pid) => repo.list('scenes').filter((s) => s.projectId === pid).reduce((n, s) => n + (s.wordCount || AOF.countWords(s.text)), 0);

    return bProjs.map((bp) => {
      const local = repo.get('projects', bp.id);
      const hasLocal = !!(local && !local.deletedAt);
      const bAll = TRACK.flatMap((c) => (col[c] || []).filter((r) => !r.deletedAt && (c === 'projects' ? r.id === bp.id : r.projectId === bp.id)));
      const bStats = { facts: countInBackup('facts', bp.id), chars: countInBackup('characters', bp.id), scenes: countInBackup('scenes', bp.id), words: wordsInBackup(bp.id), updatedAt: maxTime(bAll) || bp.updatedAt || backup.exportedAt };
      let lStats = null;
      if (hasLocal) {
        const lAll = TRACK.flatMap((c) => repo.list(c).filter((r) => (c === 'projects' ? r.id === bp.id : r.projectId === bp.id)));
        lStats = { facts: countLocal('facts', bp.id), chars: countLocal('characters', bp.id), scenes: countLocal('scenes', bp.id), words: wordsLocal(bp.id), updatedAt: maxTime(lAll) || local.updatedAt };
      }
      let status = 'new';
      if (hasLocal) {
        const bT = String(bStats.updatedAt || ''), lT = String(lStats.updatedAt || '');
        if (bT === lT && bStats.facts === lStats.facts && bStats.chars === lStats.chars && bStats.words === lStats.words && bStats.scenes === lStats.scenes) status = 'same';
        else if (lT > bT) status = 'local-newer';
        else status = 'backup-newer';
      }
      return { id: bp.id, title: bp.title, status, backup: bStats, local: lStats };
    });
  };

  // Copies a project and everything that belongs to it under new ids.
  AOF.ID_PREFIX = { projects: 'prj', branches: 'brn', facts: 'fct', characters: 'chr', relationships: 'rel', snapshots: 'snp', answers: 'ans', wildcards: 'wld', chapters: 'chp', scenes: 'scn', revisions: 'rev', fragments: 'frg', forges: 'fge' };
  // Fields that point at other records inside the same project.
  const REF_FIELDS = ['branchId', 'parentBranchId', 'activeBranchId', 'a', 'b', 'chapterId', 'sceneId', 'insertedSceneId', 'factId', 'targetBranchId', 'baseSnapId'];
  const REF_LISTS = ['knownBy', 'knows', 'factIds', 'parents'];
  AOF.remapRefs = function (r, idMap) {
    for (const f of REF_FIELDS) if (r[f] && idMap[r[f]]) r[f] = idMap[r[f]];
    for (const f of REF_LISTS) if (Array.isArray(r[f])) r[f] = r[f].map((x) => idMap[x] || x);
    if (r.subjectRef && r.subjectRef.id && idMap[r.subjectRef.id]) r.subjectRef.id = idMap[r.subjectRef.id];
    return r;
  };

  AOF.copyProject = async function (repo, pid, opts) {
    opts = opts || {};
    const groups = projectRecords(repo, pid);
    return AOF._writeCopy(repo, groups, opts);
  };

  AOF._writeCopy = async function (repo, groups, opts) {
    const idMap = {};
    const newPid = AOF.newId('prj');
    delete groups.snapshots; // a snapshot's saved copy points at the original's ids, so copies start without snapshots
    for (const c of Object.keys(groups)) for (const r of groups[c]) idMap[r.id] = c === 'projects' ? newPid : AOF.newId(AOF.ID_PREFIX[c] || c.slice(0, 3));
    const now = AOF.now();
    let created = null;
    for (const c of Object.keys(groups)) {
      for (const r0 of groups[c]) {
        const r = AOF.migrateRecord(r0).record;
        r.id = idMap[r.id];
        if (r.projectId) r.projectId = idMap[r.projectId] || newPid;
        AOF.remapRefs(r, idMap);
        r.createdAt = now; r.updatedAt = now;
        r.deletedAt = opts.trashed ? now : (r0.deletedAt || null);
        if (c === 'projects' && opts.titleSuffix) r.title = (r.title + ' ' + opts.titleSuffix).slice(0, 200);
        await repo.putRaw(c, r);
        if (c === 'projects') created = r;
      }
    }
    return created;
  };

  // mode "copy": every project in the backup is added as a new copy; settings are left alone.
  // mode "replace": records come back with their own ids. Any current project that would be
  //   overwritten is first copied into the recycle bin, so nothing is lost.
  AOF.applyBackup = async function (repo, backup, mode) {
    const cols = backup.collections;
    const result = { added: 0, replaced: 0, savedToBin: 0 };
    const projects = cols.projects || [];
    if (mode === 'copy') {
      for (const p of projects) {
        const groups = {};
        for (const c of Object.keys(cols)) {
          if (!AOF.COLLECTIONS.includes(c) || GLOBAL.includes(c) || NEVER_EXPORT.includes(c)) continue;
          const rows = cols[c].filter((r) => (c === 'projects' ? r.id === p.id : r.projectId === p.id));
          if (rows.length) groups[c] = rows;
        }
        const exists = !!repo.get('projects', p.id);
        await AOF._writeCopy(repo, groups, { titleSuffix: exists ? '(restored copy)' : '' });
        result.added++;
      }
      return result;
    }
    // replace
    for (const p of projects) {
      if (repo.get('projects', p.id)) {
        await AOF.copyProject(repo, p.id, { trashed: true, titleSuffix: '(before restore)' });
        result.savedToBin++; result.replaced++;
      } else result.added++;
    }
    for (const c of Object.keys(cols)) {
      if (!AOF.COLLECTIONS.includes(c) || NEVER_EXPORT.includes(c)) continue;
      for (const r of cols[c]) await repo.putRaw(c, r);
    }
    return result;
  };
})(typeof window !== 'undefined' ? window : globalThis);
